"use client";

import { SiteHeader } from "../../components/site-header";
import ProfileForm from "../../components/profile-form";
import { useLocale } from "../../locale";
export default function EditAccountPage() { const { t } = useLocale(); return <main><SiteHeader title="EDYCJA KONTA" /><section className="simple-page"><h1 className="display">{t("Edytuj konto")}</h1><ProfileForm /></section></main>; }
