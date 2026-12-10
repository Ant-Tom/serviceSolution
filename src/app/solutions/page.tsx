import type { Metadata } from "next";
import { ContactBand, Container, PageIntro, SolutionGroups } from "@/components/sections";

export const metadata: Metadata = { title: "Решения" };

export default function SolutionsPage() {
  return (
    <>
      <PageIntro title="Решения">
        Девять направлений в трёх областях. Можно заказать одну систему или весь объект под ключ.
      </PageIntro>
      <Container className="py-16">
        <SolutionGroups />
      </Container>
      <ContactBand />
    </>
  );
}
