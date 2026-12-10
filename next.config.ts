import type { NextConfig } from "next";

/** Разделы решений, которые были на старом сайте ur-gk.ru с теми же адресами. */
const solutionSections = [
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

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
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
  },
  async redirects() {
    return [
      // Подстраницы решений старого сайта ведут на страницу раздела
      // (картинку opengraph-image не трогаем: это служебный адрес Next.js)
      ...solutionSections.map((slug) => ({
        source: `/solutions/${slug}/:sub((?!opengraph-image).+)`,
        destination: `/solutions/${slug}/`,
        permanent: true,
      })),
      { source: "/catalog/:path*", destination: "/solutions/sovmestnaya-rabota/", permanent: true },
      { source: "/projects/:path+", destination: "/projects/", permanent: true },
      { source: "/company/:path+", destination: "/company/", permanent: true },
      { source: "/partners/:path*", destination: "/company/", permanent: true },
      { source: "/info/:path*", destination: "/", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
    ];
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
};

export default nextConfig;
