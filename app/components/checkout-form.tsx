"use client";
import { useState } from "react";
export default function CheckoutForm() {
  const [error, setError] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { setError("Wszystkie pola są obowiązkowe."); form.reportValidity(); return; }
    const orders = JSON.parse(localStorage.getItem("ferragosto-orders") || "[]") as Array<Record<string, unknown>>;
    const cart = JSON.parse(localStorage.getItem("ferragosto-cart") || "[]") as Array<Record<string, unknown>>;
    orders.push({ id: String(Date.now()), createdAt: new Date().toISOString(), items: cart });
    localStorage.setItem("ferragosto-orders", JSON.stringify(orders));
    localStorage.removeItem("ferragosto-cart");
    window.location.href = "/dzieki";
  }
  return <form className="form-grid checkout-form" onSubmit={submit}>
    <h2>DANE ODBIORCY</h2><input name="name" required placeholder="Imię i nazwisko" /><input name="email" required type="email" placeholder="Email" /><input name="phone" required type="tel" placeholder="Numer telefonu" />
    <h2>DOSTAWA</h2><input name="city" required placeholder="Miasto" /><input name="street" required placeholder="Ulica i numer domu" /><input name="postal" required placeholder="Kod pocztowy" />
    <h2>OPŁATA</h2><select name="payment" required defaultValue=""><option value="" disabled>Wybierz metodę płatności</option><option>Przelew online</option><option>Karta płatnicza</option></select>
    {error && <p role="alert">{error}</p>}<button className="primary-button" type="submit">Zamawiam i płacę</button>
  </form>;
}
