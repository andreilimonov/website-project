import Link from "next/link";
import { UiIcon } from "../components/ui-icon";
export default function MenuPage() {
  return <main className="menu-page">
    <Link className="menu-home" href="/"><UiIcon name="home" /><span>Strona główna</span></Link>
    <nav className="menu-links">
      <a href="/#kawa">Kawa</a><a href="/#o-nas">O nas</a><a href="/#kontakt">Kontakt</a>
      <span className="menu-divider" />
      <Link href="/logowanie">Zaloguj się</Link><Link href="/rejestracja">Zarejestruj się</Link>
    </nav>
    <div className="menu-logo" aria-label="Ferragosto Caffè"><img className="brand-beans" src="/figma/menu-logo-2.svg" alt="" /><img className="brand-name" src="/figma/menu-logo-3.svg" alt="" /><img className="brand-caffe" src="/figma/menu-logo-1.svg" alt="" /></div>
  </main>;
}
