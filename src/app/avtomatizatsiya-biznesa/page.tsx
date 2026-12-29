import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseStudies, FlowSchema, ScenarioGrid, WorkSteps } from "@/components/direction";
import { JsonLd, organizationId } from "@/components/json-ld";
import { ContactBand, Container, PageIntro } from "@/components/sections";
import { SolutionIcon } from "@/components/solution-icon";
import { automation } from "@/content/directions";
import { solutions } from "@/content/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const path = "/avtomatizatsiya-biznesa/";
const title = "Автоматизация бизнеса на Битрикс24 и 1С";
const description =
  "Связываем звонки, заявки, продажи, склад и бухгалтерию в одну систему на Битрикс24 и 1С. Внедрение, интеграция и сопровождение в Казани, примеры проектов.";

export const metadata: Metadata = pageMetadata({ title: `${title} в Казани`, description, path });

const parts = ["sovmestnaya-rabota", "1s-predpriyatie", "web-razrabotka"];

export default function AutomationPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          description,
          url: absoluteUrl(path),
          provider: { "@id": organizationId },
          areaServed: "Казань",
        }}
      />
      <PageIntro title={title} crumbs={[{ name: "Автоматизация бизнеса", path }]}>
        <p>
          Когда покупатель звонит, менеджер видит в Битрикс24 историю заказов. Во время разговора он может проверить остатки на складе и выставить счёт через 1С. Настраиваем такой обмен между телефонией, CRM и учётной системой.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#request"
            className="rounded-full bg-cta px-6 py-3 font-semibold text-cta-foreground hover:bg-cta-hover active:scale-[0.97]"
          >
            Обсудить автоматизацию
          </a>
          <a href="#cases" className="rounded-full border border-border px-6 py-3 font-semibold text-foreground hover:bg-secondary">
            Смотреть примеры
          </a>
        </div>
      </PageIntro>

      <FlowSchema title={automation.flowTitle} steps={automation.flow} />
      <ScenarioGrid title={automation.scenariosTitle} items={automation.scenarios} />

      <Container className="pb-16 sm:pb-20">
        <h2 className="mb-6 text-2xl">Подробнее о направлениях</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {parts.map((slug) => {
            const s = solutions.find((x) => x.slug === slug)!;
            return (
              <li key={slug}>
                <Link
                  href={`/solutions/${slug}/`}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-luminous"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-luminous transition-colors group-hover:bg-luminous group-hover:text-white">
                    <SolutionIcon slug={slug} className="size-[22px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-lg leading-snug font-semibold">{s.title}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{s.short}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground group-hover:text-luminous" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>

      <div id="cases" className="scroll-mt-24">
        <CaseStudies title="Как это работает у наших клиентов" featured={automation.featured} more={automation.more} />
      </div>
      <WorkSteps />
      <ContactBand solution="sovmestnaya-rabota" />
    </>
  );
}
