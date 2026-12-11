import { BrandMark } from "@/components/brand-mark";

export { BrandMark };

/** Логотип для шапки и подвала: знак и название. Название берёт цвет текста, поэтому видно в обеих темах. */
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
