"use client";

import Link from "next/link";
import { useLocale } from "../locale";

export function OrderDetailPanel({ id }: { id: string }) {
  const { t } = useLocale();
  return <section className="simple-page">
    <h1 className="display">{t("Zamówienie #")}{id}</h1>
    <p>{t("Guatemala Antigua · 250 g")}</p>
    <p>{t("Ethiopia Djimmah · 250 g")}</p>
    <p>{t("Brazil Santos · 250 g")}</p>
    <Link className="primary-button" href="/opinia">{t("Dodaj opinię")}</Link>
  </section>;
}
