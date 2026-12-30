# serviceSolution

Сайт ГК «Умные решения»: системы безопасности, сети и автоматизация бизнеса.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui.

## Запуск

```bash
pnpm install
cp .env.example .env.local   # и вписать адрес вебхука Битрикс24
pnpm dev
```

Сайт откроется на http://localhost:3000.

## Где что лежит

- `src/content/site.ts` — контакты, решения и партнёры.
- `src/content/projects.ts` и `directions.ts` — портфолио, примеры внедрений и сценарии автоматизации.
- `src/components/development.tsx` — услуги разработки без кейсов. Иллюстрации для них находятся в `public/development.svg`.
- Портфолио сверяется с [каталогом на прежнем сайте](https://ur-gk.ru/projects/) по полю `oldPath`. Публикация в «Проектах» сама по себе не означает разработку сайта или приложения.
- `src/app/` — страницы: главная, `/solutions`, `/solutions/[slug]`, `/projects`, `/company`, `/contacts`.
- `src/components/office.tsx` — изометрический макет на главной. Рисунок и подвижные слои в `floor-plan.tsx` используют общие координаты 660 × 452.
- `src/components/flow-player.tsx` — схема на странице автоматизации.
- `src/components/lead-form.tsx` и `src/app/actions/lead.ts` — форма заявки, создаёт лид в Битрикс24.

## Переменные окружения

| Имя | Что это |
|---|---|
| `BITRIX24_WEBHOOK_URL` | Входящий вебхук Битрикс24 с правом CRM. Без него форма показывает ошибку и просит позвонить. |
| `NEXT_PUBLIC_SITE_URL` | Адрес сайта для canonical, sitemap и Open Graph. По умолчанию `https://ur-gk.ru`. |
| `NEXT_PUBLIC_YANDEX_VERIFICATION` | Код подтверждения из Яндекс.Вебмастера. |
| `NEXT_PUBLIC_GOOGLE_VERIFICATION` | Код подтверждения из Google Search Console. |

## SEO

- Адреса решений и завершающий «/» совпадают со старым сайтом ur-gk.ru. Старые подстраницы, каталог, партнёры и новости перенаправляются (308) на ближайшие новые страницы — правила в `next.config.ts`.
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest` и картинки Open Graph генерируются из `src/content/site.ts`.
- Разметка Schema.org: `LocalBusiness` на главной и в контактах, `Service` на страницах решений, `BreadcrumbList` на внутренних страницах.


## Проверка после изменения анимации

1. Выполните `pnpm lint`, `pnpm build` и `pnpm build:hosting`. Инструкция для Timeweb находится в [hosting/README.md](hosting/README.md).
2. На главной проверьте пять систем мышью, клавиатурой и на телефоне. Нажатие закрепляет выбор, повторное нажатие или Esc сбрасывает его. Ссылка под схемой ведёт на страницу выбранной услуги.
3. Проверьте паузу и возобновление движения. Вне экрана схема останавливается. При включённом в системе уменьшении движения подписи, числа и этапы сразу видны без проигрывания.
4. На `/avtomatizatsiya-biznesa/` и `/solutions/web-razrabotka/` повторите анимацию этапов. На узком экране линия идёт сверху вниз.
5. Сравните главную с предыдущей сборкой в Lighthouse на одном сервере с одинаковыми настройками сжатия, кеша и профиля устройства. Проверьте LCP, CLS и объём загрузки.
