import type { Metadata } from "next";
import Link from "next/link";
import { FloorPlan } from "@/components/floor-plan";
import { ContactBand, Container, ProjectList, SolutionGroups } from "@/components/sections";
import { JsonLd, organizationLd } from "@/components/json-ld";
import { company, partners, statuses } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={organizationLd} />
      <section className="bg-ink text-white">
        <Container className="pt-14 pb-16 sm:pt-20">
          <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-end">
            <h1 className="max-w-[16ch] text-4xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
              Безопасность, сети и автоматизация для вашего объекта
            </h1>
            <div className="space-y-6">
              <p className="text-lg text-white/70">
                Проектируем, монтируем и обслуживаем инженерные и ИТ-системы предприятий. Работаем с {company.since} года, офис в Казани.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="#request"
                  className="rounded-sm bg-signal px-5 py-3 font-semibold text-ink hover:bg-[#ffd21f]"
                >
                  Заказать обследование
                </Link>
                <Link
                  href="/solutions/"
                  className="rounded-sm border border-white/30 px-5 py-3 font-semibold hover:border-white"
                >
                  Все решения
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-8">
            <p className="mb-4 text-sm text-white/55">
              Наведите на систему, чтобы увидеть, где она стоит на объекте
            </p>
            <FloorPlan />
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-20">
          <h2 className="mb-10 max-w-[24ch] text-3xl font-semibold sm:text-4xl">
            Берём на себя весь цикл: обследование, проект, монтаж и обслуживание
          </h2>
          <SolutionGroups />
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold sm:text-4xl">Выполненные проекты</h2>
            <Link href="/projects/" className="font-medium underline decoration-signal decoration-2 underline-offset-4">
              Все проекты
            </Link>
          </div>
          <ProjectList />
        </Container>
      </section>

      <section>
        <Container className="grid gap-12 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">Делаем сложное простым</h2>
            <p className="mt-5 max-w-prose text-lg text-muted-foreground">
              Для многих компаний серверы, сети и системы безопасности — чёрный ящик. Мы подбираем
              решение под задачу и бюджет, внедряем его и остаёмся рядом: обучаем сотрудников и
              обслуживаем систему после запуска.
            </p>
            <Link
              href="/company/"
              className="mt-6 inline-block font-medium underline decoration-signal decoration-2 underline-offset-4"
            >
              О компании
            </Link>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Партнёрские статусы</h3>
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
          <h2 className="mb-6 text-xl font-semibold">Работаем с оборудованием и ПО</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg text-muted-foreground">
            {partners.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
