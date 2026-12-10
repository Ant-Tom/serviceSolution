/** Временный логотип: знак «узел сети» и название. Замените на фирменный SVG. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="1" y="1" width="26" height="26" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M7 20V8h7v12h7V8" fill="none" stroke="var(--signal)" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <span className="text-[17px] leading-none font-semibold tracking-tight">Умные решения</span>
    </span>
  );
}
