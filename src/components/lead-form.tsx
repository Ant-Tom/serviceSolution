"use client";

import { useActionState, useId } from "react";
import { submitLead, type LeadField, type LeadState } from "@/app/actions/lead";
import { solutions } from "@/content/site";

const initialState: LeadState = { status: "idle" };

/** Тёмно-красный: читается на жёлтом фоне (контраст около 5:1) */
const ERROR_CLASS = "font-semibold text-[#8f1c0b]";

const PRIVACY_URL = "https://ur-gk.ru/include/licenses_detail.php";

const inputClass =
  "w-full rounded-sm border border-ink/25 bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink/40 focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ink aria-invalid:border-[#8f1c0b] aria-invalid:border-2";

export function LeadForm({ defaultSolution = "" }: { defaultSolution?: string }) {
  const [state, action, pending] = useActionState(submitLead, initialState);
  const id = useId();

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-sm bg-ink p-6 text-white">
        <p className="text-xl font-semibold">Заявка отправлена</p>
        <p className="mt-2 text-white/75">Инженер перезвонит в рабочее время.</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = (field: LeadField) => state.errors?.[field];
  const fieldProps = (field: LeadField) => ({
    id: `${id}-${field}`,
    name: field,
    "aria-invalid": err(field) ? true : undefined,
    "aria-describedby": err(field) ? `${id}-${field}-error` : undefined,
  });
  const errorText = (field: LeadField) =>
    err(field) ? (
      <p id={`${id}-${field}-error`} className={`mt-1 text-sm ${ERROR_CLASS}`}>
        {err(field)}
      </p>
    ) : null;

  return (
    <form action={action} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-name`} className="mb-1 block text-sm font-medium">
          Имя
        </label>
        <input {...fieldProps("name")} autoComplete="name" defaultValue={v.name} className={inputClass} />
        {errorText("name")}
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className="mb-1 block text-sm font-medium">
          Телефон
        </label>
        <input
          {...fieldProps("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+7 900 000-00-00"
          defaultValue={v.phone}
          className={inputClass}
        />
        {errorText("phone")}
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="mb-1 block text-sm font-medium">
          Почта <span className="font-normal text-ink/60">(необязательно)</span>
        </label>
        <input {...fieldProps("email")} type="email" autoComplete="email" defaultValue={v.email} className={inputClass} />
        {errorText("email")}
      </div>

      <div>
        <label htmlFor={`${id}-solution`} className="mb-1 block text-sm font-medium">
          Что нужно
        </label>
        <select
          id={`${id}-solution`}
          name="solution"
          defaultValue={v.solution ?? defaultSolution}
          className={inputClass}
        >
          <option value="">Пока не знаю, нужна консультация</option>
          {solutions.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={`${id}-comment`} className="mb-1 block text-sm font-medium">
          Задача <span className="font-normal text-ink/60">(необязательно)</span>
        </label>
        <textarea
          id={`${id}-comment`}
          name="comment"
          rows={3}
          placeholder="Например: склад 2 000 м², нужны камеры по периметру и контроль въезда"
          defaultValue={v.comment}
          className={inputClass}
        />
      </div>

      {/* Ловушка для ботов: скрыта от людей и программ чтения экрана */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Сайт компании
          <input name="company_site" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm">
          <input
            {...fieldProps("consent")}
            type="checkbox"
            defaultChecked={v.consent === "on"}
            className="mt-0.5 size-5 shrink-0 accent-ink"
          />
          <span>
            Согласен на обработку персональных данных по{" "}
            <a href={PRIVACY_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">
              политике конфиденциальности
            </a>
          </span>
        </label>
        {errorText("consent")}
      </div>

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-sm bg-ink px-6 py-3 font-semibold text-white hover:bg-ink-2 disabled:opacity-60"
        >
          {pending ? "Отправляем…" : "Отправить заявку"}
        </button>
        {state.status === "error" && state.message && (
          <p role="alert" className={ERROR_CLASS}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
