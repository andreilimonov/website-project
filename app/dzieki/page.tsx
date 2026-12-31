"use client";

import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import { useLocale } from "../locale";
export default function ThanksPage() { const { t } = useLocale(); return <main><SiteHeader title="DZIĘKUJEMY" /><section className="simple-page thanks-page"><h1 className="display">{t("Dziękujemy za zakupy!")}</h1><p>{t("Twoje zamówienie zostało przyjęte.")}</p><Link className="primary-button thanks-button" href="/">{t("Wróć na stronę główną")}</Link></section></main>; }
