"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/content/site";

type Layer = "camera" | "access" | "fire" | "network" | "phone";

const layerSolutions = solutions.filter((s) => s.layer) as (typeof solutions[number] & { layer: Layer })[];

const LAYER_COLOR: Record<Layer, string> = {
  camera: "var(--layer-camera)",
  access: "var(--layer-access)",
  fire: "var(--layer-fire)",
  network: "var(--layer-network)",
  phone: "var(--layer-phone)",
};

/** Поэтажный план условного объекта: каждая система — свой слой. */
export function FloorPlan() {
  // hovered — под курсором или в фокусе; pinned — выбран нажатием (работает и на телефоне)
  const [hovered, setHovered] = useState<Layer | null>(null);
  const [pinned, setPinned] = useState<Layer | null>(null);
  const active = hovered ?? pinned;

  const layerProps = (layer: Layer) => ({
    style: {
      opacity: active === null || active === layer ? 1 : 0.12,
      transition: "opacity 250ms ease",
    },
    "data-layer": layer,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_17rem] lg:items-start">
      <svg
        viewBox="0 0 640 440"
        className="h-auto w-full rounded-2xl border border-border bg-[var(--plan-bg)]"
        role="img"
        aria-label="План объекта: камеры, контроль доступа, пожарные датчики, сеть и телефония"
      >
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="var(--plan-grid)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="440" fill="url(#grid)" />

        {/* Стены */}
        <g fill="none" stroke="var(--plan-wall)" strokeLinecap="square">
          <path strokeWidth="5" d="M20 20H620V420H410M350 420H20V20" />
          <path
            strokeWidth="3"
            d="M360 20V120M360 160V240 M500 20V90M500 130V160 M360 160H620 M20 240H160M200 240H330M370 240H620 M20 290H130M170 290H360M400 290H520M560 290H620 M300 290V420 M460 290V420"
          />
        </g>

        {/* Подписи помещений */}
        <g fill="var(--plan-label)" fontSize="12" fontFamily="inherit">
          <text x="34" y="228">Офис</text>
          <text x="374" y="148">Переговорная</text>
          <text x="514" y="148">Серверная</text>
          <text x="34" y="408">Склад</text>
          <text x="314" y="408">Вход</text>
          <text x="474" y="408">Цех</text>
        </g>

        {/* Видеонаблюдение: камеры и зоны обзора */}
        <g {...layerProps("camera")}>
          {[
            { x: 28, y: 28, r: 45 },
            { x: 612, y: 28, r: 135 },
            { x: 28, y: 412, r: -45 },
            { x: 612, y: 412, r: -135 },
            { x: 340, y: 300, r: 60 },
          ].map((c, i) => (
            <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`}>
              <g className="plan-cam" style={{ animationDelay: `${i * -1.3}s` }}>
                <path d="M0 0L110 -38A118 118 0 0 1 110 38Z" fill={LAYER_COLOR.camera} fillOpacity="0.12" />
                <rect x="-2" y="-6" width="16" height="12" rx="2" fill={LAYER_COLOR.camera} />
              </g>
            </g>
          ))}
        </g>

        {/* Контроль доступа: считыватели и турникет */}
        <g {...layerProps("access")} fill={LAYER_COLOR.access}>
          <rect x="356" y="410" width="10" height="20" />
          <rect x="394" y="410" width="10" height="20" />
          <path className="plan-gate" d="M366 420H394" stroke={LAYER_COLOR.access} strokeWidth="3" />
          <rect className="plan-blink" style={{ animationDelay: "-0.4s" }} x="506" y="94" width="10" height="10" />
          <rect className="plan-blink" style={{ animationDelay: "-1.6s" }} x="136" y="296" width="10" height="10" />
          <rect className="plan-blink" style={{ animationDelay: "-2.5s" }} x="406" y="296" width="10" height="10" />
        </g>

        {/* Пожарная сигнализация: дымовые датчики */}
        <g {...layerProps("fire")} fill="none" stroke={LAYER_COLOR.fire} strokeWidth="2.5">
          {[
            [100, 80], [250, 80], [100, 180], [250, 180], [430, 70], [560, 60],
            [160, 350], [380, 350], [540, 350], [250, 265], [480, 265],
          ].map(([x, y], i) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="8" />
              <circle
                className="plan-led"
                style={{ animationDelay: `${(i * 0.37) % 3}s` }}
                cx={x}
                cy={y}
                r="2.5"
                fill={LAYER_COLOR.fire}
              />
            </g>
          ))}
        </g>

        {/* Сеть: стойка, трассы СКС и точки Wi-Fi */}
        <g {...layerProps("network")} stroke={LAYER_COLOR.network} fill="none">
          <rect x="580" y="36" width="24" height="44" fill={LAYER_COLOR.network} fillOpacity="0.25" strokeWidth="2" />
          {[44, 54, 64].map((y, i) => (
            <circle
              key={y}
              className="plan-blink"
              style={{ animationDelay: `${i * -0.5}s`, animationDuration: "1.1s" }}
              cx="597"
              cy={y}
              r="1.8"
              fill={LAYER_COLOR.network}
              stroke="none"
            />
          ))}
          <path
            className="plan-flow"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            d="M580 58H470V265H40 M180 265V130 M470 110H430 M380 265V340 M540 265V340 M160 265V340"
          />
          {[
            [180, 130], [430, 110], [380, 340], [540, 340], [160, 340],
          ].map(([x, y], i) => (
            <g key={`${x}-${y}`} strokeWidth="2" style={{ ["--d" as string]: `${i * 0.35}s` }}>
              <circle cx={x} cy={y} r="5" fill={LAYER_COLOR.network} />
              <path className="plan-wave" d={`M${x - 10} ${y - 9}a14 14 0 0 1 20 0`} />
              <path className="plan-wave plan-wave-2" d={`M${x - 15} ${y - 14}a21 21 0 0 1 30 0`} />
            </g>
          ))}
        </g>

        {/* Телефония: рабочие места */}
        <g {...layerProps("phone")} fill={LAYER_COLOR.phone}>
          {[
            [60, 130], [60, 200], [300, 130], [300, 200], [410, 40], [330, 380],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="12" height="9" rx="2" />
          ))}
        </g>
        {/* Посетитель: проходит через турникет, его ведут камеры */}
        <g className="plan-visitor" aria-hidden="true">
          <circle r="7" fill="var(--cta)" fillOpacity="0.25" />
          <circle r="4" fill="var(--cta)" />
        </g>
      </svg>

      <ul className="flex flex-wrap gap-1.5 sm:grid sm:grid-cols-2 lg:grid-cols-1" onMouseLeave={() => setHovered(null)}>
        {layerSolutions.map((s) => {
          const on = active === s.layer;
          return (
            <li
              key={s.slug}
              className={`flex rounded-xl border transition-[background-color,border-color,box-shadow] duration-200 ${
                on ? "border-luminous bg-card shadow-sm sm:border-border" : "border-border hover:bg-card sm:border-transparent sm:hover:border-border"
              }`}
            >
              <button
                type="button"
                aria-pressed={pinned === s.layer}
                onClick={() => setPinned((p) => (p === s.layer ? null : s.layer))}
                onMouseEnter={() => setHovered(s.layer)}
                onFocus={() => setHovered(s.layer)}
                onBlur={() => setHovered(null)}
                className="flex flex-1 items-start gap-2.5 rounded-xl py-2 pr-1 pl-3 text-left sm:gap-3 sm:py-3 sm:pl-3.5"
              >
                <span
                  aria-hidden="true"
                  className={`mt-2 size-2.5 sm:mt-1.5 shrink-0 rounded-full transition-transform duration-200 ${on ? "scale-150" : ""}`}
                  style={{ background: LAYER_COLOR[s.layer] }}
                />
                <span>
                  <span className="block font-medium">{s.title}</span>
                  <span className="hidden text-sm text-muted-foreground sm:block">{s.short}</span>
                </span>
              </button>
              <Link
                href={`/solutions/${s.slug}/`}
                aria-label={`Подробнее: ${s.title}`}
                className="grid w-9 shrink-0 place-items-center sm:w-11 rounded-xl text-muted-foreground transition-colors hover:text-luminous"
              >
                <ArrowUpRight aria-hidden="true" className="size-[18px]" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
