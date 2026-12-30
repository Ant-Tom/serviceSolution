import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/legacy-redirects";

/**
 * STATIC_EXPORT=1 — сборка в готовые файлы для виртуального хостинга Timeweb (PHP, без Node.js).
 * Редиректы и заголовки тогда задаёт .htaccess (scripts/static-export.ts), а форма заявки
 * отправляется в hosting/lead.php вместо серверного действия.
 */
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Все страницы собираются заранее; для хостинга — ещё и выгружаются готовыми файлами
  ...(isStatic && { output: "export", images: { unoptimized: true } }),
  // Год для подвала фиксируется при сборке
  env: { NEXT_PUBLIC_STATS: isStatic ? "1" : "0", BUILD_YEAR: String(new Date().getFullYear()) },
  // На старом сайте все адреса заканчивались на «/»: сохраняем это, чтобы ссылки из поиска не менялись.
  trailingSlash: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
    // В статической сборке форма отправляет заявку в PHP-скрипт на хостинге
    ...(isStatic && { resolveAlias: { "@/app/actions/lead": "./src/lib/lead-static.ts" } }),
  },
  ...(!isStatic && {
    async redirects() {
      return legacyRedirects.map((r) => ({ ...r, permanent: true }));
    },
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          ],
        },
      ];
    },
  }),
};

export default nextConfig;
