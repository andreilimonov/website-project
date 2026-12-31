import Link from "next/link";
import { SiteHeader } from "../components/site-header";
import AuthForm from "../components/auth-form";
export default function RegisterPage() { return <main><SiteHeader title="REJESTRACJA" /><section className="simple-page"><h1 className="display">Zarejestruj się</h1><AuthForm mode="register" /><p><Link href="/logowanie">Masz już konto? Zaloguj się</Link></p></section></main>; }
