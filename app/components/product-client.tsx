"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { priceForSize, type Coffee } from "../lib-products";
import { UiIcon } from "./ui-icon";
import { readCart, saveCart } from "../cart-storage";
import { readReviews, type CoffeeReview } from "../review-storage";

export default function ProductClient({ coffee }: { coffee: Coffee }) {
  const [size, setSize] = useState("250 g");
  const [grind, setGrind] = useState("Kawa ziarnista");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [grindHelpOpen, setGrindHelpOpen] = useState(false);
  const [reviews, setReviews] = useState<CoffeeReview[]>([]);
  const displayedPrice = priceForSize(coffee, size);
  const grindHelp = grind === "Kawa ziarnista"
    ? "Całe ziarna. Zmiel je tuż przed parzeniem, aby kawa zachowała świeżość i aromat."
    : grind === "Mielona pod espresso"
      ? "Drobny przemiał do ekspresu ciśnieniowego i kawiarki."
      : "Średni przemiał do metod przelewowych, takich jak drip i Chemex.";

  useEffect(() => { setReviews(readReviews(coffee.slug)); }, [coffee.slug]);

  function addToCart() {
    const existing = readCart();
    const item = existing.find((row) => row.slug === coffee.slug && row.size === size && row.grind === grind);
    if (item) item.quantity += quantity;
    else existing.push({ slug: coffee.slug, size, grind, quantity });
    saveCart(existing);
    setMessage("Dodano do koszyka");
    window.setTimeout(() => setMessage(""), 2200);
  }

  return <>
    <section className="product-detail">
      <img className="product-cover" src={coffee.image} alt={coffee.name} />
      <div className="product-summary">
        <h1>{coffee.name}</h1>
        <div className="product-icons" aria-hidden="true"><UiIcon name="espresso" /><UiIcon name="pour-over" /><UiIcon name="coffee-maker" /></div>
        <p><strong>Aromaty:</strong> {coffee.notes}</p>
        <p><strong>Kawa:</strong> 100% Arabika</p>
        <p>{coffee.description}</p>
        <div className="product-order">
          <label>Rozmiar<select value={size} onChange={(e) => setSize(e.target.value)}><option>250 g</option><option>500 g</option><option>1000 g</option></select></label>
          <label className="grind-field"><span className="grind-label">Mielenie<button type="button" className="grind-help-button" aria-label="Informacje o wyborze mielenia" aria-expanded={grindHelpOpen} aria-controls="grind-help" onClick={() => setGrindHelpOpen((open) => !open)}>?</button></span><select value={grind} onChange={(e) => setGrind(e.target.value)}><option>Kawa ziarnista</option><option>Mielona pod espresso</option><option>Mielona pod przelew</option></select>{grindHelpOpen && <span className="grind-help-text" id="grind-help" role="status">{grindHelp}</span>}</label>
          <strong className="product-price">{displayedPrice} ZŁ</strong>
        </div>
        <div className="buy-row">
          <div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Zmniejsz ilość">−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Zwiększ ilość">+</button></div>
          <button className="primary-button" onClick={addToCart}>Dodaj do koszyka</button>
          {message && <span className="cart-added" role="status">{message} · <Link href="/koszyk">Przejdź do koszyka</Link></span>}
        </div>
      </div>
    </section>
    <section className="detail-copy">
      <p><strong>Opis:</strong></p><p>{coffee.longDescription}</p>
      <p><strong>Skład:</strong><br />100% Arabica — {coffee.region}</p>
      <p><strong>Rekomendowane metody parzenia:</strong><br />espresso · kawiarka · drip · chemex · french press</p>
    </section>
    <section className="reviews-heading"><strong>Opinie ({reviews.length}):</strong><span>Średnia ocena: <b>{reviews.length ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : "—"}</b>{reviews.length > 0 && <span className="stars">{"★".repeat(Math.round(reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length))}</span>}</span></section>
    <div className="review-list">{reviews.length ? reviews.map((review) => <article className="review-card" key={review.id}><UiIcon name="account" /><div><div className="review-card-heading"><strong>{review.author}</strong><time dateTime={review.createdAt}>{new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(review.createdAt))}</time></div><div className="stars" aria-label={`Ocena: ${review.rating} na 5`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</div><p>{review.text}</p></div></article>) : <p className="no-reviews">Brak opinii o tej kawie. Dodaj pierwszą!</p>}</div>
    <div className="review-actions"><Link className="outline-button" href={`/opinia?coffee=${coffee.slug}`}>Dodaj opinię</Link></div>
    <nav className="product-next"><Link href="/">‹</Link><Link href="/kawa/ethiopia-djimmah">›</Link></nav>
  </>;
}
