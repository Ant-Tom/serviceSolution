import Link from "next/link";
import { company, nav } from "@/content/site";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-3 sm:px-8">
        <Link href="/" className="mr-auto" aria-label={`${company.fullName}, на главную`}>
          <Logo />
        </Link>
        <nav aria-label="Основное меню" className="order-3 w-full sm:order-none sm:w-auto">
          <ul className="flex gap-4 overflow-x-auto text-sm sm:gap-6 sm:text-[15px] text-white/80">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="whitespace-nowrap py-2 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={company.phoneHref}
          className="rounded-sm bg-signal px-3 py-1.5 text-[15px] font-semibold text-ink tabular-nums hover:bg-[#ffd21f]"
        >
          {company.phone}
        </a>
      </div>
    </header>
  );
}
