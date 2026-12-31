import Link from "next/link";
import { SiteHeader } from "../../components/site-header";
export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <main><SiteHeader title="ZAMÓWIENIE" /><section className="simple-page"><h1 className="display">Zamówienie #{id}</h1><p>Guatemala Antigua · 250 g</p><p>Ethiopia Djimmah · 250 g</p><p>Brazil Santos · 250 g</p><Link className="primary-button" href="/opinia">Dodaj opinię</Link></section></main>; }
