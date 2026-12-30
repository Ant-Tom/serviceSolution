"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// Один SVG-спрайт для всех четырёх сцен. Анимируются только подвижные детали.
function Website() {
  return (
    <>
      <use href="/development.svg#browser" />
      <use href="/development.svg#web-slide" className="dev-slide" />
      <use href="/development.svg#web-lines" className="dev-lines" />
      <use href="/development.svg#web-press" className="dev-press" />
      <use href="/development.svg#web-cursor" className="dev-cursor" />
      <use href="/development.svg#web-check" className="dev-check" />
    </>
  );
}

function Mobile() {
  return (
    <>
      <g transform="translate(110 12)">
        <use href="/development.svg#left-frame" />
        <use href="/development.svg#left-screen" className="dev-phone-left" />
      </g>
      <g transform="translate(223 12)">
        <use href="/development.svg#right-frame" />
        <use href="/development.svg#right-screen" className="dev-phone-right" />
      </g>
      <use href="/development.svg#notification" className="dev-check" />
    </>
  );
}

function Services() {
  return (
    <>
      <use href="/development.svg#connections" />
      <circle className="dev-send" cx="100" cy="106" r="6" fill="#ff742e" />
      <circle className="dev-receive" cx="318" cy="106" r="6" fill="#315fcc" />
      {[[100, 102], [208, 49], [318, 102], [208, 152]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <use
            href={i === 3 ? "/development.svg#service" : "/development.svg#server"}
            className="dev-server"
            style={{ animationDelay: i * 0.28 + "s" }}
          />
        </g>
      ))}
    </>
  );
}

function Exchange() {
  return (
    <>
      <use href="/development.svg#systems" />
      <use href="/development.svg#outbound" className="dev-outbound" />
      <use href="/development.svg#inbound" className="dev-inbound" />
    </>
  );
}

const scenes = { web: Website, mobile: Mobile, services: Services, bitrix24: Exchange };

export function DevelopmentPreview({ id, name }: { id: keyof typeof scenes; name: string }) {
  const drawing = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);
  const Scene = scenes[id];

  useEffect(() => {
    const node = drawing.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setVisible(true);
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function replay() {
    for (const animation of drawing.current!.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  }

  return (
    <div className="dev-preview">
      <svg
        ref={drawing}
        aria-hidden="true"
        viewBox="0 0 420 184"
        className={`mx-auto block w-full max-w-[32rem] ${visible ? "dev-playing" : ""}`}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Scene />
      </svg>
      {visible && (
        <button
          type="button"
          aria-label={`Повторить анимацию «${name}»`}
          title="Повторить анимацию"
          onClick={replay}
          className="group absolute inset-0 flex cursor-pointer items-end justify-end p-2 motion-reduce:hidden"
        >
          <span className="grid size-9 place-items-center rounded-full bg-card text-link transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <RotateCcw size={17} aria-hidden="true" />
          </span>
        </button>
      )}
    </div>
  );
}
