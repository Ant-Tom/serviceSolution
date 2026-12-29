"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Cctv, Flame, MousePointerClick, Pause, Phone, Play, ScanFace, Wifi } from "lucide-react";
import type { Solution } from "@/content/site";

type Layer = NonNullable<Solution["layer"]>;
const markers = {
  camera: { x: 10, y: 23, Icon: Cctv },
  access: { x: 73, y: 80, Icon: ScanFace },
  network: { x: 77, y: 16, Icon: Wifi },
  fire: { x: 53, y: 32, Icon: Flame },
  phone: { x: 32, y: 79, Icon: Phone },
};
type System = Pick<Solution, "slug" | "title" | "short"> & { layer: Layer };

export function FloorPlan({ systems, children }: { systems: System[]; children: React.ReactNode }) {
  const panel = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<Layer | null>(null);
  const [preview, setPreview] = useState<Layer | null>(null);
  const active = preview ?? selected;
  const [paused, setPaused] = useState(false);
  const current = systems.find((s) => s.layer === active);

  useEffect(() => {
    const node = panel.current!;
    const observer = new IntersectionObserver(([entry]) => node.toggleAttribute("data-visible", entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function layer(name: Layer) {
    return { "data-muted": active !== null && name !== active };
  }

  return (
    <figure ref={panel} className="office" aria-label="Интерактивная схема офиса" data-paused={paused}
      onPointerLeave={() => setPreview(null)}
      onKeyDown={(e) => { if (e.key === "Escape") { setPreview(null); setSelected(null); } }}>
      <div className="relative">
        {children}
        <svg viewBox="0 0 660 452" aria-hidden="true" className="pointer-events-none absolute inset-0 w-full">
          <g {...layer("camera")} fill="var(--layer-camera)">
            <g transform="translate(82 179)">
              <path className="scan" opacity=".28" d="M0 0L106 30Q96 78 34 92Z"/>
            </g>
            <g transform="translate(580 181) scale(-1 1)">
              <path className="scan" opacity=".28" d="M0 0L106 30Q96 78 34 92Z"/>
            </g>
          </g>
          <g {...layer("network")} stroke="#009eac" strokeWidth="3" fill="none">
            <path strokeDasharray="9 7" d="M486 222l-72 36-92-46-101 51-38-19m139-32-37-19"/>
            <circle className="packet" cx="486" cy="222" r="5" fill="#a2fbff"/>
          </g>
          <g {...layer("fire")} fill="#e5484d">
            <circle cx="350" cy="200" r="6" stroke="white" strokeWidth="2"/>
            <circle className="pulse" cx="350" cy="200" r="13" opacity=".25"/>
          </g>
          <g {...layer("phone")} fill="none" stroke="#3262da" strokeWidth="3" strokeLinecap="round">
            <path className="phone-wave" d="M270 242q-8-6-4-15m-4 19q-10-10-5-23"/>
          </g>
          <g {...layer("access")}>
            <path className="boom" stroke="#ff6a2b" strokeWidth="5" strokeLinecap="round" d="M372 329l32-16"/>
            <g className="visitor" fill="#ff6a2b">
              <ellipse cx="432" cy="345" rx="11" ry="6" opacity=".28"/>
              <path d="M427 343v-13q5-6 10 0v13q-5 4-10 0"/>
              <circle cx="432" cy="323" r="5"/>
            </g>
          </g>
        </svg>
        {systems.map(({ layer, title }) => {
          const { Icon, x, y } = markers[layer];
          return (
            <button type="button" className="map-pin" aria-label={title} title={title} key={layer}
              data-above={y > 50 ? "" : undefined}
              onPointerEnter={(e) => { if (!selected && e.pointerType === "mouse") setPreview(layer); }}
              aria-pressed={selected === layer}
              onClick={() => { setPreview(null); setSelected(selected === layer ? null : layer); }}
              style={{ left: x + "%", top: y + "%" }}>
              <Icon size={20} aria-hidden="true" />
            </button>
          );
        })}
        <button type="button" className="absolute right-0 bottom-0 grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-secondary motion-reduce:hidden"
          aria-label={paused ? "Продолжить анимацию" : "Приостановить анимацию"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      </div>
      <figcaption className="flex min-h-24 items-center justify-center sm:min-h-20" aria-live="polite">
        {current ? (
          <Link key={current.slug} href={`/solutions/${current.slug}/`} className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card px-4 py-2 hover:border-luminous">
            <span className="flex-1 text-sm"><strong className="block text-link">{current.title}</strong>
              <span className="text-muted-foreground">{current.short}</span>
            </span>
            <ArrowUpRight aria-hidden="true" className="size-5 text-link" />
          </Link>
        ) : (
          <span className="flex items-center gap-2 text-sm text-muted-foreground">
            <MousePointerClick aria-hidden="true" size={18} /> Выберите систему на схеме
          </span>
        )}
      </figcaption>
    </figure>
  );
}
