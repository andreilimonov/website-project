"use client";

import { useState } from "react";
import Link from "next/link";
import { priceForSize, type Coffee } from "../lib-products";
import { UiIcon } from "./ui-icon";

export default function ProductClient({ coffee }: { coffee: Coffee }) {
  const [size, setSize] = useState("250 g");
  const [grind, setGrind] = useState("Kawa ziarnista");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const displayedPrice = priceForSize(coffee, size);

  function addToCart() {
    const existing = JSON.parse(localStorage.getItem("ferragosto-cart") || "[]") as Array<{slug:string;size:string;grind:string;quantity:number}>;
    const item = existing.find((row) => row.slug === coffee.slug && row.size === size && row.grind === grind);
    if (item) item.quantity += quantity;
    else existing.push({ slug: coffee.slug, size, grind, quantity });
    localStorage.setItem("ferragosto-cart", JSON.stringify(existing));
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
          <label>Mielenie<select value={grind} onChange={(e) => setGrind(e.target.value)}><option>Kawa ziarnista</option><option>Mielona pod espresso</option><option>Mielona pod przelew</option></select></label>
          <strong className="product-price">{displayedPrice} ZŁ</strong>
        </div>
        <div className="buy-row">
          <div className="quantity-control"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Zmniejsz ilość">−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Zwiększ ilość">+</button></div>
          <button className="primary-button" onClick={addToCart}>Dodaj do koszyka</button>
          {message && <span role="status">{message}</span>}
        </div>
      </div>
    </section>
    <section className="detail-copy">
      <p><strong>Opis:</strong></p><p>{coffee.longDescription}</p>
      <p><strong>Skład:</strong><br />100% Arabica — {coffee.region}</p>
      <p><strong>Rekomendowane metody parzenia:</strong><br />espresso · kawiarka · drip · chemex · french press</p>
    </section>
    <section className="reviews-heading"><strong>Opinie:</strong><span>Średnia ocena: <b>5</b> <span className="stars">★★★★★</span></span></section>
    <section className="review-card"><UiIcon name="account" /><div><strong>IMIĘ UŻYTKOWNIKA</strong><p>Super kawa! Bardzo wyrazisty smak!</p><Link className="outline-button" href="/opinia">Zobacz wszystkie &gt;</Link></div></section>
    <nav className="product-next"><Link href="/">‹</Link><Link href="/kawa/ethiopia-djimmah">›</Link></nav>
  </>;
}
