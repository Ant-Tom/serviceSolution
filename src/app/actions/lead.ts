"use server";

import { company, solutions } from "@/content/site";

export type LeadField = "name" | "phone" | "email" | "consent";

export type LeadState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<LeadField, string>>;
  /** Введённые значения возвращаем, чтобы форма не очищалась после ошибки */
  values?: Record<string, string>;
};

const text = (form: FormData, key: string, max = 500) =>
  String(form.get(key) ?? "").trim().slice(0, max);

/**
 * Создаёт лид в Битрикс24 через входящий вебхук (метод crm.lead.add).
 * Адрес вебхука берётся из переменной окружения BITRIX24_WEBHOOK_URL,
 * например https://portal.bitrix24.ru/rest/1/abc123xyz/
 */
export async function submitLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  const values = {
    name: text(form, "name", 100),
    phone: text(form, "phone", 30),
    email: text(form, "email", 100),
    solution: text(form, "solution", 100),
    comment: text(form, "comment", 2000),
    consent: form.get("consent") === "on" ? "on" : "",
  };

  // Скрытое поле-ловушка: человек его не видит и не заполняет, бот заполняет.
  if (text(form, "company_site")) {
    return { status: "success", message: "Заявка отправлена. Инженер перезвонит в рабочее время." };
  }

  const errors: LeadState["errors"] = {};
  if (values.name.length < 2) errors.name = "Укажите, как к вам обращаться";
  if (values.phone.replace(/\D/g, "").length < 10) errors.phone = "Укажите телефон, минимум 10 цифр";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Проверьте адрес почты";
  if (!values.consent) errors.consent = "Нужно согласие на обработку персональных данных";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Проверьте поля формы", errors, values };
  }

  const webhook = process.env.BITRIX24_WEBHOOK_URL;
  if (!webhook) {
    console.error("BITRIX24_WEBHOOK_URL не задан: заявка не отправлена");
    return {
      status: "error",
      message: `Не удалось отправить заявку. Позвоните нам: ${company.phone}`,
      values,
    };
  }

  const solutionTitle = solutions.find((s) => s.slug === values.solution)?.title;
  const fields = {
    TITLE: `Заявка с сайта${solutionTitle ? `: ${solutionTitle}` : ""}`,
    NAME: values.name,
    PHONE: [{ VALUE: values.phone, VALUE_TYPE: "WORK" }],
    ...(values.email && { EMAIL: [{ VALUE: values.email, VALUE_TYPE: "WORK" }] }),
    COMMENTS: [solutionTitle && `Направление: ${solutionTitle}`, values.comment].filter(Boolean).join("\n\n"),
    SOURCE_ID: "WEB",
  };

  try {
    const res = await fetch(new URL("crm.lead.add.json", webhook.endsWith("/") ? webhook : `${webhook}/`), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fields, params: { REGISTER_SONET_EVENT: "Y" } }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json().catch(() => null)) as { result?: number; error_description?: string } | null;
    if (!res.ok || !data?.result) {
      throw new Error(`Битрикс24 ответил ${res.status}: ${data?.error_description ?? "нет id лида"}`);
    }
  } catch (err) {
    console.error("Не удалось создать лид в Битрикс24", err);
    return {
      status: "error",
      message: `Не удалось отправить заявку. Попробуйте ещё раз или позвоните: ${company.phone}`,
      values,
    };
  }

  return { status: "success", message: "Заявка отправлена. Инженер перезвонит в рабочее время." };
}
