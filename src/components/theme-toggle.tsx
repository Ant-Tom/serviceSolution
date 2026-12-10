"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

/** Переключатель светлой и тёмной темы. По умолчанию тема берётся из настроек устройства. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      // Тема известна только в браузере, поэтому подпись постоянная, а выбор делается при нажатии
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground"
      aria-label="Переключить светлую и тёмную тему"
      title="Светлая или тёмная тема"
    >
      {/* Иконки переключаются через CSS, чтобы не было рассинхронизации при загрузке */}
      <Sun aria-hidden="true" className="size-[18px] dark:hidden" />
      <Moon aria-hidden="true" className="hidden size-[18px] dark:block" />
    </button>
  );
}
