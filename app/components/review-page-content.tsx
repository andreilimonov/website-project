"use client";

import { SiteHeader } from "./site-header";
import ReviewForm from "./review-form";
import { useLocale } from "../locale";

export function ReviewPageContent({ coffee }: { coffee?: string }) {
  const { t } = useLocale();
  return <main><SiteHeader title="OPINIA" /><section className="simple-page"><h1 className="display">{t("Moja opinia")}</h1><ReviewForm initialCoffeeSlug={coffee} /></section></main>;
}
