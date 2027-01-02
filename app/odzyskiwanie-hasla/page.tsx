"use client";

import { SiteHeader } from "../components/site-header";
import PasswordResetForm from "../components/password-reset-form";
import { useLocale } from "../locale";

export default function PasswordRecoveryPage() {
  const { t } = useLocale();
  return <main>
    <SiteHeader title="ODZYSKIWANIE HASŁA" />
    <section className="simple-page password-reset-page">
      <h1 className="display">{t("Odzyskiwanie hasła")}</h1>
      <PasswordResetForm />
    </section>
  </main>;
}
