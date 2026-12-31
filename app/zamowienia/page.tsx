"use client";

import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { useLocale } from "../locale";
export default function OrdersPage() { const { t } = useLocale(); return <main><SiteHeader title="MOJE ZAMÓWIENIA" /><section className="simple-page"><h1 className="display">{t("Moje zamówienia")}</h1><article className="order-card"><strong>{t("Zamówienie #1")}</strong><p>{t("Guatemala Antigua · Ethiopia Djimmah · Brazil Santos")}</p><p>{t("Status: zrealizowane")}</p><Link href="/zamowienia/1">{t("Szczegóły zamówienia")}</Link></article></section></main>; }
