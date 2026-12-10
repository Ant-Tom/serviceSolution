import type { Metadata } from "next";
import { ContactBand, Container, PageIntro, ProjectList } from "@/components/sections";

export const metadata: Metadata = { title: "Проекты" };

export default function ProjectsPage() {
  return (
    <>
      <PageIntro title="Выполненные проекты">
        Системы физической безопасности, сети и автоматизация для заказчиков из разных отраслей.
      </PageIntro>
      <Container className="py-16">
        <ProjectList />
      </Container>
      <ContactBand />
    </>
  );
}
