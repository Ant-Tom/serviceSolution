"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function FlowPlayer({ children }: { children: React.ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const node = panel.current!;
    const observer = new IntersectionObserver(([entry]) => {
      node.toggleAttribute("data-visible", entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panel} className="flow-player">
      <div key={run}>{children}</div>
      <button type="button" className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-link hover:border-luminous motion-reduce:hidden"
        onClick={() => setRun((n) => n + 1)}>
        <RotateCcw aria-hidden="true" size={16}/> Повторить путь данных
      </button>
    </div>
  );
}
