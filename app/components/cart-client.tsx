"use client";

import { useEffect, useMemo, useState } from "react";
import { coffees, priceForSize } from "../lib-products";
import { CART_CHANGE_EVENT, readCart, saveCart, type CartItem } from "../cart-storage";
import { useLocale } from "../locale";

export default function CartClient() {
  const { t } = useLocale();
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const refresh = (event: Event) => {
      if (event instanceof CustomEvent) setItems(event.detail as CartItem[]);
      else setItems(readCart());
    };
    setItems(readCart());
    setReady(true);
    window.addEventListener(CART_CHANGE_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(CART_CHANGE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  useEffect(() => { if (ready) saveCart(items); }, [items, ready]);
  const total = useMemo(() => items.reduce((sum, item) => {
    const coffee = coffees.find((entry) => entry.slug === item.slug);
    return sum + (coffee ? priceForSize(coffee, item.size) : 0) * item.quantity;
  }, 0), [items]);
  function update(index: number, diff: number) {
    setItems((current) => current.map((item, i) => i === index ? { ...item, quantity: Math.max(0, item.quantity + diff) } : item).filter((item) => item.quantity > 0));
  }
  if (!ready) return null;
  if (!items.length) return <section className="empty-cart"><p>{t("Twój koszyk jest pusty.")}</p><a className="primary-button" href="/">{t("Wybierz kawę")}</a></section>;
  return <>
    {items.map((item, index) => {
      const coffee = coffees.find((entry) => entry.slug === item.slug) ?? coffees[0];
      const itemPrice = priceForSize(coffee, item.size);
      return <article className="cart-row" key={item.slug + item.size + item.grind}>
        <img className="cart-check" src="/figma/check.svg" alt={t("Wybrano")} />
        <img className="cart-image" src={coffee.image} alt={coffee.name} />
        <div className="cart-product-title">{coffee.name}</div>
        <div className="cart-metadata"><div><span className="cart-label">{t("Rozmiar:")}</span><strong>{item.size}</strong></div><div><span className="cart-label">{t("Mielenie:")}</span><strong>{t(item.grind)}</strong></div></div>
        <div className="cart-metadata"><span className="cart-label">{t("Liczba:")}</span><div className="quantity-control"><button onClick={() => update(index, -1)} aria-label={t("Zmniejsz ilość")}>−</button><span>{item.quantity}</span><button onClick={() => update(index, 1)} aria-label={t("Zwiększ ilość")}>+</button></div></div>
        <strong className="cart-price">{itemPrice * item.quantity} {t("ZŁ")}</strong>
      </article>;
    })}
    <div className="cart-summary"><span>{t("Suma:")}</span><strong>{total} {t("ZŁ")}</strong></div>
    <div className="cart-footer"><a className="primary-button" href={items.length ? "/kasa" : "#"} onClick={(event) => { if (!items.length) { event.preventDefault(); window.alert(t("Musisz wybrać przynajmniej jedną pozycję.")); } }}>{t("Przejdź do kasy")}</a></div>
  </>;
}
