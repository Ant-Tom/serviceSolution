/** Временный логотип: знак и название. Замените на фирменный SVG. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="var(--luminous)" />
        <path d="M9 23V9h7v14h7V9" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <span className="font-heading text-[17px] leading-none font-semibold tracking-tight">Умные решения</span>
    </span>
  );
}
