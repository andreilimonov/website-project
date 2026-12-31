"use client";
import { useState } from "react";
import Link from "next/link";
import { coffees } from "../lib-products";
import { saveReview, type CoffeeReview } from "../review-storage";

export default function ReviewForm({ initialCoffeeSlug = "" }: { initialCoffeeSlug?: string }) {
  const [rating, setRating] = useState(5);
  const [sentReview, setSentReview] = useState<CoffeeReview | null>(null);
  const [coffeeSlug, setCoffeeSlug] = useState(coffees.some((coffee) => coffee.slug === initialCoffeeSlug) ? initialCoffeeSlug : "");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const review: CoffeeReview = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      coffeeSlug,
      author: String(data.get("author") || "").trim(),
      rating,
      text: String(data.get("review") || "").trim(),
      createdAt: new Date().toISOString(),
    };
    saveReview(review);
    setSentReview(review);
  }
  if (sentReview) return <section className="review-success" role="status"><h2>Dziękujemy za opinię!</h2><p>Twoja opinia o kawie {coffees.find((coffee) => coffee.slug === sentReview.coffeeSlug)?.name} została dodana.</p><Link className="primary-button" href={`/kawa/${sentReview.coffeeSlug}`}>Zobacz opinię</Link></section>;
  return <form className="form-grid review-form" onSubmit={submit}>
    <label htmlFor="review-coffee">Kawa<select id="review-coffee" name="coffeeSlug" required value={coffeeSlug} onChange={(event) => setCoffeeSlug(event.target.value)}><option value="" disabled>Wybierz kawę</option>{coffees.map((coffee) => <option key={coffee.slug} value={coffee.slug}>{coffee.name}</option>)}</select></label>
    <label htmlFor="review-author">Imię<input id="review-author" name="author" required maxLength={60} placeholder="Twoje imię" /></label>
    <label htmlFor="review-rating">Ocena<select id="review-rating" value={rating} onChange={(event) => setRating(Number(event.target.value))}><option value="5">5 — świetna</option><option value="4">4 — dobra</option><option value="3">3 — przeciętna</option><option value="2">2 — słaba</option><option value="1">1 — bardzo słaba</option></select></label>
    <label htmlFor="review-text">Twoja opinia<textarea id="review-text" name="review" required maxLength={1200} placeholder="Napisz opinię" /></label>
    <button className="primary-button" type="submit">Wyślij opinię</button>
  </form>;
}
