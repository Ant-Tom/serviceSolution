import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Quote } from "lucide-react";
import { ContactBand, Container, PageIntro } from "@/components/sections";
import { ProjectCard } from "@/components/project-card";
import { ProjectGallery } from "@/components/project-gallery";
import { JsonLd, organizationId } from "@/components/json-ld";
import { projects } from "@/content/projects";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const findProject = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = findProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary.slice(0, 200),
    path: `/projects/${project.slug}/`,
    image: project.cover,
  });
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<section className="min-h-[60vh]" />}>
      <ProjectContent params={props.params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.category === project.category && p.slug !== project.slug).slice(0, 3);
  const { cover } = project;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          image: absoluteUrl(cover.src),
          url: absoluteUrl(`/projects/${project.slug}/`),
          creator: { "@id": organizationId },
        }}
      />
      <PageIntro
        title={project.title}
        crumbs={[
          { name: "Проекты", path: "/projects/" },
          { name: project.title, path: `/projects/${project.slug}/` },
        ]}
      >
        <p>{project.task}</p>
        <a href="#request" className="mt-4 inline-flex items-center gap-2 py-2 font-semibold text-link underline-offset-4 hover:underline">
          Обсудить похожую задачу <span aria-hidden="true">↓</span>
        </a>
      </PageIntro>

      <Container className="grid gap-12 py-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <article className="min-w-0">
          <div
            className={`relative mb-12 aspect-[3/2] overflow-hidden rounded-3xl border border-border ${
              cover.fit === "contain" ? "bg-white" : "bg-secondary"
            }`}
          >
            <Image
              src={cover.src}
              alt={project.title}
              fill
              priority
              sizes="(min-width: 1024px) 800px, 100vw"
              className={cover.fit === "contain" ? "object-contain p-16" : "object-cover"}
            />
          </div>

          <div className="max-w-prose space-y-10">
            {project.sections.map((s, i) => (
              <section key={i}>
                {s.heading && <h2 className="mb-4 text-2xl">{s.heading}</h2>}
                <div className="space-y-3 text-lg leading-relaxed">
                  {s.paragraphs.map((p, j) => (
                    <p key={j} className={p.endsWith(":") ? "pt-2 font-semibold" : undefined}>
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {project.gallery.length > 0 && (
            <section className="mt-14" aria-labelledby="gallery-title">
              <h2 id="gallery-title" className="mb-5 text-2xl">
                Фото с объекта
              </h2>
              <ProjectGallery images={project.gallery} title={project.title} />
            </section>
          )}

          {project.review && (
            <figure className="mt-14 rounded-3xl border border-border bg-card p-7 sm:p-10">
              <Quote aria-hidden="true" className="mb-4 size-8 text-luminous" />
              <blockquote className="space-y-3 text-lg leading-relaxed">
                {project.review.text.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </blockquote>
              {(project.review.author || project.review.role) && (
                <figcaption className="mt-6 border-t border-border pt-5">
                  {project.review.author && <span className="block font-semibold">{project.review.author}</span>}
                  {project.review.role && (
                    <span className="block text-sm text-muted-foreground">{project.review.role}</span>
                  )}
                </figcaption>
              )}
            </figure>
          )}
        </article>

        <aside className="h-fit space-y-6 lg:sticky lg:top-28">
          <dl className="space-y-4 rounded-2xl border border-border bg-card p-6">
            <div>
              <dt className="text-sm text-muted-foreground">Направление</dt>
              <dd className="font-medium">{project.category}</dd>
            </div>
            {project.client && (
              <div>
                <dt className="text-sm text-muted-foreground">Заказчик</dt>
                <dd className="font-medium">{project.client}</dd>
              </div>
            )}
          </dl>
          <div className="rounded-2xl bg-band p-6 text-band-foreground">
            <p className="font-heading text-lg font-semibold">Оценка стоимости</p>
            <p className="mt-2 text-sm text-band-muted">Уточним объём работ и подготовим предварительную смету.</p>
            <a
              href="#request"
              className="mt-5 inline-block rounded-full bg-cta px-5 py-3 font-semibold text-cta-foreground transition-[background-color,scale] hover:bg-cta-hover active:scale-[0.97]"
            >
              Запросить смету
            </a>
          </div>
        </aside>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-border bg-card">
          <Container className="py-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl sm:text-3xl">Другие проекты</h2>
              <Link href="/projects/" className="font-medium text-link underline decoration-link/35 decoration-2 underline-offset-4 hover:decoration-link">
                Все проекты
              </Link>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <ContactBand solution={project.inquiry} />
    </>
  );
}
