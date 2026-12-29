import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactBand, Container, PageIntro } from "@/components/sections";
import { JsonLd, organizationId } from "@/components/json-ld";
import { SolutionIcon } from "@/components/solution-icon";
import { CaseStudies } from "@/components/direction";
import { solutionCases } from "@/content/directions";
import { developmentServices, groups, solutions } from "@/content/site";

import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

function findSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}

export async function generateMetadata(props: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const solution = findSolution(slug);
  if (!solution) return {};
  return pageMetadata({
    title: slug === "web-razrabotka"
      ? "Разработка сайтов, мобильных приложений и микросервисов в Казани"
      : `${solution.title} в Казани`,
    description: solution.intro,
    path: `/solutions/${solution.slug}/`,
  });
}

export default function SolutionPage(props: PageProps<"/solutions/[slug]">) {
  return (
    <Suspense fallback={<section className="min-h-[60vh]" />}>
      <SolutionContent params={props.params} />
    </Suspense>
  );
}

async function SolutionContent({ params }: { params: PageProps<"/solutions/[slug]">["params"] }) {
  const { slug } = await params;
  const solution = findSolution(slug);
  if (!solution) notFound();

  const development = solution.slug === "web-razrabotka";
  const offers = development ? developmentServices : solution.services.map((name) => ({ name }));
  const cases = development ? undefined : solutionCases[solution.slug];
  const related = solutions.filter((s) => s.group === solution.group && s.slug !== solution.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: solution.title,
          description: solution.intro,
          url: absoluteUrl(`/solutions/${solution.slug}/`),
          provider: { "@id": organizationId },
          areaServed: "Казань",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: solution.title,
            itemListElement: offers.map((service) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", ...service },
            })),
          },
        }}
      />
      <PageIntro
        title={solution.title}
        crumbs={[
          { name: "Решения", path: "/solutions/" },
          { name: solution.title, path: `/solutions/${solution.slug}/` },
        ]}
      >
        {!development && <p>{solution.intro}</p>}
      </PageIntro>

      {development ? (
        <Container className="py-8 sm:py-12">
          <dl className="divide-y divide-border">
            {developmentServices.map(({ name, description }) => (
              <div key={name} className="grid gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-8 sm:py-7">
                <dt className="font-heading text-lg font-semibold sm:text-xl">{name}</dt>
                <dd className="max-w-prose text-muted-foreground sm:text-lg">{description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      ) : (
        <Container className="grid gap-14 py-16 md:grid-cols-[1fr_18rem]">
          <section>
            <h2 className="mb-6 text-2xl">Что делаем</h2>
            <ul className="divide-y divide-border border-y border-border">
              {solution.services.map((service) => (
                <li key={service} className="flex gap-4 py-4 text-lg">
                  <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-luminous" />
                  {service}
                </li>
              ))}
            </ul>
          </section>

          <aside className="h-fit rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg">{groups[solution.group].title}</h2>
            <p className="mt-1 mb-5 text-sm text-muted-foreground">Другие услуги раздела</p>
            <ul className="space-y-1">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions/${s.slug}/`}
                    className="-mx-2 flex items-center gap-3 rounded-xl px-2 py-2 font-medium hover:bg-secondary"
                  >
                    <span className="grid size-9 place-items-center rounded-lg bg-secondary text-luminous">
                      <SolutionIcon slug={s.slug} className="size-[18px]" />
                    </span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      )}

      {cases && (
        <>
          <CaseStudies featured={cases.slice(0, 2)} more={cases.slice(2)} />
          <Container className="pb-16">
            <Link
              href="/avtomatizatsiya-biznesa/"
              className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-luminous sm:p-8"
            >
              <span>
                <span className="block font-heading text-xl font-semibold">Как мы связываем Битрикс24 и 1С</span>
                <span className="mt-1 block text-muted-foreground">
                  Схема автоматизации от заявки до отчёта и все примеры внедрений
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 text-muted-foreground transition-[translate,color] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-luminous"
              />
            </Link>
          </Container>
        </>
      )}

      <ContactBand solution={solution.slug} />
    </>
  );
}
