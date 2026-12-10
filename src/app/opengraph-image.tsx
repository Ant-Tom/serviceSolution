import { company } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = company.fullName;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage("Безопасность, сети и автоматизация для вашего объекта", company.tagline);
}
