import { useId } from "react";
import { MARK_VIEWBOX, markParts, YELLOW_OVER_CLIP } from "@/components/brand-mark-paths";

/**
 * Фирменный знак «Умных решений». Рисует одинаково в браузере и в генераторах картинок
 * (иконка для iPhone, картинки для соцсетей). idPrefix нужен, чтобы два знака на одной
 * странице не делили градиенты.
 */
export function MarkSvg({ idPrefix, width, height, className }: { idPrefix: string; width?: number; height?: number; className?: string }) {
  const id = (name: string) => `${idPrefix}-${name}`;
  const yellow = markParts.find((p) => p.name === "yellow")!;
  return (
    <svg viewBox={MARK_VIEWBOX} width={width} height={height} className={className} aria-hidden="true">
      <defs>
        {markParts.map((p) => (
          <linearGradient
            key={p.name}
            id={id(p.name)}
            gradientUnits="userSpaceOnUse"
            x1={p.grad.x1}
            y1={p.grad.y1}
            x2={p.grad.x2}
            y2={p.grad.y2}
          >
            {p.grad.stops.map((c, i) => (
              <stop key={c} offset={i / (p.grad.stops.length - 1)} stopColor={c} />
            ))}
          </linearGradient>
        ))}
        <clipPath id={id("over")}>
          <path d={YELLOW_OVER_CLIP} />
        </clipPath>
      </defs>
      {markParts.map((p) => (
        <path key={p.name} d={p.d} fill={`url(#${id(p.name)})`} />
      ))}
      <path d={yellow.d} fill={`url(#${id("yellow")})`} clipPath={`url(#${id("over")})`} />
    </svg>
  );
}

/** Знак для страниц сайта: уникальные id для каждого экземпляра. */
export function BrandMark({ className }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return <MarkSvg idPrefix={`mark${id}`} className={`brand-symbol ${className ?? ""}`} />;
}
