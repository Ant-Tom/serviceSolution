import Link from "next/link";
import { company, nav, solutions } from "@/content/site";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card text-muted-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-4">
          <span className="text-foreground">
            <Logo />
          </span>
          <p className="max-w-xs text-sm">{company.tagline}.</p>
        </div>
        <div>
          <h2 className="mb-3 text-sm text-foreground">Решения</h2>
          <ul className="space-y-0.5 text-sm">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}/`} className="inline-block py-1 transition-colors hover:text-foreground">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm text-foreground">Связаться</h2>
          <address className="space-y-1.5 text-sm not-italic">
            <a href={company.phoneHref} className="block font-heading text-lg font-semibold text-foreground tabular-nums">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="block py-1 transition-colors hover:text-foreground">
              {company.email}
            </a>
            <p>{company.address}</p>
            <p>{company.hours}</p>
          </address>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1 transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs sm:px-8">
          © {company.since}–<CurrentYear /> {company.fullName}
        </p>
      </div>
    </footer>
  );
}

/** Год кэшируется вместе со страницей и обновляется при пересборке кэша. */
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}
