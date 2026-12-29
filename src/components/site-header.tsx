import Link from "next/link";
import { Phone } from "lucide-react";
import { MainNav } from "@/components/main-nav";
import { company, nav } from "@/content/site";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="header-lift sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-1 max-[360px]:gap-x-1 max-[360px]:px-3 sm:gap-x-6 px-5 py-3 sm:px-8">
        <Link href="/" className="mr-auto rounded-md" aria-label={`${company.fullName}, на главную`}>
          <Logo />
        </Link>
        <nav aria-label="Основное меню" className="order-3 -mx-3 w-[calc(100%+1.5rem)] xl:order-none xl:mx-0 xl:w-auto">
          <MainNav items={nav} />
        </nav>
        <div className="flex items-center gap-2 max-[360px]:gap-1">
          <a
            href={company.phoneHref}
            className="hidden rounded-full px-3 py-1.5 font-medium tabular-nums transition-colors hover:bg-secondary 2xl:block"
          >
            {company.phone}
          </a>
          <a
            href={company.phoneHref}
            aria-label={`Позвонить: ${company.phone}`}
            className="grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground 2xl:hidden"
          >
            <Phone aria-hidden="true" className="size-[18px]" />
          </a>
          <ThemeToggle />
          <a
            href="#request"
            className="rounded-full bg-cta px-4 max-[360px]:px-3 py-2 text-sm font-semibold text-cta-foreground transition-[background-color,scale] hover:bg-cta-hover active:scale-[0.97]"
          >
            <span className="sm:hidden">Заявка</span>
            <span className="hidden sm:inline">Оставить заявку</span>
          </a>
        </div>
      </div>
    </header>
  );
}
