"use client";

import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { attachVisit, track } from "./analytics";
import { useLeadTopic } from "./lead-topic";
import { submitLead, type LeadField, type LeadState } from "@/app/actions/lead";
import { leadOptions, startOptions } from "@/lib/lead-shared";

const initialState: LeadState = { status: "idle" };

const ERROR_CLASS = "font-medium text-error-on-band";

const PRIVACY_URL = "/privacy/";

const inputClass =
  "w-full rounded-xl border border-white/25 bg-white/[0.06] px-3.5 py-3 text-base text-band-foreground placeholder:text-band-muted focus-visible:border-luminous focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-luminous aria-invalid:border-error-on-band [&>option]:bg-band";

function taskHint(solution: string) {
  switch (solution) {
    case "videonablyudenie": return "Где нужны камеры? Сколько дней хранить записи?";
    case "skud": return "Сколько входов и сотрудников на объекте?";
    case "okhranno-pozharnaya-signalizatsiya": return "Какое здание нужно оборудовать? Укажите площадь и этажность.";
    case "obsluzhivanie-infrastruktury": return "Что нужно контролировать и в каких помещениях?";
    case "korporativnye-seti": return "Сколько помещений и рабочих мест нужно подключить?";
    case "telefoniya": return "Сколько номеров нужно? Какая CRM у вас сейчас?";
    case "1s-predpriyatie":
    case "sovmestnaya-rabota":
    case "development-bitrix24": return "Какие программы используете? Что хотите автоматизировать?";
    case "development-web": return "Нужен новый сайт или доработка? Что должен уметь сайт?";
    case "development-mobile": return "Для кого приложение? Нужны iOS, Android или обе платформы?";
    case "development-services": return "Какие системы нужно связать и какие данные передавать?";
    case "web-razrabotka": return "Что нужно разработать и для кого?";
    default: return "Что нужно сделать и где?";
  }
}

export function LeadForm({ defaultSolution = "" }: { defaultSolution?: string }) {
  const [state, action, pending] = useActionState(submitLead, initialState);
  const id = useId();
  const pathname = usePathname();
  const [solution, setSolution] = useLeadTopic(defaultSolution);
  const [start, setStart] = useState("");
  const [changed, setChanged] = useState<Partial<Record<LeadField, boolean>>>({});
  const form = useRef<HTMLFormElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const receipt = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.created) track("lead");
    if (state.status === "success") receipt.current?.focus();
    if (state.status !== "error") return;
    track(state.errors ? "invalid" : "failure");
    if (state.errors?.email && details.current) details.current.open = true;
    form.current?.querySelector<HTMLElement>('[aria-invalid="true"], [role="alert"]')?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={receipt} tabIndex={-1} role="status" className="rounded-2xl border border-white/15 bg-white/[0.06] p-8">
        <svg className="success-check mb-4 size-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
          <circle cx="20" cy="20" r="18" opacity=".35" />
          <path d="M11 20l6 6 12-13" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </svg>
        <p className="font-heading text-2xl font-semibold">Заявка отправлена</p>
        <p className="mt-2 text-band-muted">Перезвоним в рабочее время по указанному номеру.</p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = (field: LeadField) => !changed[field] && state.errors?.[field];
  const fieldProps = (field: LeadField) => ({
    id: `${id}-${field}`,
    name: field,
    onChange: () => {
      if (err(field)) setChanged((previous) => ({ ...previous, [field]: true }));
    },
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
    <form
      ref={form}
      action={action}
      noValidate
      className="grid gap-3 sm:grid-cols-2 sm:gap-4"
      onSubmit={(event) => {
        // React сбрасывает нативный select даже после ответа с ошибкой.
        event.preventDefault();
        if (pending) return;
        setChanged({});
        const data = new FormData(event.currentTarget);
        track("submit");
        attachVisit(data);
        startTransition(() => action(data));
      }}
    >
      <input type="hidden" name="source" value={pathname} />
      <div className="min-w-0">
        <label htmlFor={`${id}-solution`} className="mb-1 block text-sm font-medium">Услуга</label>
        <select id={`${id}-solution`} name="solution" value={solution}
          onChange={(event) => setSolution(event.target.value)} className={inputClass}>
          <option value="">Нужна консультация</option>
          {leadOptions.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className="mb-1 block text-sm font-medium">Телефон для связи</label>
        <input {...fieldProps("phone")} required type="tel" inputMode="tel" autoComplete="tel"
          placeholder="+7 900 000-00-00" maxLength={30} defaultValue={v.phone} className={inputClass} />
        {errorText("phone")}
      </div>
      <fieldset className="min-w-0 sm:col-span-2">
        <legend className="mb-2 text-sm font-medium">
          Когда хотите начать? <span className="font-normal text-band-muted">(необязательно)</span>
        </legend>
        <input type="hidden" name="start" value={start} />
        <div className="flex flex-wrap gap-2">
          {startOptions.map((option) => (
            <button type="button" key={option} aria-pressed={option === start}
              onClick={() => setStart(option === start ? "" : option)}
              className="rounded-full border border-white/25 px-2.5 py-2.5 text-sm sm:px-4 font-medium hover:border-white aria-pressed:bg-band-foreground aria-pressed:text-band">
              {option}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-comment`} className="mb-1 block text-sm font-medium">
          Задача <span className="font-normal text-band-muted">(необязательно)</span>
        </label>
        <textarea id={`${id}-comment`} name="comment" rows={2} maxLength={2000}
          placeholder={taskHint(solution)} defaultValue={v.comment} className={`block ${inputClass}`} />
      </div>
      <details ref={details} className="sm:col-span-2">
        <summary className="w-fit cursor-pointer py-1 text-sm font-medium underline-offset-4 hover:underline">
          Указать имя и почту
        </summary>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-name`} className="mb-1 block text-sm font-medium">Имя</label>
            <input id={`${id}-name`} name="name" autoComplete="name" maxLength={100} defaultValue={v.name} className={inputClass} />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className="mb-1 block text-sm font-medium">Почта</label>
            <input {...fieldProps("email")} type="email" autoComplete="email" maxLength={100} defaultValue={v.email} className={inputClass} />
            {errorText("email")}
          </div>
        </div>
      </details>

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
            required
            defaultChecked={v.consent === "on"}
            className="mt-0.5 size-5 shrink-0 accent-[var(--cta)]"
          />
          <span className="text-band-muted">
            Согласен на обработку персональных данных по{" "}
            <a href={PRIVACY_URL} target="_blank" rel="noreferrer" className="underline decoration-band-muted underline-offset-2 hover:decoration-band-foreground">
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
          className="w-full rounded-full bg-cta px-7 sm:w-auto py-3.5 font-semibold text-cta-foreground hover:bg-cta-hover disabled:opacity-60"
        >
          {pending ? "Отправляем…" : "Заказать звонок"}
        </button>
        {state.status === "error" && !state.errors && state.message && (
          <p role="alert" tabIndex={-1} className={ERROR_CLASS}>
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
