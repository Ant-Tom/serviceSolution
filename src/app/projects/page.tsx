import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactBand, Container, PageIntro } from "@/components/sections";
import { ProjectGrid } from "@/components/project-card";
import { projectCategories, projects } from "@/content/projects";

export const metadata: Metadata = pageMetadata({
  title: "Выполненные проекты",
  description:
    "Проекты ГК «Умные решения»: контроль доступа, видеонаблюдение, пожарная безопасность, телефония, защита информации и автоматизация бизнеса.",
  path: "/projects/",
});

const anchor = (c: string) =>
  ({ "Физическая безопасность": "security", "Автоматизация и связь": "automation", "Защита информации": "infosec" })[c];

export default function ProjectsPage() {
  return (
    <>
      <PageIntro crumbs={[{ name: "Проекты", path: "/projects/" }]} title="Выполненные проекты">
        Как мы связали проходную мебельного цеха с 1С, объединили телефонию в филиалах банка и установили пожарную сигнализацию в глэмпинге.
      </PageIntro>
      <Container className="py-12">
        <nav aria-label="Разделы проектов" className="mb-10 flex flex-wrap gap-2">
          {projectCategories.map((c) => (
            <a
              key={c}
              href={`#${anchor(c)}`}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-luminous"
            >
              {c} <span className="text-muted-foreground">{projects.filter((p) => p.category === c).length}</span>
            </a>
          ))}
        </nav>
        <div className="space-y-16">
          {projectCategories.map((c, ci) => (
            <section key={c} id={anchor(c)} aria-labelledby={`${anchor(c)}-title`}>
              <h2 id={`${anchor(c)}-title`} className="mb-6 text-2xl sm:text-3xl">
                {c}
              </h2>
              <ProjectGrid items={projects.filter((p) => p.category === c)} priorityCount={ci === 0 ? 3 : 0} />
            </section>
          ))}
        </div>
      </Container>
      <ContactBand />
    </>
  );
}
