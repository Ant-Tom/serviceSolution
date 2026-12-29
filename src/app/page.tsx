import type { Metadata } from "next";
import Link from "next/link";
import { Office } from "@/components/office";
import { FloorPlan } from "@/components/floor-plan";
import { JsonLd, organizationLd } from "@/components/json-ld";
import { ContactBand, Container, linkClass, SectionHeading, SolutionGroups } from "@/components/sections";
import { ProjectGrid } from "@/components/project-card";
import { projects } from "@/content/projects";
import { company, solutions, statuses, type Solution } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const projectUnit = new Intl.PluralRules("ru").select(projects.length);
const projectLabel = projectUnit === "one" ? "проект" : projectUnit === "few" ? "проекта" : "проектов";
const facts = [
  { value: String(company.since), label: "год основания" },
  { value: solutions.length, label: "направлений работы" },
  { value: projects.length, label: `${projectLabel} в портфолио` },
  { value: "Platinum", label: "статус у Kaspersky и «Кода безопасности»" },
];

const systems = solutions
  .filter((s): s is Solution & { layer: NonNullable<Solution["layer"]> } => !!s.layer)
  .map(({ layer, title, short, slug }) => ({ layer, title, short, slug }));

export default function Home() {
  return (
    <>
      <JsonLd data={organizationLd} />

      <section className="hero">
        <Container className="pt-8 pb-6 sm:pt-12 lg:pt-10">
          <div className="grid items-center gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-4">
            <div className="hero-copy">
              <p className="mb-5 flex items-center gap-2 text-sm font-medium text-link">
                <span className="h-px w-8 bg-luminous" /> Системный интегратор · Казань
              </p>
              <h1 className="hero-heading">
                Системы <br />безопасности, сети <br />и <span className="text-link">автоматизация</span>
              </h1>
              <p className="mt-6 max-w-[46ch] text-base text-muted-foreground sm:text-lg">
                Устанавливаем камеры и турникеты, прокладываем сети, связываем телефонию с CRM и 1С. Разрабатываем сайты, мобильные приложения и микросервисы.
              </p>
              <div className="mt-7 flex flex-wrap gap-2 sm:gap-3">
                <Link
                  href="#request"
                  className="rounded-full bg-cta px-4 py-3 text-sm font-semibold sm:px-6 sm:py-3.5 sm:text-base text-cta-foreground transition-[background-color,scale] hover:bg-cta-hover active:scale-[0.97]"
                >
                  Обсудить проект
                </Link>
                <Link
                  href="/solutions/"
                  className="rounded-full border border-border px-4 py-3 text-sm font-semibold sm:px-6 sm:py-3.5 sm:text-base transition-[border-color,scale] hover:border-luminous active:scale-[0.97]"
                >
                  Все решения
                </Link>
              </div>
            </div>
            <FloorPlan systems={systems}>
              <Office />
            </FloorPlan>
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-6 border-y border-border py-7 sm:grid-cols-4 lg:mt-6">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end gap-1">
                <dt className="text-sm text-muted-foreground">{f.label}</dt>
                <dd className="font-heading text-2xl font-semibold sm:text-3xl">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section>
        <Container className="py-20">
          <SectionHeading title="Что мы делаем" />
          <SolutionGroups />
        </Container>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <Container className="py-20">
          <SectionHeading title="Выполненные проекты">
            <Link href="/projects/" className={linkClass}>
              Все проекты
            </Link>
          </SectionHeading>
          <ProjectGrid items={projects.filter((p) => p.featured)} />
        </Container>
      </section>

      <section>
        <Container className="reveal grid gap-12 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl sm:text-4xl">После запуска</h2>
            <p className="mt-5 max-w-prose text-lg text-muted-foreground">
              Обучаем сотрудников на их рабочих местах. Охранникам показываем, как найти запись с камеры, бухгалтерам — как проверить время смены в 1С. Если потребуется помощь, подключимся удалённо или приедем на объект.
            </p>
            <Link href="/company/" className={`mt-6 inline-block ${linkClass}`}>
              О компании и партнёрах
            </Link>
          </div>
          <div>
            <h3 className="mb-4 text-lg">Партнёрские статусы</h3>
            <ul className="divide-y divide-border border-y border-border">
              {statuses.map((s) => (
                <li key={s} className="py-3">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
