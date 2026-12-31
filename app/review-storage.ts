export type CoffeeReview = {
  id: string;
  coffeeSlug: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
};

const REVIEW_STORAGE_KEY = "ferragosto-reviews";

export function readReviews(coffeeSlug?: string): CoffeeReview[] {
  if (typeof window === "undefined") return [];
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(REVIEW_STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((review): review is CoffeeReview =>
      typeof review?.id === "string" && typeof review?.coffeeSlug === "string" &&
      typeof review?.author === "string" && typeof review?.text === "string" &&
      Number.isInteger(review?.rating) && review.rating >= 1 && review.rating <= 5 &&
      typeof review?.createdAt === "string" && (!coffeeSlug || review.coffeeSlug === coffeeSlug)
    );
  } catch {
    return [];
  }
}

export function saveReview(review: CoffeeReview) {
  const reviews = readReviews();
  reviews.push(review);
  window.localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(reviews));
}
