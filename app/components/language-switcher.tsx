"use client";

import { useLocale } from "../locale";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  return <label className="language-switcher" aria-label={t("Wybierz język")}>
    <span aria-hidden="true">🌐</span>
    <select aria-label={t("Wybierz język")} value={locale} onChange={(event) => setLocale(event.target.value as "pl" | "en")}>
      <option value="pl">PL</option>
      <option value="en">EN</option>
    </select>
  </label>;
}
