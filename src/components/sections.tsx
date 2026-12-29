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
      <Container className="pt-10 pb-14 sm:pt-12 sm:pb-20">
        <nav aria-label="Хлебные крошки" className="mb-10 text-sm text-muted-foreground">
          <ol className="flex flex-wrap gap-x-2">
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
        <h1 className="max-w-[20ch] text-4xl leading-[1.05] sm:text-6xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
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
    <div className="space-y-12">
      {(Object.keys(groups) as GroupId[]).map((id) => (
        <div key={id} className="grid gap-5 lg:grid-cols-[15rem_1fr] lg:gap-9">
          <div className="lg:pt-2">
            <h3 className="text-xl">{groups[id].title}</h3>
            <p className="mt-2 text-muted-foreground">{groups[id].text}</p>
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
  const development = solution === "web-razrabotka";
  return (
    <section id="request" className="scroll-mt-20 px-3 py-3 sm:px-5 sm:py-5">
      <div className="reveal rounded-3xl bg-band text-band-foreground">
        <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="max-w-[16ch] text-3xl leading-tight sm:text-5xl">
              {development ? "Что нужно разработать?" : "Обсудим задачу"}
            </h2>
            <p className="mt-5 max-w-md text-band-muted">
              {development
                ? "Опишите, кто будет пользоваться сайтом или приложением и что нужно связать с вашими системами. Перезвоним, чтобы уточнить детали и оценить объём работ."
                : "Оставьте номер телефона. Инженер перезвонит в рабочее время и уточнит детали. За консультацию и предварительную смету платить не нужно."}
            </p>
            <div className="mt-10 space-y-1">
              <a href={company.phoneHref} className="block w-fit font-heading text-2xl font-semibold tabular-nums underline-offset-4 hover:underline">
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="block text-band-muted hover:text-band-foreground">
                {company.email}
              </a>
              <p className="text-sm text-band-muted">{company.hours}</p>
            </div>
          </div>
          <LeadForm defaultSolution={solution} />
        </Container>
      </div>
    </section>
  );
}
