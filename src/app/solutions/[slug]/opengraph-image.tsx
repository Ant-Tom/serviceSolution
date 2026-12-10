import { solutions } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((s) => s.slug === slug);
  return renderOgImage(solution?.title ?? "Решения", solution?.short ?? "");
}
