"use client";

import Link from "next/link";
import { UiIcon } from "../components/ui-icon";
import { LanguageSwitcher } from "../components/language-switcher";
import { useLocale } from "../locale";
export default function MenuPage() {
  const { t } = useLocale();
  return <main className="menu-page">
    <Link className="menu-home" href="/"><UiIcon name="home" /><span>{t("Strona główna")}</span></Link>
    <LanguageSwitcher />
    <nav className="menu-links">
      <a href="/#kawa">{t("Kawa")}</a><a href="/#o-nas">{t("O nas")}</a><a href="/#kontakt">{t("Kontakt")}</a>
      <span className="menu-divider" />
      <Link href="/logowanie">{t("Zaloguj się")}</Link><Link href="/rejestracja">{t("Zarejestruj się")}</Link>
    </nav>
    <div className="menu-logo" aria-label="Ferragosto Caffè"><img className="brand-beans" src="/figma/menu-logo-2.svg" alt="" /><img className="brand-name" src="/figma/menu-logo-3.svg" alt="" /><img className="brand-caffe" src="/figma/menu-logo-1.svg" alt="" /></div>
  </main>;
}
