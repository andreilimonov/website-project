import { ReviewPageContent } from "../components/review-page-content";
export default async function ReviewPage({ searchParams }: { searchParams: Promise<{ coffee?: string }> }) {
  const { coffee } = await searchParams;
  return <ReviewPageContent coffee={coffee} />;
}
