import Link from "next/link";
import { SiteHeader } from "../components/site-header";
export default function ThanksPage() { return <main><SiteHeader title="DZIĘKUJEMY" /><section className="simple-page"><h1 className="display">Dziękujemy za zakupy!</h1><p>Twoje zamówienie zostało przyjęte.</p><Link className="primary-button" href="/">Wróć na stronę główną</Link></section></main>; }
