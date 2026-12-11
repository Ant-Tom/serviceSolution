import type React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { FloorPlan } from "@/components/floor-plan";
import { JsonLd, organizationLd } from "@/components/json-ld";
import { ContactBand, Container, linkClass, SectionHeading, SolutionGroups } from "@/components/sections";
import { ProjectGrid } from "@/components/project-card";
import { projects } from "@/content/projects";
import { company, partners, statuses } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const facts = [
  { value: String(company.since), label: "год основания" },
  { value: "9", label: "направлений под ключ" },
  { value: "Platinum", label: "статус у Kaspersky и «Кода безопасности»" },
];

export default function Home() {
  return (
    <>
      <JsonLd data={organizationLd} />

      <section>
        <Container className="pt-14 pb-10 sm:pt-20">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h1 className="max-w-[15ch] text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl">
              Безопасность, сети и автоматизация для вашего объекта
            </h1>
            <div className="rise space-y-7" style={{ "--d": "120ms" } as React.CSSProperties}>
              <p className="text-lg text-muted-foreground">
                Проектируем, монтируем и обслуживаем инженерные и ИТ-системы предприятий. Работаем с{" "}
                {company.since} года, офис в Казани.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="#request"
                  className="rounded-full bg-cta px-6 py-3.5 font-semibold text-cta-foreground transition-[background-color,scale] hover:bg-cta-hover active:scale-[0.97]"
                >
                  Заказать обследование
                </Link>
                <Link
                  href="/solutions/"
                  className="rounded-full border border-border bg-card px-6 py-3.5 font-semibold transition-[border-color,scale] hover:border-luminous active:scale-[0.97]"
                >
                  Все решения
                </Link>
              </div>
            </div>
          </div>

          <dl style={{ "--d": "240ms" } as React.CSSProperties} className="rise mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse bg-card px-6 py-5">
                <dt className="mt-1 text-sm text-muted-foreground">{f.label}</dt>
                <dd className="font-heading text-3xl font-semibold tracking-tight text-luminous">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="plan-title">
        <Container className="py-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 id="plan-title" className="text-2xl sm:text-3xl">
              Все системы объекта на одном плане
            </h2>
            <p className="text-sm text-muted-foreground">Выберите систему, чтобы выделить её на плане</p>
          </div>
          <div className="reveal">
            <FloorPlan />
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20">
          <SectionHeading title="Берём на себя весь цикл: обследование, проект, монтаж и обслуживание" />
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
            <h2 className="text-3xl sm:text-4xl">Делаем сложное простым</h2>
            <p className="mt-5 max-w-prose text-lg text-muted-foreground">
              Для многих компаний серверы, сети и системы безопасности — чёрный ящик. Мы подбираем
              решение под задачу и бюджет, внедряем его и остаёмся рядом: обучаем сотрудников и
              обслуживаем систему после запуска.
            </p>
            <Link href="/company/" className={`mt-6 inline-block ${linkClass}`}>
              О компании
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

      <section className="border-t border-border">
        <Container className="py-16">
          <h2 className="mb-6 text-xl">Работаем с оборудованием и ПО</h2>
          <ul className="reveal flex flex-wrap gap-2">
            {partners.map((p) => (
              <li key={p} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground">
                {p}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
