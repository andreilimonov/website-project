"use client";

import Link from "next/link";
import { useLocale } from "../locale";

export function OrderDetailPanel({ id }: { id: string }) {
  const { t } = useLocale();
  return <section className="simple-page order-detail-page">
    <h1 className="display">{t("Zamówienie #")}{id}</h1>
    <div className="order-detail-items">
      <p className="order-detail-item">{t("Guatemala Antigua · 250 g")}</p>
      <p className="order-detail-item">{t("Ethiopia Djimmah · 250 g")}</p>
      <p className="order-detail-item">{t("Brazil Santos · 250 g")}</p>
    </div>
    <Link className="primary-button order-review-button" href="/opinia">{t("Dodaj opinię")}</Link>
  </section>;
}
