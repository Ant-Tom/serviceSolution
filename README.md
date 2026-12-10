# serviceSolution

Сайт ГК «Умные решения»: системы безопасности, сети и автоматизация бизнеса.

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui.

## Запуск

```bash
pnpm install
cp .env.example .env.local   # и вписать адрес вебхука Битрикс24
pnpm dev
```

Сайт откроется на http://localhost:3000.

## Где что лежит

- `src/content/site.ts` — весь текст сайта: контакты, решения, проекты, партнёры.
- `src/app/` — страницы: главная, `/solutions`, `/solutions/[slug]`, `/projects`, `/company`, `/contacts`.
- `src/components/floor-plan.tsx` — интерактивный план объекта на главной.
- `src/components/lead-form.tsx` и `src/app/actions/lead.ts` — форма заявки, создаёт лид в Битрикс24.

## Переменные окружения

| Имя | Что это |
|---|---|
| `BITRIX24_WEBHOOK_URL` | Входящий вебхук Битрикс24 с правом CRM. Без него форма показывает ошибку и просит позвонить. |
