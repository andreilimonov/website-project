"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { priceForSize, type Coffee } from "../lib-products";
import { UiIcon } from "./ui-icon";
import { readCart, saveCart } from "../cart-storage";
import { readReviews, type CoffeeReview } from "../review-storage";
import { useLocale } from "../locale";

export default function ProductClient({ coffee }: { coffee: Coffee }) {
  const { locale, t } = useLocale();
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
    setMessage(t("Dodano do koszyka"));
    window.setTimeout(() => setMessage(""), 2200);
  }

  return <>
    <section className="product-detail">
      <img className="product-cover" src={coffee.image} alt={coffee.name} />
      <div className="product-summary">
        <h1>{coffee.name}</h1>
        <div className="product-icons" aria-hidden="true"><UiIcon name="espresso" /><UiIcon name="pour-over" /><UiIcon name="coffee-maker" /></div>
        <p><strong>{t("Aromaty:")}</strong> {t(coffee.notes)}</p>
        <p><strong>{t("Kawa:")}</strong> 100% Arabica</p>
        <p>{t(coffee.description)}</p>
        <div className="product-order">
          <label>{t("Rozmiar")}<select value={size} onChange={(e) => setSize(e.target.value)}><option>250 g</option><option>500 g</option><option>1000 g</option></select></label>
          <label className="grind-field"><span className="grind-label">{t("Mielenie")}<button type="button" className="grind-help-button" aria-label={t("Informacje o wyborze mielenia")} aria-expanded={grindHelpOpen} aria-controls="grind-help" onClick={() => setGrindHelpOpen((open) => !open)}>?</button></span><select value={grind} onChange={(e) => setGrind(e.target.value)}><option value="Kawa ziarnista">{t("Kawa ziarnista")}</option><option value="Mielona pod espresso">{t("Mielona pod espresso")}</option><option value="Mielona pod przelew">{t("Mielona pod przelew")}</option></select>{grindHelpOpen && <span className="grind-help-text" id="grind-help" role="status">{t(grindHelp)}</span>}</label>
          <strong className="product-price">{displayedPrice} {t("ZŁ")}</strong>
        </div>
        <div className="buy-row">
          <div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label={t("Zmniejsz ilość")}>−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label={t("Zwiększ ilość")}>+</button></div>
          <button className="primary-button" onClick={addToCart}>{t("Dodaj do koszyka")}</button>
          {message && <span className="cart-added" role="status">{message} · <Link href="/koszyk">{t("Przejdź do koszyka")}</Link></span>}
        </div>
      </div>
    </section>
    <section className="detail-copy">
      <p><strong>{t("Opis:")}</strong></p><p>{t(coffee.longDescription)}</p>
      <p><strong>{t("Skład:")}</strong><br />100% Arabica — {t(coffee.region)}</p>
      <p><strong>{t("Rekomendowane metody parzenia:")}</strong><br />espresso · moka pot · drip · Chemex · French press</p>
    </section>
    <section className="reviews-heading"><strong>{t("Opinie (")}{reviews.length}{t("):")}</strong><span>{t("Średnia ocena:")} <b>{reviews.length ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : "—"}</b>{reviews.length > 0 && <span className="stars">{"★".repeat(Math.round(reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length))}</span>}</span></section>
    <div className="review-list">{reviews.length ? reviews.map((review) => <article className="review-card" key={review.id}><UiIcon name="account" /><div><div className="review-card-heading"><strong>{review.author}</strong><time dateTime={review.createdAt}>{new Intl.DateTimeFormat(locale === "en" ? "en-US" : "pl-PL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(review.createdAt))}</time></div><div className="stars" aria-label={`${t("Ocena: ")}${review.rating}${t(" na 5")}`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</div><p>{review.text}</p></div></article>) : <p className="no-reviews">{t("Brak opinii o tej kawie. Dodaj pierwszą!")}</p>}</div>
    <div className="review-actions"><Link className="outline-button" href={`/opinia?coffee=${coffee.slug}`}>{t("Dodaj opinię")}</Link></div>
    <nav className="product-next"><Link href="/">‹</Link><Link href="/kawa/ethiopia-djimmah">›</Link></nav>
  </>;
}
