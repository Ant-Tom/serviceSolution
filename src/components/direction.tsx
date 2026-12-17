// Блоки страниц направлений: схема потока данных, типовые задачи, разборы проектов и этапы работы.
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectGrid } from "@/components/project-card";
import { Container, SectionHeading } from "@/components/sections";
import { projects, type Project } from "@/content/projects";
import { caseStudies, workSteps, type CaseStudy, type Direction, type FlowStep } from "@/content/directions";

function projectOf(c: CaseStudy): Project {
  const project = projects.find((p) => p.slug === c.project);
  if (!project) throw new Error(`Нет проекта ${c.project} для кейса «${c.headline}»`);
  return project;
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-muted-foreground">
      {children}
    </span>
  );
}

/**
 * Поток данных между системами, как кабель на плане объекта:
 * по линии бегут «пакеты», узлы — этапы. На телефоне линия вертикальная.
 */
export function FlowSchema({ title, steps }: { title: string; steps: FlowStep[] }) {
  return (
    <section aria-labelledby="flow-title" className="border-b border-border bg-secondary/40">
      <Container className="py-16 sm:py-20">
        <h2 id="flow-title" className="mb-12 max-w-[22ch] text-3xl leading-tight sm:text-4xl">
          {title}
        </h2>
        <ol
          className="relative grid gap-8 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-6"
          style={{ "--n": steps.length } as React.CSSProperties}
        >
          {/* Линия: вертикальная на телефоне, горизонтальная на широком экране */}
          <span aria-hidden="true" className="flow-track">
            <span className="flow-packet" />
            <span className="flow-packet [animation-delay:-2.2s]" />
          </span>
          {steps.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-4 lg:block">
              <span className="relative z-10 grid size-12 place-items-center rounded-full border-2 border-luminous bg-background font-heading text-lg font-semibold text-luminous">
                {i + 1}
              </span>
              <div className="lg:mt-5">
                <span className="text-xs font-semibold tracking-wide text-cta uppercase">{step.tool}</span>
                <h3 className="mt-1 text-xl">{step.title}</h3>
                <p className="mt-1.5 text-muted-foreground">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function ScenarioGrid({ title, items }: { title: string; items: Direction["scenarios"] }) {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading title={title} />
      <ul className="grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
        {items.map((s) => (
          <li key={s.title} className="reveal border-r border-b border-border p-6 sm:p-8">
            <h3 className="text-xl">{s.title}</h3>
            <p className="mt-2 text-muted-foreground">{s.text}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.tools.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Container>
  );
}

/** Разбор проекта: фото, что сделали, результат с крупной цифрой. Фото чередуется слева и справа. */
export function CaseStudyRow({ caseStudy, flip = false }: { caseStudy: CaseStudy; flip?: boolean }) {
  const project = projectOf(caseStudy);
  const { cover } = project;
  return (
    <article className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <Link
        href={`/projects/${project.slug}/`}
        tabIndex={-1}
        aria-hidden="true"
        className={`group relative block aspect-[3/2] overflow-hidden rounded-2xl border border-border ${
          cover.fit === "contain" ? "bg-white" : "bg-secondary"
        } ${flip ? "lg:order-last" : ""}`}
      >
        <Image
          src={cover.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 600px, 100vw"
          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
            cover.fit === "contain" ? "object-contain p-12" : "object-cover"
          }`}
        />
      </Link>
      <div>
        <p className="text-sm font-medium text-luminous">{project.title}</p>
        <h3 className="mt-2 text-2xl leading-tight sm:text-3xl">{caseStudy.headline}</h3>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {caseStudy.tools.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <ul className="mt-6 space-y-2.5">
          {caseStudy.did.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-luminous" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-secondary p-5 sm:flex-row sm:items-start sm:gap-5">
          {caseStudy.metric && (
            <p className="shrink-0">
              <span className="block font-heading text-4xl leading-none font-semibold text-cta">
                {caseStudy.metric.value}
              </span>
              <span className="mt-1.5 block max-w-[24ch] text-xs sm:max-w-[16ch] text-muted-foreground">{caseStudy.metric.label}</span>
            </p>
          )}
          <p className="font-medium">{caseStudy.result}</p>
        </div>
        <Link
          href={`/projects/${project.slug}/`}
          className="group mt-5 inline-flex items-center gap-1.5 font-medium text-link"
        >
          Подробнее о проекте
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}

export function CaseStudies({
  title = "Примеры из наших проектов",
  featured,
  more = [],
}: {
  title?: string;
  featured: string[];
  more?: string[];
}) {
  return (
    <section className="border-t border-border">
      <Container className="py-16 sm:py-20">
        <SectionHeading title={title}>
          <Link href="/projects/" className="font-medium text-link hover:underline">
            Все проекты
          </Link>
        </SectionHeading>
        <div className="space-y-16 sm:space-y-20">
          {featured.map((key, i) => (
            <CaseStudyRow key={key} caseStudy={caseStudies[key]} flip={i % 2 === 1} />
          ))}
        </div>
        {more.length > 0 && (
          <>
            <h3 className="mt-20 mb-8 text-2xl">Ещё проекты</h3>
            <ProjectGrid items={more.map((key) => projectOf(caseStudies[key]))} />
          </>
        )}
      </Container>
    </section>
  );
}

export function WorkSteps() {
  return (
    <Container className="py-16 sm:py-20">
      <SectionHeading title="Как работаем" />
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {workSteps.map((step, i) => (
          <li key={step.title} className="bg-card p-6">
            <span className="font-heading text-sm font-semibold text-muted-foreground tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 text-lg">{step.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{step.text}</p>
          </li>
        ))}
      </ol>
    </Container>
  );
}
