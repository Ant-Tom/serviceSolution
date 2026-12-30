// Используется только серверным действием и сборщиком Timeweb.
// В CRM попадают названия известных страниц без строки запроса и фрагмента.
import { nav, solutions } from "../content/site.ts";
import { projects } from "../content/projects.ts";

export const leadSources = new Map([
  ["/", "Главная"],
  ["/privacy/", "Политика конфиденциальности"],
  ...nav.map(({ href, label }) => [href, label] as const),
  ...solutions.map(({ slug, title }) => [`/solutions/${slug}/`, title] as const),
  ...projects.map(({ slug, title }) => [`/projects/${slug}/`, `Проект — ${title}`] as const),
]);
