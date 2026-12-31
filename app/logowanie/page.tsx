import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import AuthForm from "../components/auth-form";
export default function LoginPage() { return <main><SiteHeader title="LOGOWANIE" /><section className="simple-page"><h1 className="display">Zaloguj się</h1><AuthForm mode="login" /><p><Link href="/rejestracja">Nie masz konta? Zarejestruj się</Link></p></section></main>; }
