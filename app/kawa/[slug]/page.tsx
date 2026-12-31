import { notFound } from "next/navigation";
import { coffees } from "../../lib-products";
import ProductClient from "../../components/product-client";
import { ProductHeader } from "../../components/site-header";

export function generateStaticParams() {
  return coffees.map((coffee) => ({ slug: coffee.slug }));
}

export default async function CoffeePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const coffee = coffees.find((entry) => entry.slug === slug);
  if (!coffee) notFound();
  return <main><ProductHeader /><ProductClient coffee={coffee} /></main>;
}
