import type { Metadata } from "next";
import Link from "next/link";
import { ContactBand, Container, linkClass } from "@/components/sections";
import { solutions } from "@/content/site";

export const metadata: Metadata = { title: "Страница не найдена", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Container className="py-20">
        <p className="font-heading text-7xl font-semibold text-luminous">404</p>
        <h1 className="mt-4 text-4xl sm:text-6xl">Страница не найдена</h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          Возможно, адрес изменился после обновления сайта. Выберите нужное направление.
        </p>
        <ul className="mt-8 grid gap-2 sm:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}/`} className={linkClass}>
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-cta px-6 py-3.5 font-semibold text-cta-foreground hover:bg-cta-hover"
        >
          На главную
        </Link>
      </Container>
      <ContactBand />
    </>
  );
}
