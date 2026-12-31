import Link from "next/link";
import { UiIcon } from "./ui-icon";

function Brand({ compact = false }: { compact?: boolean }) {
  return <Link className={"brand-mark" + (compact ? " brand-compact" : "")} href="/" aria-label="Ferragosto Caffè, strona główna">
    <img className="brand-beans" src="/figma/logo-part-2.svg" alt="" />
    <img className="brand-name" src="/figma/logo-part-3.svg" alt="" />
    <img className="brand-caffe" src="/figma/logo-part-1.svg" alt="" />
  </Link>;
}

export function SiteHeader({ title = "" }: { title?: string }) {
  return <header className={"compact-header" + (title ? " compact-title-header" : " compact-brand-header")}>
    <Link className="compact-home" href="/"><UiIcon name="home" /><span>Strona główna</span></Link>
    {title ? <h1 className="compact-title display">{title}</h1> : <Brand compact />}
    {title ? <Brand compact /> : <div className="compact-actions">
      <Link href="/koszyk"><UiIcon name="basket" /><span>Koszyk</span></Link>
      <Link href="/konto"><UiIcon name="account" /><span>Moje konto</span></Link>
    </div>}
  </header>;
}

export function ProductHeader() { return <header className="compact-header product-header"><Link className="product-back" href="/" aria-label="Wróć na stronę główną"><span aria-hidden="true">←</span></Link><Brand compact /></header>; }
