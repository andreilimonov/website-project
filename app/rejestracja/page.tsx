"use client";

import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import AuthForm from "../components/auth-form";
import { useLocale } from "../locale";
export default function RegisterPage() { const { t } = useLocale(); return <main><SiteHeader title="REJESTRACJA" /><section className="simple-page"><h1 className="display">{t("Zarejestruj się")}</h1><AuthForm mode="register" /><p><Link href="/logowanie">{t("Masz już konto? Zaloguj się")}</Link></p></section></main>; }
