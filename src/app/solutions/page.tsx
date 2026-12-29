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
        Девять направлений в трёх областях. Проектируем инженерные системы, автоматизируем бизнес и разрабатываем программное обеспечение.
      </PageIntro>
      <Container className="py-16">
        <SolutionGroups />
      </Container>
      <ContactBand />
    </>
  );
}
