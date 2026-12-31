"use client";

import { useLocale } from "../locale";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  return <div className="language-switcher" role="group" aria-label={t("Wybierz język")}>
    <button type="button" className={locale === "pl" ? "is-active" : ""} aria-label={t("Polski")} aria-pressed={locale === "pl"} onClick={() => setLocale("pl")}>PL</button>
    <button type="button" className={locale === "en" ? "is-active" : ""} aria-label={t("Angielski")} aria-pressed={locale === "en"} onClick={() => setLocale("en")}>EN</button>
  </div>;
}
