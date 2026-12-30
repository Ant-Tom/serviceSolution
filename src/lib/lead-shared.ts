// Общая часть формы заявки: проверка полей и тексты.
// Используется и серверным действием (Node.js), и статической версией (PHP на хостинге).
import { company, catalog } from "../content/site.ts";

// Тему заявки можно уточнить, не создавая отдельных страниц для каждого вида разработки.
export const leadOptions = [
  ...Object.values(catalog),
  { slug: "development-web", title: "Сайт" },
  { slug: "development-mobile", title: "Мобильное приложение" },
  { slug: "development-services", title: "Микросервисы" },
  { slug: "development-bitrix24", title: "Интеграция с Битрикс24 Вайбкод" },
];

export const startOptions = ["Срочно", "В течение месяца", "Позже"] as const;

export type LeadField = "phone" | "email" | "consent";

export type LeadState = {
  status: "idle" | "success" | "error";
  message?: string;
  created?: boolean;
  errors?: Partial<Record<LeadField, string>>;
  /** Введённые значения возвращаем, чтобы форма не очищалась после ошибки */
  values?: Record<string, string>;
};

export const SUCCESS_MESSAGE = "Заявка отправлена. Инженер перезвонит в рабочее время.";
export const failMessage = () => `Не удалось отправить заявку. Попробуйте ещё раз или позвоните: ${company.phone}`;

const text = (form: FormData, key: string, max = 500) => String(form.get(key) ?? "").trim().slice(0, max);

export function readLead(form: FormData) {
  const values = {
    name: text(form, "name", 100),
    phone: text(form, "phone", 30),
    email: text(form, "email", 100),
    solution: text(form, "solution", 100),
    source: text(form, "source", 200),
    start: startOptions.find((option) => option === form.get("start")) ?? "",
    comment: text(form, "comment", 2000),
    consent: form.get("consent") === "on" ? "on" : "",
  };

  const errors: LeadState["errors"] = {};
  const digits = values.phone.replace(/\D/g, "").length;
  if (digits < 10 || digits > 15 || !/^\+?[0-9() .\s-]+$/.test(values.phone)) {
    errors.phone = "Укажите номер телефона, от 10 до 15 цифр";
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Проверьте адрес почты";
  if (!values.consent) errors.consent = "Нужно согласие на обработку персональных данных";

  return {
    values,
    errors,
    /** Скрытое поле-ловушка: человек его не видит и не заполняет, бот заполняет. */
    isBot: Boolean(text(form, "company_site")),
    solutionTitle: leadOptions.find((s) => s.slug === values.solution)?.title,
  };
}
