import { SiteHeader } from "../components/site-header";
import ReviewForm from "../components/review-form";
export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ coffee?: string }> }) {
  const { coffee } = await searchParams;
  return <main><SiteHeader title="OPINIA" /><section className="simple-page"><h1 className="display">Moja opinia</h1><ReviewForm initialCoffeeSlug={coffee} /></section></main>;
}
