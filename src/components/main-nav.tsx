"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, Menu } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

// Не загружаем все разделы сайта при первом показе шапки.
function NavLink({ item, current }: { item: Item; current: boolean }) {
  const [ready, setReady] = useState(false);
  const prepare = () => setReady(true);
  return (
    <Link
      href={item.href}
      prefetch={ready ? null : false}
      onMouseEnter={prepare}
      onFocus={prepare}
      onTouchStart={prepare}
      aria-current={current ? "page" : undefined}
      className={`block rounded-full px-2.5 py-1.5 whitespace-nowrap transition-colors focus-visible:outline-offset-[-2px] sm:px-3 ${
        current ? "font-medium text-link" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
      }`}
    >
      {item.label}
    </Link>
  );
}

/** Главное меню: текущий раздел подсвечен и помечен для экранных дикторов. */
export function MainNav({ items }: { items: readonly Item[] }) {
  const panel = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const pathname = usePathname();
  // Подсвечиваем самый точный пункт: на /solutions/web-razrabotka/ — «Разработка», а не «Решения»
  const currentHref = items
    .filter((item) => pathname.startsWith(item.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  useEffect(() => {
    const list = menu.current!;
    const active = list.querySelector<HTMLElement>("[aria-current]");
    if (!active) {
      list.style.setProperty("--indicator-width", "0px");
      return;
    }
    const measure = () => {
      list.style.setProperty("--indicator-x", active.offsetLeft + "px");
      list.style.setProperty("--indicator-width", active.offsetWidth + "px");
    };
    const observer = new ResizeObserver(measure);
    for (const item of list.children) observer.observe(item);
    measure();
    if (active.offsetLeft < list.scrollLeft || active.offsetLeft + active.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
    }
    return () => observer.disconnect();
  }, [currentHref]);

  return (
    <>
      <button type="button" popoverTarget="mobile-nav" aria-label="Меню"
        className="mobile-trigger grid size-11 place-items-center rounded-full hover:bg-secondary md:hidden">
        <Menu size={23} aria-hidden="true" />
      </button>
      <div id="mobile-nav" ref={panel} popover="auto"
        className="fixed inset-x-3 top-16 bottom-auto m-0 max-h-[calc(100dvh-5rem)] w-auto rounded-2xl border border-border bg-card p-3 text-foreground shadow-xl backdrop:bg-black/25 md:hidden">
        {items.map(({ href, label }) => (
          <Link key={href} href={href} prefetch={false} onClick={() => panel.current?.hidePopover?.()}
            aria-current={href === currentHref ? "page" : undefined}
            className="flex items-center justify-between rounded-xl px-3 py-3 font-medium hover:bg-secondary aria-[current=page]:bg-secondary aria-[current=page]:text-link">
            {label}<ChevronRight aria-hidden="true" size={18} />
          </Link>
        ))}
        <div className="mt-2 flex items-center justify-between border-t border-border pt-2 pr-1 pl-3 text-sm text-muted-foreground">
          Тема оформления <ThemeToggle />
        </div>
      </div>
      <ul ref={menu} className="main-nav relative isolate hidden overflow-x-auto text-sm md:flex md:gap-1 md:text-[15px]">
        {items.map((item) => (
          <li key={item.href}>
            <NavLink item={item} current={item.href === currentHref} />
          </li>
        ))}
      </ul>
    </>
  );
}
