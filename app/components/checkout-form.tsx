"use client";
import { useState } from "react";
import { useLocale } from "../locale";
export default function CheckoutForm() {
  const { t } = useLocale();
  const [error, setError] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { setError(t("Wszystkie pola są obowiązkowe.")); form.reportValidity(); return; }
    const orders = JSON.parse(localStorage.getItem("ferragosto-orders") || "[]") as Array<Record<string, unknown>>;
    const cart = JSON.parse(localStorage.getItem("ferragosto-cart") || "[]") as Array<Record<string, unknown>>;
    orders.push({ id: String(Date.now()), createdAt: new Date().toISOString(), items: cart });
    localStorage.setItem("ferragosto-orders", JSON.stringify(orders));
    localStorage.removeItem("ferragosto-cart");
    window.location.href = "/dzieki";
  }
  return <form className="form-grid checkout-form" onSubmit={submit}>
    <h2>{t("DANE ODBIORCY")}</h2><input name="name" required placeholder={t("Imię i nazwisko")} /><input name="email" required type="email" placeholder={t("Email")} /><input name="phone" required type="tel" placeholder={t("Numer telefonu")} />
    <h2>{t("DOSTAWA")}</h2><input name="city" required placeholder={t("Miasto")} /><input name="street" required placeholder={t("Ulica i numer domu")} /><input name="postal" required placeholder={t("Kod pocztowy")} />
    <h2>{t("OPŁATA")}</h2><select name="payment" required defaultValue=""><option value="" disabled>{t("Wybierz metodę płatności")}</option><option>{t("Przelew online")}</option><option>{t("Karta płatnicza")}</option></select>
    {error && <p role="alert">{error}</p>}<button className="primary-button" type="submit">{t("Zamawiam i płacę")}</button>
  </form>;
}
