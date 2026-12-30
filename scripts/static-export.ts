// Готовит статическую сборку (папка out/) к загрузке на виртуальный хостинг Timeweb:
// пишет .htaccess с редиректами старых адресов, кладёт PHP-обработчик заявок и собирает zip.
// Запуск: pnpm build:hosting  →  deploy/site.zip
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { leadOptions, startOptions } from "../src/lib/lead-shared.ts";
import { leadSources } from "../src/lib/lead-sources.ts";
import { projects } from "../src/content/projects.ts";
import { projectSections, solutionSections } from "../src/lib/legacy-redirects.ts";

const out = "out";
if (!existsSync(out)) throw new Error("Нет папки out/: сначала STATIC_EXPORT=1 next build");

// Служебные картинки Next.js выгружаются файлами без расширения: подскажем серверу тип
const extensionless = readdirSync(out, { recursive: true })
  .map(String)
  .filter((f) => /(^|\/)(opengraph-image|apple-icon)$/.test(f) && statSync(join(out, f)).isFile());
const imageNames = [...new Set(extensionless.map((f) => f.split("/").pop()))];

const htaccess = `# Сгенерировано scripts/static-export.ts — не правьте вручную на хостинге.
Options -Indexes -MultiViews
DirectoryIndex index.html
ErrorDocument 404 /404.html
AddDefaultCharset utf-8

<IfModule mod_mime.c>
  AddType application/manifest+json .webmanifest
  AddType image/webp .webp
</IfModule>
${imageNames.length ? `<FilesMatch "^(${imageNames.join("|")})$">\n  ForceType image/png\n</FilesMatch>\n` : ""}
# Файлы настроек и скрытые файлы не отдаём
<FilesMatch "(^\\.|lead-config.*\\.php$)">
  Require all denied
</FilesMatch>

<IfModule mod_rewrite.c>
  RewriteEngine On

  RewriteRule ^funnel\\.php$ - [F,L]
  # Существующие файлы, включая данные навигации Next.js, отдаём без редиректа.
  RewriteCond %{REQUEST_FILENAME} -f
  RewriteRule ^ - [L]

  # Переход на https включается в панели Timeweb («Домены и SSL»), здесь не дублируем,
  # чтобы не получить бесконечный редирект за прокси.

  # Адреса старого сайта ur-gk.ru
  RewriteRule ^solutions/(${solutionSections.join("|")})/(?!opengraph-image)(.+)$ /solutions/$1/ [R=301,L]
  RewriteRule ^catalog(/.*)?$ /solutions/sovmestnaya-rabota/ [R=301,L]
${projects.map((p) => `  RewriteRule ^${p.oldPath.slice(1).replace(/\/$/, "")}/?$ /projects/${p.slug}/ [R=301,L]`).join("\n")}
  RewriteRule ^projects/(${projectSections.join("|")})(/.*)?$ /projects/ [R=301,L]
  RewriteRule ^company/.+$ /company/ [R=301,L]
  RewriteRule ^partners(/.*)?$ /company/ [R=301,L]
  RewriteRule ^info(/.*)?$ / [R=301,L]
  RewriteRule ^include/licenses_detail\\.php/?$ /privacy/ [R=301,L]
  RewriteRule ^index\\.php$ / [R=301,L]
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  # Индексируется только боевой домен ur-gk.ru; тестовые адреса (*.tw1.ru, new.ur-gk.ru и т. п.)
  # закрыты от поиска, чтобы не было дублей старого сайта
  SetEnvIf Host "^(www\\.)?ur-gk\\.ru$" PROD_HOST
  Header always set X-Robots-Tag "noindex, nofollow" env=!PROD_HOST

  # Скрипты и стили с хешем в имени не меняются — кэш на год
  <If "%{REQUEST_URI} =~ m#^/_next/static/#">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </If>
  <FilesMatch "\\.(webp|png|svg|woff2?)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>
`;

writeFileSync(join(out, ".htaccess"), htaccess);
writeFileSync(join(out, "lead-options.json"), JSON.stringify({
  solutions: Object.fromEntries(leadOptions.map(({ slug, title }) => [slug, title])),
  sources: Object.fromEntries(leadSources),
  starts: startOptions,
}));
for (const file of ["lead.php", "stats.php", "funnel.php"]) {
  copyFileSync(join("hosting", file), join(out, file));
}

mkdirSync("deploy", { recursive: true });
rmSync("deploy/site.zip", { force: true });
execFileSync("zip", ["-qr", "../deploy/site.zip", "."], { cwd: out });
console.log(`Готово: deploy/site.zip (${(statSync("deploy/site.zip").size / 1024 / 1024).toFixed(1)} МБ)`);
console.log(`Служебные картинки без расширения: ${extensionless.length}`);
