"use client";

import { useEffect, useMemo, useState } from "react";
import { coffees, priceForSize } from "../lib-products";

type Item = { slug: string; size: string; grind: string; quantity: number };
const demo: Item[] = [
  { slug: "guatemala-antigua", size: "250 g", grind: "Mielona pod espresso", quantity: 1 },
  { slug: "ethiopia-djimmah", size: "250 g", grind: "Mielona pod przelew", quantity: 1 },
  { slug: "brazil-santos", size: "250 g", grind: "Kawa ziarnista", quantity: 1 },
];

export default function CartClient() {
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("ferragosto-cart");
    setItems(saved ? JSON.parse(saved) as Item[] : demo);
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("ferragosto-cart", JSON.stringify(items)); }, [items, ready]);
  const total = useMemo(() => items.reduce((sum, item) => {
    const coffee = coffees.find((entry) => entry.slug === item.slug);
    return sum + (coffee ? priceForSize(coffee, item.size) : 0) * item.quantity;
  }, 0), [items]);
  function update(index: number, diff: number) {
    setItems((current) => current.map((item, i) => i === index ? { ...item, quantity: Math.max(0, item.quantity + diff) } : item).filter((item) => item.quantity > 0));
  }
  if (!ready) return null;
  return <>
    {items.map((item, index) => {
      const coffee = coffees.find((entry) => entry.slug === item.slug) ?? coffees[0];
      const itemPrice = priceForSize(coffee, item.size);
      return <article className="cart-row" key={item.slug + item.size + item.grind}>
        <img className="cart-check" src="/figma/check.svg" alt="Wybrano" />
        <img className="cart-image" src={coffee.image} alt={coffee.name} />
        <div className="cart-product-title">{coffee.name}</div>
        <div className="cart-metadata"><div><span className="cart-label">Rozmiar:</span><strong>{item.size}</strong></div><div><span className="cart-label">Mielenie:</span><strong>{item.grind}</strong></div></div>
        <div className="cart-metadata"><span className="cart-label">Liczba:</span><div className="quantity-control"><button onClick={() => update(index, -1)} aria-label="Zmniejsz ilość">−</button><span>{item.quantity}</span><button onClick={() => update(index, 1)} aria-label="Zwiększ ilość">+</button></div></div>
        <strong className="cart-price">{itemPrice * item.quantity} ZŁ</strong>
      </article>;
    })}
    <div className="cart-summary"><span>Suma:</span><strong>{total} ZŁ</strong></div>
    <div className="cart-footer"><a className="primary-button" href={items.length ? "/kasa" : "#"} onClick={(event) => { if (!items.length) { event.preventDefault(); window.alert("Musisz wybrać przynajmniej jedną pozycję."); } }}>Przejdź do kasy</a></div>
  </>;
}
