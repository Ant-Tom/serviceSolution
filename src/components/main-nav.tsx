"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

/** Главное меню: текущий раздел подсвечен и помечен для экранных дикторов. */
export function MainNav({ items }: { items: readonly Item[] }) {
  const menu = useRef<HTMLUListElement>(null);
  const pathname = usePathname();
  // Подсвечиваем самый точный пункт: на /solutions/web-razrabotka/ — «Веб-разработка», а не «Решения»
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
    <ul ref={menu} className="main-nav relative isolate flex overflow-x-auto text-sm sm:gap-1 sm:text-[15px]">
      {items.map((item) => {
        const current = item.href === currentHref;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              // Рамка фокуса внутрь: контейнер с прокруткой обрезает внешнюю
              className={`block rounded-full px-2.5 py-1.5 whitespace-nowrap transition-colors focus-visible:outline-offset-[-2px] sm:px-3 ${
                current
                  ? "font-medium text-link"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
