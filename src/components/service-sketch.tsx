import type { catalog } from "@/content/site";

// Чертежи остаются в HTML. У каждого движется только выделенная деталь.
const sketches = {
  videonablyudenie: (
    <>
      <path d="M5 25v15m0-7h14l5-11" />
      <g className="sketch-part" style={{ transformOrigin: "24px 22px" }}>
        <path fill="var(--secondary)" d="m9 4 35 10-7 12L6 17z" />
        <path d="m40 20 4 2-3 7-5-3" />
        <path className="ink" d="m45 26 15 1m-18 4 11 10" />
      </g>
    </>
  ),
  skud: (
    <>
      <rect x="14" y="3" width="36" height="38" rx="5" />
      <circle cx="32" cy="16" r="6" />
      <path d="M21 32c0-11 22-11 22 0" />
      <path className="ink sketch-part" d="M8 23h48" />
    </>
  ),
  "okhranno-pozharnaya-signalizatsiya": (
    <>
      <path fill="var(--secondary)" d="M8 5h48v7l-6 7H14l-6-7z" />
      <path d="M8 12h48M23 19l3 5h12l3-5" />
      <path className="ink sketch-part" d="M24 30q8 6 16 0M18 35q14 11 28 0" />
    </>
  ),
  "korporativnye-seti": (
    <>
      <rect x="21" y="3" width="22" height="10" rx="2" />
      <path d="M32 13v9M11 30v-8h42v8M4 30h14v10H4zm42 0h14v10H46z" />
      <circle className="ink sketch-part" cx="32" cy="22" r="3" fill="currentColor" />
    </>
  ),
  telefoniya: (
    <>
      <path d="m6 6 9-2 4 11-5 4q4 8 12 12l4-5 11 4-2 9C20 42 3 23 6 6Z" />
      <path className="ink sketch-part" d="M30 13v4m6-9v14m6-19v24m6-19v14m6-9v4" />
    </>
  ),
  "obsluzhivanie-infrastruktury": (
    <>
      <path d="M20 26V9a6 6 0 0 1 12 0v17a9 9 0 1 1-12 0ZM38 8h9m-9 6h5m-5 6h9" />
      <circle className="ink" cx="26" cy="33" r="3" fill="currentColor" />
      <path className="ink sketch-part" d="M26 32V15" />
    </>
  ),
  "sovmestnaya-rabota": (
    <>
      <path d="M39 32h-9L18 41v-9H6V5h47v12M14 14h26m-26 8h12" />
      <path className="ink sketch-part" d="m38 28 7 7 15-16" />
    </>
  ),
  "1s-predpriyatie": (
    <>
      <rect x="6" y="4" width="52" height="36" rx="3" />
      <path d="M6 13h52M13 21h10m-10 7h7" />
      <path className="ink sketch-part" strokeWidth="4" d="M32 33v-6m8 6V18m8 15V23" />
    </>
  ),
  "web-razrabotka": (
    <>
      <path d="M24 6H5v32h54V19M5 14h17M14 22l6 5-6 5" />
      <path className="ink" d="m38 5-6 5 6 5m15-10 6 5-6 5M48 2l-5 16" />
      <path className="ink sketch-part" d="M26 31h12" />
    </>
  ),
} satisfies Record<keyof typeof catalog, React.ReactNode>;

export function ServiceSketch({ slug }: { slug: keyof typeof sketches }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 44" className="service-sketch w-12 shrink-0 md:w-16"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {sketches[slug]}
    </svg>
  );
}
