"use client";

import Link from "next/link";
import { UiIcon } from "./ui-icon";
import { LanguageSwitcher } from "./language-switcher";
import { useLocale } from "../locale";

function Brand({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();
  return <Link className={"brand-mark" + (compact ? " brand-compact" : "")} href="/" aria-label={`Ferragosto Caffè, ${t("Strona główna")}`}>
    <img className="brand-beans" src="/figma/logo-part-2.svg" alt="" />
    <img className="brand-name" src="/figma/logo-part-3.svg" alt="" />
    <img className="brand-caffe" src="/figma/logo-part-1.svg" alt="" />
  </Link>;
}

export function SiteHeader({ title = "" }: { title?: string }) {
  const { t } = useLocale();
  return <header className={"compact-header" + (title ? " compact-title-header" : " compact-brand-header")}>
    <Link className="compact-home" href="/"><UiIcon name="home" /><span>{t("Strona główna")}</span></Link>
    {title ? <h1 className="compact-title display">{t(title)}</h1> : <Brand compact />}
    {title ? <div className="compact-title-side"><Brand compact /><LanguageSwitcher /></div> : <div className="compact-actions">
      <Link href="/koszyk"><UiIcon name="basket" /><span>{t("Koszyk")}</span></Link>
      <LanguageSwitcher />
      <Link href="/konto"><UiIcon name="account" /><span>{t("Moje konto")}</span></Link>
    </div>}
  </header>;
}

export function ProductHeader() { const { t } = useLocale(); return <header className="compact-header product-header"><Link className="product-back" href="/" aria-label={t("Wróć na stronę główną")}><span aria-hidden="true">←</span></Link><Brand compact /><LanguageSwitcher /></header>; }
