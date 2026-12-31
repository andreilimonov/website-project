"use client";
import { useState } from "react";
export default function ReviewForm() {
  const [rating, setRating] = useState(5);
  const [sent, setSent] = useState(false);
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const reviews = JSON.parse(localStorage.getItem("ferragosto-reviews") || "[]") as Array<Record<string, unknown>>;
    reviews.push({ rating, text: String(data.get("review") || ""), createdAt: new Date().toISOString() });
    localStorage.setItem("ferragosto-reviews", JSON.stringify(reviews));
    setSent(true);
  }
  if (sent) return <p role="status">Dziękujemy za opinię.</p>;
  return <form className="form-grid" onSubmit={submit}><label>Ocena <select value={rating} onChange={(event) => setRating(Number(event.target.value))}><option value="5">5</option><option value="4">4</option><option value="3">3</option><option value="2">2</option><option value="1">1</option></select></label><textarea name="review" placeholder="Napisz opinię" /><button className="primary-button" type="submit">Wyślij opinię</button></form>;
}
