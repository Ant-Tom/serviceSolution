const counters = [13844872, 92875857];
type Command = (id: number, method: string, ...args: unknown[]) => void;
declare global {
  interface Window { ym?: Command & { a?: unknown[][]; l?: number } }
}

let enabled = false;
let loaded = false;
let previous = "";

export function enableCounters() {
  if (enabled || !["justfilek.tw1.ru", "ur-gk.ru", "www.ur-gk.ru"].includes(location.hostname)) return;
  enabled = true;
  if (!window.ym) {
    const queue: NonNullable<Window["ym"]> = (...args) => { queue.a?.push(args); };
    queue.a = [];
    queue.l = Date.now();
    window.ym = queue;
  }
  for (const id of counters) {
    window.ym(id, "init", {
      defer: true, clickmap: false, webvisor: false, trackLinks: false, disableYtm: true,
      accurateTrackBounce: false, sendTitle: false,
    });
  }
  const load = () => {
    if (!enabled || loaded) return;
    loaded = true;
    const script = document.createElement("script");
    script.async = true;
    script.fetchPriority = "low";
    script.src = "https://mc.yandex.ru/metrika/tag.js";
    document.head.appendChild(script);
  };
  if (window.requestIdleCallback) window.requestIdleCallback(load, { timeout: 1800 });
  else setTimeout(load, 500);
}

export function disableCounters() {
  if (!enabled) return;
  enabled = false;
  previous = "";
  if (window.ym?.a) window.ym.a.length = 0;
  else for (const id of counters) window.ym?.(id, "destruct");
}

export function metrikaEvent(event: string) {
  if (!enabled) return;
  const url = new URL(location.pathname, location.origin);
  for (const [k,v] of new URLSearchParams(location.search)) {
    if (/^utm_(source|medium|campaign|term|content)$/.test(k) && /^[\p{L}\p{N}_. -]{1,80}$/u.test(v)) url.searchParams.set(k,v);
  }
  for (const id of counters) {
    if (event === "page") {
      window.ym?.(id, "hit", url.href, { referer: previous, title: document.title });
      if (/^\/solutions\/[^/]+\/$/.test(url.pathname)) window.ym?.(id, "reachGoal", "service_view");
      if (/^\/projects\/[^/]+\/$/.test(url.pathname)) window.ym?.(id, "reachGoal", "project_view");
    } else {
      window.ym?.(id, "reachGoal", "site_" + event);
    }
  }
  if (event === "page") previous = url.href;
}
