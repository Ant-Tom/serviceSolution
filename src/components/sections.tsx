import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { breadcrumbLd, JsonLd, type Crumb } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { ServiceSketch } from "@/components/service-sketch";
import { company, groups, solutions, type GroupId } from "@/content/site";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Ссылка-текст с подчёркиванием фирменным синим */
export const linkClass =
  "font-medium text-link underline decoration-link/35 decoration-2 underline-offset-4 hover:decoration-link";

export function PageIntro({
  title,
  crumbs = [],
  children,
}: {
  title: string;
  /** Путь к странице без главной, последняя ссылка — текущая страница */
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  const trail: Crumb[] = [{ name: "Главная", path: "/" }, ...crumbs];
  return (
    <section className="border-b border-border">
      <JsonLd data={breadcrumbLd(trail)} />
      <Container className="pt-6 pb-8 sm:pt-9 sm:pb-12">
        <nav aria-label="Хлебные крошки" className="mb-6 text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-x-2 max-sm:[&>li:last-child]:hidden">
            {trail.map((c, i) => (
              <li key={c.path} className="flex gap-x-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < trail.length - 1 ? (
                  <Link href={c.path} className="hover:text-foreground">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-foreground">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-[24ch] text-[clamp(1.75rem,8vw,2.25rem)] leading-[1.1] hyphens-auto sm:text-5xl lg:text-6xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">{children}</div>}
      </Container>
    </section>
  );
}

export function SectionHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <h2 className="max-w-[24ch] text-3xl leading-tight sm:text-4xl">{title}</h2>
      {children}
    </div>
  );
}

/** Решения по трём областям: строка на область, карточки направлений справа. */
export function SolutionGroups() {
  return (
    <div className="space-y-9">
      {(Object.keys(groups) as GroupId[]).map((id) => (
        <div key={id} id={id} className="grid gap-5 lg:grid-cols-[15rem_1fr] lg:gap-9">
          <div className="lg:pt-2">
            <h3 className="text-xl">{groups[id].title}</h3>
            <p className="mt-2 hidden text-muted-foreground lg:block">{groups[id].text}</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {solutions
              .filter((s) => s.group === id)
              .map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions/${s.slug}/`}
                    data-service={s.slug}
                    className="service-link group relative flex h-full items-center gap-4 bg-card p-4 focus-visible:outline-offset-[-3px] md:flex-col md:items-start md:p-5"
                  >
                    <ServiceSketch slug={s.slug} />
                    <ArrowUpRight
                      aria-hidden="true"
                      className="order-last size-5 shrink-0 text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-luminous md:absolute md:top-5 md:right-5"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-heading text-lg leading-snug font-semibold hyphens-auto group-hover:text-link group-focus-visible:text-link">{s.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ContactBand({ solution }: { solution?: string }) {
  return (
    <section id="request" aria-labelledby="request-title" tabIndex={-1} className="px-2 py-2 outline-none sm:px-5 sm:py-5">
      <div className="rounded-3xl bg-band text-band-foreground">
        <Container className="grid gap-6 py-7 sm:py-12 lg:grid-cols-[1fr_1.4fr] lg:gap-x-16 lg:gap-y-8 lg:py-16">
          <div>
            <h2 id="request-title" className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
              {solution === "web-razrabotka" ? "Обсудить разработку" : "Обсудить задачу"}
            </h2>
            <p className="mt-3 max-w-md text-band-muted">
              Инженер перезвонит в рабочее время. Консультация и предварительная смета бесплатны.
            </p>
          </div>
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <LeadForm defaultSolution={solution} />
          </div>
          <div className="space-y-1 self-start border-t border-white/15 pt-5 lg:border-0 lg:pt-0">
            <a href={company.phoneHref} className="block w-fit font-heading text-2xl font-semibold tabular-nums underline-offset-4 hover:underline">
              {company.phone}
            </a>
            <p className="text-sm text-band-muted">{company.hours}</p>
            <a href={`mailto:${company.email}`} className="block w-fit py-2 text-band-muted hover:text-band-foreground">
              {company.email}
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}
