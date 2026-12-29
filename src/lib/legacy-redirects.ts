// Адреса старого сайта ur-gk.ru и куда они ведут на новом.
// Используются в next.config.ts (сервер Node.js) и в scripts/static-export.ts (.htaccess для хостинга).
import { projects } from "../content/projects.ts";

/** Разделы решений, которые были на старом сайте с теми же адресами. */
export const solutionSections = [
  "1s-predpriyatie",
  "web-razrabotka",
  "videonablyudenie",
  "korporativnye-seti",
  "obsluzhivanie-infrastruktury",
  "okhranno-pozharnaya-signalizatsiya",
  "skud",
  "sovmestnaya-rabota",
  "telefoniya",
];

// Снятые с публикации материалы больше не имеют отдельных страниц.
export const retiredProjects = [
  "avtomatizatsiya-internet-magazina",
  "avtomatizatsiya-onlayn-torgovli-internet-magazina",
  "avtomatizatsiya-priema-i-obrabotki-zayavok",
  "masshtabnaya-avtomatizatsiya-poverki-priborov-ucheta",
  "sozdanie-internet-magazina",
];

export const projectSections = ["kommunikatsii", "sistemy-fizicheskoj-bezopasnosti", "sistemy-zashchity-informacii"];

/** Правила в синтаксисе next.config: source — шаблон пути, destination — новый адрес. */
export const legacyRedirects: { source: string; destination: string }[] = [
  // Подстраницы решений ведут на страницу раздела (картинку opengraph-image не трогаем)
  ...solutionSections.map((slug) => ({
    source: `/solutions/${slug}/:sub((?!opengraph-image).+)`,
    destination: `/solutions/${slug}/`,
  })),
  { source: "/catalog/:path*", destination: "/solutions/sovmestnaya-rabota/" },
  // Проекты: /projects/<раздел>/<проект>/ → /projects/<проект>/
  ...projects.map((p) => ({ source: p.oldPath, destination: `/projects/${p.slug}/` })),
  ...retiredProjects.map((slug) => ({ source: `/projects/${slug}/:rest*`, destination: "/projects/" })),
  ...projectSections.map((section) => ({ source: `/projects/${section}/:rest*`, destination: "/projects/" })),
  { source: "/company/:path+", destination: "/company/" },
  { source: "/partners/:path*", destination: "/company/" },
  { source: "/info/:path*", destination: "/" },
  { source: "/index.php", destination: "/" },
];
