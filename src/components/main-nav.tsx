"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { href: string; label: string };

/** Главное меню: текущий раздел подсвечен и помечен для экранных дикторов. */
export function MainNav({ items }: { items: readonly Item[] }) {
  const pathname = usePathname();

  return (
    <ul className="flex overflow-x-auto text-sm sm:gap-1 sm:text-[15px]">
      {items.map((item) => {
        const current = pathname === item.href || pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              // Рамка фокуса внутрь: контейнер с прокруткой обрезает внешнюю
              className={`block rounded-full px-2.5 py-1.5 whitespace-nowrap transition-colors focus-visible:outline-offset-[-2px] sm:px-3 ${
                current
                  ? "bg-secondary font-medium text-foreground"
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
