import { SiteHeader } from "../../components/site-header";
import { OrderDetailPanel } from "../../components/order-detail-panel";
export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <main><SiteHeader title="ZAMÓWIENIE" /><OrderDetailPanel id={id} /></main>; }
