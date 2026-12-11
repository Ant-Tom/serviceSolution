import type { Metadata } from "next";
import { company } from "@/content/site";

/** Адрес сайта в интернете. Задаётся в NEXT_PUBLIC_SITE_URL при деплое. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ur-gk.ru").replace(/\/$/, "");

export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

/** Метаданные страницы: title, description, canonical и Open Graph в одном месте. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  /** Путь с «/» на конце, например /solutions/skud/ */
  path: string;
  /** Своя картинка для соцсетей; без неё берётся opengraph-image раздела. */
  image?: { src: string; width: number; height: number };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} — ${company.fullName}`,
      description,
      url: path,
      ...(image && { images: [{ url: image.src, width: image.width, height: image.height }] }),
    },
  };
}
