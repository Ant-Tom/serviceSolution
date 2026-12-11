import { MARK_VIEWBOX, markParts } from "@/components/brand-mark-paths";

/** Фирменный знак: четыре цветных сегмента, сложенных в шестигранник. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true">
      {markParts.map((p) => (
        <path key={p.name} d={p.d} fill={p.fill} />
      ))}
    </svg>
  );
}

/** Логотип для шапки: знак и название. Название берёт цвет текста, поэтому видно в обеих темах. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <BrandMark className="h-9 w-auto" />
      <span className="font-heading text-[15px] leading-[1.05] font-semibold tracking-tight">
        Умные
        <br />
        решения
      </span>
    </span>
  );
}
