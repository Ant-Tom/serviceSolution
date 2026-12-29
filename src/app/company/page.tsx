import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactBand, Container, PageIntro } from "@/components/sections";
import { company, milestones, partners, statuses } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "О компании",
  description:
    "ГК «Умные решения» с 2006 года проектирует, внедряет и обслуживает ИТ-инфраструктуру и системы безопасности. Партнёр Kaspersky, «Кода безопасности», 1С-Битрикс.",
  path: "/company/",
});

const work = [
  { title: "Выезд на объект", text: "Выезжаем на объект и описываем текущую инфраструктуру." },
  { title: "Подбор решения", text: "Сравниваем варианты по цене и объясняем, какое оборудование можно оставить." },
  { title: "Внедрение", text: "Монтируем, настраиваем и сдаём систему в эксплуатацию." },
  { title: "Обучение и сопровождение", text: "Показываем сотрудникам, как работать с системой. После запуска проводим плановое обслуживание." },
];

export default function CompanyPage() {
  return (
    <>
      <PageIntro crumbs={[{ name: "О компании", path: "/company/" }]} title={company.fullName}>
        Команда инженеров и разработчиков из Казани. С {company.since} года проектируем, внедряем и
        обслуживаем ИТ-инфраструктуру и системы безопасности предприятий. Разрабатываем сайты, мобильные приложения и микросервисы.
      </PageIntro>

      <Container className="py-16">
        <h2 className="mb-8 text-3xl font-semibold">Как мы работаем</h2>
        <ol className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {work.map((step, i) => (
            <li key={step.title} className="bg-background p-6">
              <span className="text-sm font-semibold text-muted-foreground tabular-nums">Шаг {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <section className="border-y border-border bg-card">
        <Container className="grid gap-12 py-16 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-semibold">История</h2>
            <ol className="space-y-6 border-l-2 border-luminous pl-6">
              {milestones.map((m) => (
                <li key={m.year}>
                  <span className="text-2xl font-semibold tabular-nums">{m.year}</span>
                  <p className="mt-1 text-muted-foreground">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="mb-6 text-3xl font-semibold">Статусы</h2>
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

      <Container className="py-16">
        <h2 className="mb-6 text-xl font-semibold">Партнёры</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg text-muted-foreground">
          {partners.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Container>

      <ContactBand />
    </>
  );
}
