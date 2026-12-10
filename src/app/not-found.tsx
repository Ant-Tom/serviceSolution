import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/sections";
import { solutions } from "@/content/site";

export const metadata: Metadata = { title: "Страница не найдена", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="bg-ink text-white">
      <Container className="py-20">
        <h1 className="text-4xl font-semibold sm:text-6xl">Страница не найдена</h1>
        <p className="mt-5 max-w-xl text-lg text-white/70">
          Возможно, адрес изменился после обновления сайта. Выберите нужное направление:
        </p>
        <ul className="mt-8 grid gap-2 sm:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}/`} className="underline decoration-signal decoration-2 underline-offset-4">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="mt-10 inline-block rounded-sm bg-signal px-5 py-3 font-semibold text-ink">
          На главную
        </Link>
      </Container>
    </section>
  );
}
