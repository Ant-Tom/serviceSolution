// Отправка заявки в статической версии сайта (виртуальный хостинг Timeweb).
// Подставляется вместо src/app/actions/lead.ts через resolveAlias в next.config.ts.
// Проверка полей та же, что на сервере; саму заявку в Битрикс24 отправляет hosting/lead.php (на хостинге — /lead.php).
import { failMessage, readLead, SUCCESS_MESSAGE, type LeadState } from "@/lib/lead-shared";

export type { LeadField, LeadState } from "@/lib/lead-shared";

export async function submitLead(_prev: LeadState, form: FormData): Promise<LeadState> {
  const { values, errors, isBot } = readLead(form);
  if (isBot) return { status: "success", message: SUCCESS_MESSAGE };

  if (errors && Object.keys(errors).length > 0) {
    return { status: "error", message: "Проверьте поля формы", errors, values };
  }

  try {
    const res = await fetch("/lead.php", { method: "POST", body: form, signal: AbortSignal.timeout(15_000) });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; created?: boolean; error?: string } | null;
    if (res.status === 422 && data?.error === "email") {
      return { status: "error", errors: { email: "Проверьте адрес почты или оставьте поле пустым" }, values };
    }
    if (!res.ok || !data?.ok) throw new Error(`lead.php ответил ${res.status}`);
    if (data.created) return { status: "success", message: SUCCESS_MESSAGE, created: true };
  } catch (err) {
    console.error("Не удалось отправить заявку", err);
    return { status: "error", message: failMessage(), values };
  }

  return { status: "success", message: SUCCESS_MESSAGE };
}
