import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactBand, Container, PageIntro, SolutionGroups } from "@/components/sections";

export const metadata: Metadata = pageMetadata({
  title: "Решения",
  description:
    "Видеонаблюдение, СКУД, пожарная сигнализация, сети, телефония, Битрикс24 и 1С. Разработка сайтов, мобильных приложений и микросервисов в Казани.",
  path: "/solutions/",
});

export default function SolutionsPage() {
  return (
    <>
      <PageIntro crumbs={[{ name: "Решения", path: "/solutions/" }]} title="Решения">
        <nav aria-label="Направления" className="flex flex-wrap gap-2 text-sm font-medium text-foreground">
          <a className="rounded-full border border-border bg-card px-4 py-3 hover:border-luminous" href="#security">Безопасность</a>
          <a className="rounded-full border border-border bg-card px-4 py-3 hover:border-luminous" href="#infra">Сети и связь</a>
          <a className="rounded-full border border-border bg-card px-4 py-3 hover:border-luminous" href="#business">Автоматизация и разработка</a>
        </nav>
      </PageIntro>
      <Container className="py-8 sm:py-12">
        <SolutionGroups />
      </Container>
      <ContactBand />
    </>
  );
}
