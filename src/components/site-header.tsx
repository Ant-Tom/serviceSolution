import Link from "next/link";
import { company, nav } from "@/content/site";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-1 sm:gap-x-6 px-5 py-3 sm:px-8">
        <Link href="/" className="mr-auto rounded-md" aria-label={`${company.fullName}, на главную`}>
          <Logo />
        </Link>
        <nav aria-label="Основное меню" className="order-3 -mx-3 w-[calc(100%+1.5rem)] lg:order-none lg:mx-0 lg:w-auto">
          <ul className="flex overflow-x-auto text-sm sm:gap-1 sm:text-[15px]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-full px-2.5 py-1.5 whitespace-nowrap sm:px-3 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={company.phoneHref}
            className="hidden rounded-full px-3 py-1.5 font-medium tabular-nums hover:bg-secondary xl:block"
          >
            {company.phone}
          </a>
          <ThemeToggle />
          <a
            href="#request"
            className="rounded-full bg-cta px-4 py-2 text-sm font-semibold text-cta-foreground hover:bg-cta-hover"
          >
            <span className="sm:hidden">Заявка</span>
            <span className="hidden sm:inline">Оставить заявку</span>
          </a>
        </div>
      </div>
    </header>
  );
}
