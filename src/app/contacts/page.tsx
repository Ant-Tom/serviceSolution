import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactBand, Container, PageIntro } from "@/components/sections";
import { JsonLd, organizationLd } from "@/components/json-ld";
import { company } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Контакты",
  description:
    "Телефон +7 (843) 207-25-50, офис в Казани на пр. Ямашева, 37А. Пн–Пт с 8:00 до 18:00. Оставьте заявку на обследование объекта.",
  path: "/contacts/",
});

export default function ContactsPage() {
  const rows = [
    { label: "Телефон", value: company.phone, href: company.phoneHref },
    { label: "Почта", value: company.email, href: `mailto:${company.email}` },
    { label: "Адрес", value: company.address },
    { label: "Часы работы", value: company.hours },
  ];

  return (
    <>
      <JsonLd data={organizationLd} />
      <PageIntro crumbs={[{ name: "Контакты", path: "/contacts/" }]} title="Контакты">
        Позвоните или напишите: инженер уточнит задачу и предложит время для обследования объекта.
      </PageIntro>
      <Container className="py-16">
        <dl className="divide-y divide-border border-y border-border">
          {rows.map((r) => (
            <div key={r.label} className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="text-muted-foreground">{r.label}</dt>
              <dd className="text-xl font-medium">
                {r.href ? (
                  <a href={r.href} className="underline decoration-signal decoration-2 underline-offset-4">
                    {r.value}
                  </a>
                ) : (
                  r.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
      <ContactBand />
    </>
  );
}
