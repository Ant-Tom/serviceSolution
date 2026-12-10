import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ContactBand, Container, PageIntro } from "@/components/sections";
import { groups, solutions } from "@/content/site";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

function findSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}

export async function generateMetadata(props: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const solution = findSolution(slug);
  return solution ? { title: solution.title, description: solution.intro } : {};
}

export default function SolutionPage(props: PageProps<"/solutions/[slug]">) {
  return (
    <Suspense fallback={<section className="min-h-[60vh] bg-ink" />}>
      <SolutionContent params={props.params} />
    </Suspense>
  );
}

async function SolutionContent({ params }: { params: PageProps<"/solutions/[slug]">["params"] }) {
  const { slug } = await params;
  const solution = findSolution(slug);
  if (!solution) notFound();

  const related = solutions.filter((s) => s.group === solution.group && s.slug !== solution.slug);

  return (
    <>
      <PageIntro title={solution.title}>
        <p>{solution.intro}</p>
      </PageIntro>

      <Container className="grid gap-14 py-16 md:grid-cols-[1fr_18rem]">
        <section>
          <h2 className="mb-6 text-2xl font-semibold">Что делаем</h2>
          <ul className="divide-y divide-border border-y border-border">
            {solution.services.map((service) => (
              <li key={service} className="flex gap-4 py-4 text-lg">
                <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 bg-signal" />
                {service}
              </li>
            ))}
          </ul>
        </section>

        <aside>
          <h2 className="mb-1 font-semibold">{groups[solution.group].title}</h2>
          <p className="mb-4 text-sm text-muted-foreground">Часто заказывают вместе</p>
          <ul className="space-y-2">
            {related.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="font-medium underline decoration-signal decoration-2 underline-offset-4"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>

      <ContactBand solution={solution.slug} />
    </>
  );
}
