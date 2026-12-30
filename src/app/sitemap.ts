import type { MetadataRoute } from "next";
import { solutions } from "@/content/site";
import { projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/seo";

// Файл собирается один раз при сборке сайта
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/solutions/", priority: 0.9 },
    { path: "/avtomatizatsiya-biznesa/", priority: 0.9 },
    ...solutions.map((s) => ({ path: `/solutions/${s.slug}/`, priority: 0.8 })),
    { path: "/projects/", priority: 0.7 },
    ...projects.map((p) => ({ path: `/projects/${p.slug}/`, priority: 0.5 })),
    { path: "/company/", priority: 0.6 },
    { path: "/privacy/", priority: 0.3 },
    { path: "/contacts/", priority: 0.7 },
  ];
  return pages.map(({ path, priority }) => ({ url: absoluteUrl(path), priority }));
}
