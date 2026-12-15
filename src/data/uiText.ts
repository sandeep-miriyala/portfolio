import type { UiText } from "@yuktishaalaa/yuktai/experience";

// This site's own words. Common words (Home, Install app, Ask this page, Back to top…)
// come from the YuktAI library. Use them with: const { t } = useUiText(APP_TEXT); t("work")
export const APP_TEXT: UiText = {
  en: { specialisms: "Specialisms", work: "Work", writing: "Writing", skills: "Skills", faq: "FAQ", book: "Book a call", contact: "Contact" },
};
