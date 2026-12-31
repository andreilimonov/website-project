import Link from "next/link";
import { SiteHeader } from "../components/site-header";
export default function OrdersPage() { return <main><SiteHeader title="MOJE ZAMÓWIENIA" /><section className="simple-page"><h1 className="display">Moje zamówienia</h1><article className="order-card"><strong>Zamówienie #1</strong><p>Guatemala Antigua · Ethiopia Djimmah · Brazil Santos</p><p>Status: zrealizowane</p><Link href="/zamowienia/1">Szczegóły zamówienia</Link></article></section></main>; }
