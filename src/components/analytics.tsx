"use client";

import { useEffect, useState } from "react";
import { enableCounters, disableCounters, metrikaEvent } from "@/lib/metrika";
import { usePathname } from "next/navigation";

const key = "site-stats-v2";
const campaign = ["source", "medium", "campaign", "content", "term"];
let touched = 0;
let visit: Record<string, string> | undefined;

export function attachVisit(data: FormData) {
  if (!visit) return;
  for (const k of ["visit", "landing", ...campaign.map(name => "utm_" + name)]) {
    if (visit[k]) data.set(k, visit[k]);
  }
}

export function track(event: string) {
  if (!visit) return;
  try {
    if (Date.now() - touched > 1800000) start();
    touched = Date.now();
    try { metrikaEvent(event); } catch {}
    if (event === "lead") return;
    const body = new URLSearchParams({ event, page: location.pathname });
    const data = new FormData();
    attachVisit(data);
    data.forEach((value, name) => body.set(name, String(value)));
    if (!navigator.sendBeacon?.("/stats.php", body)) {
      void fetch("/stats.php", { method: "POST", body, keepalive: true }).catch(() => {});
    }
  } catch { /* Сбор статистики не должен мешать заявке. */ }
}

function start() {
  visit = undefined;
  try {
    const last = JSON.parse(sessionStorage.getItem(key) || "null");
    if (last?.visit?.visit && last.time > Date.now() - 1800000 && !new URLSearchParams(location.search).has("utm_source")) visit = last.visit;
  } catch { /* Закрытый режим браузера */ }
  if (!visit) {
    const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, "0")).join("");
    visit = { visit: id, landing: location.pathname };
    const url = new URL(location.href);
    for (const k of campaign) {
      const value = url.searchParams.get("utm_" + k);
      if (value && /^[\p{L}\p{N}_. -]{1,80}$/u.test(value)) visit["utm_" + k] = value;
    }
  }
  try { sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), visit })); } catch {}
  touched = Date.now();
}

export function Analytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      let value = "";
      try { value = localStorage.getItem(key) || ""; } catch {}
      setChoice(value);
      setOpen(!value && location.hash !== "#request" && location.pathname !== "/privacy/");
    }, 0);
    function change(e: StorageEvent) {
      if (e.key !== key) return;
      visit = undefined;
      try { sessionStorage.removeItem(key); } catch {}
      setChoice(e.newValue);
      setOpen(false);
    }
    function hide() { setOpen(false); }
    window.addEventListener("storage", change);
    document.addEventListener("focusin", onFocus);
    function onFocus(e: FocusEvent) {
      if ((e.target as Element)?.closest?.("#request")) hide();
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener("storage", change);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  useEffect(() => {
    if (choice !== "yes") { disableCounters(); return; }
    try { enableCounters(); } catch {}
    start();
    track("page");
    function click(e: MouseEvent) {
      const link = (e.target as Element).closest?.("a");
      if (link?.hash === "#request") track("cta");
      if (link?.protocol === "tel:") track("phone");
      if (link?.protocol === "mailto:") track("email");
    }
    const form = document.querySelector("#request form");
    const begin = () => track("start");
    form?.addEventListener("input", begin, { once: true });
    document.addEventListener("click", click, true);
    return () => {
      document.removeEventListener("click", click, true);
      form?.removeEventListener("input", begin);
    };
  }, [choice, path]);

  function choose(value: string) {
    if (value === "no") visit = undefined;
    try {
      localStorage.setItem(key, value);
      if (!visit) sessionStorage.removeItem(key);
    } catch {}
    setOpen(false);
    setChoice(value);
  }

  return (
    <>
      <button type="button" className="block min-h-11 underline sm:ml-5 sm:inline-block" onClick={() => setOpen(true)}>Настройки статистики</button>
      {open && (
        <aside aria-label="Статистика сайта" className="fixed inset-x-3 bottom-3 z-50 max-h-[50dvh] max-w-md overflow-auto rounded-2xl border border-border bg-card p-4 text-sm text-foreground shadow-lg sm:left-auto">
          Разрешить статистику сайта и Яндекс Метрику? Используем cookies и связываем визит с заявкой в Битрикс24. <a className="text-link underline" href="/privacy/#analytics">Подробнее</a>
          <div className="mt-3 flex gap-2">
            <button type="button" className="rounded-full bg-secondary px-4 py-3" onClick={() => choose("yes")}>Разрешить</button>
            <button type="button" className="rounded-full bg-secondary px-4 py-3" onClick={() => choose("no")}>Отказаться</button>
          </div>
        </aside>
      )}
    </>
  );
}
