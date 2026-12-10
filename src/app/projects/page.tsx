import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactBand, Container, PageIntro, ProjectList } from "@/components/sections";

export const metadata: Metadata = pageMetadata({
  title: "Выполненные проекты",
  description:
    "Проекты ГК «Умные решения»: системы физической безопасности, противопожарная защита, СКС и автоматизация бизнеса.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageIntro crumbs={[{ name: "Проекты", path: "/projects/" }]} title="Выполненные проекты">
        Системы физической безопасности, сети и автоматизация для заказчиков из разных отраслей.
      </PageIntro>
      <Container className="py-16">
        <ProjectList />
      </Container>
      <ContactBand />
    </>
  );
}
