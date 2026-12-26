import { BookingForm } from "../panel/booking-form.ts";
import { define } from "../shared/define.ts";
import { createTranslator } from "../shared/i18n.ts";
import { FamilyBudgetCardEditor } from "./card-editor.ts";
import { FamilyBudgetCard } from "./family-budget-card.ts";

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string; preview: boolean }[];
  }
}

// A name and class of its own: panel and card are separate files and may both be loaded
define("fb-card-booking-form", class extends BookingForm {});
define("family-budget-card", FamilyBudgetCard);
define("family-budget-card-editor", FamilyBudgetCardEditor);

window.customCards ??= [];
if (!window.customCards.some((c) => c.type === "family-budget-card")) {
  const t = createTranslator(document.documentElement.lang || navigator.language);
  window.customCards.push({ type: "family-budget-card", name: t("card.name"), description: t("card.description"), preview: false });
}
