import Link from "next/link";
import { breadcrumbLd, JsonLd, type Crumb } from "@/components/json-ld";
import { LeadForm } from "@/components/lead-form";
import { company, groups, projects, solutions, type GroupId } from "@/content/site";

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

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
    <section className="bg-ink text-white">
      <JsonLd data={breadcrumbLd(trail)} />
      <Container className="py-14 sm:py-20">
        <nav aria-label="Хлебные крошки" className="mb-8 text-sm text-white/55">
          <ol className="flex flex-wrap gap-x-2">
            {trail.map((c, i) => (
              <li key={c.path} className="flex gap-x-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < trail.length - 1 ? (
                  <Link href={c.path} className="hover:text-white">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white/80">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-[20ch] text-4xl leading-[1.05] font-semibold sm:text-6xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-white/70">{children}</div>}
      </Container>
    </section>
  );
}

/** Решения, сгруппированные по направлениям: строка на группу, список услуг справа. */
export function SolutionGroups() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {(Object.keys(groups) as GroupId[]).map((id) => (
        <div key={id} className="grid gap-6 py-10 md:grid-cols-[18rem_1fr] md:gap-12">
          <div>
            <h3 className="text-2xl font-semibold">{groups[id].title}</h3>
            <p className="mt-2 text-muted-foreground">{groups[id].text}</p>
          </div>
          <ul className="grid gap-px bg-border sm:grid-cols-3">
            {solutions
              .filter((s) => s.group === id)
              .map((s) => (
                <li key={s.slug} className="bg-background">
                  <Link
                    href={`/solutions/${s.slug}/`}
                    className="group flex h-full flex-col gap-2 p-5 hover:bg-white"
                  >
                    <span className="text-lg font-semibold group-hover:underline group-hover:decoration-signal group-hover:decoration-[3px] group-hover:underline-offset-4">
                      {s.title}
                    </span>
                    <span className="text-sm text-muted-foreground">{s.short}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ProjectList() {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {projects.map((p) => (
        <li key={p.title} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
          <span className="text-sm text-muted-foreground">{p.category}</span>
          <span className="text-lg font-medium">{p.title}</span>
        </li>
      ))}
    </ul>
  );
}

export function ContactBand({ solution }: { solution?: string }) {
  return (
    <section id="request" className="scroll-mt-20 bg-signal text-ink">
      <Container className="grid gap-10 py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <h2 className="max-w-[18ch] text-3xl leading-tight font-semibold sm:text-4xl">
            Расскажите, что нужно на объекте
          </h2>
          <p className="mt-4 max-w-md text-ink/75">
            Инженер перезвонит, уточнит задачу и предложит время для обследования. Консультация и
            предварительная смета бесплатны.
          </p>
          <div className="mt-8 space-y-1">
            <a href={company.phoneHref} className="block text-2xl font-semibold tabular-nums hover:underline">
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="block font-medium hover:underline">
              {company.email}
            </a>
            <p className="text-sm text-ink/70">{company.hours}</p>
          </div>
        </div>
        <LeadForm defaultSolution={solution} />
      </Container>
    </section>
  );
}
