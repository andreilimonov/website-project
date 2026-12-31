"use client";

import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import AuthForm from "../components/auth-form";
import { useLocale } from "../locale";
export default function LoginPage() { const { t } = useLocale(); return <main><SiteHeader title="LOGOWANIE" /><section className="simple-page"><h1 className="display">{t("Zaloguj się")}</h1><AuthForm mode="login" /><p><Link href="/rejestracja">{t("Nie masz konta? Zarejestruj się")}</Link></p></section></main>; }
