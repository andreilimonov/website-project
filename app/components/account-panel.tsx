"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type User = { name: string; email: string; phone?: string; address?: string };
const fallback: User = { name: "", email: "", phone: "", address: "" };

export default function AccountPanel() {
  const [user, setUser] = useState(fallback);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("ferragosto-user");
    if (!stored) return;
    const parsed = JSON.parse(stored) as Partial<User>;
    setUser({
      ...fallback,
      ...parsed,
      name: parsed.name === "Imię Nazwisko" ? "" : parsed.name || "",
      phone: parsed.phone === "+48 111 111 111" ? "" : parsed.phone || "",
    });
  }, []);

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const existing = JSON.parse(localStorage.getItem("ferragosto-user") || "{}");
    localStorage.setItem("ferragosto-user", JSON.stringify({ ...existing, ...user }));
    setSaved(true);
  }

  return <>
    <h1 className="display">{user.name || "Imię Nazwisko"}</h1>
    <form className="account-form" onSubmit={save}>
      <div className="account-grid">
        <label htmlFor="account-name">Imię Nazwisko:</label>
        <div><input id="account-name" className="account-input" name="name" autoComplete="name" placeholder="Wpisz imię i nazwisko" value={user.name} onChange={(event) => { setUser({ ...user, name: event.target.value }); setSaved(false); }} /></div>
        <label htmlFor="account-email">Email:</label>
        <div><input id="account-email" className="account-input" name="email" type="email" autoComplete="email" placeholder="Wpisz adres email" value={user.email} onChange={(event) => { setUser({ ...user, email: event.target.value }); setSaved(false); }} /></div>
        <label htmlFor="account-phone">Numer telefonu:</label>
        <div><input id="account-phone" className="account-input" name="phone" type="tel" autoComplete="tel" placeholder="+48 000 000 000" value={user.phone || ""} onChange={(event) => { setUser({ ...user, phone: event.target.value }); setSaved(false); }} /></div>
        <label htmlFor="account-address">Adres:</label>
        <div><input id="account-address" className="account-input" name="address" autoComplete="street-address" placeholder="Wpisz adres zamieszkania" value={user.address || ""} onChange={(event) => { setUser({ ...user, address: event.target.value }); setSaved(false); }} /></div>
      </div>
      <div className="account-actions">
        <button className="primary-button" type="submit">Zapisz dane</button>
        {saved && <span className="account-saved" role="status">Zapisano</span>}
        <Link className="account-action-link" href="/zamowienia">Moje zamówienia</Link>
        <Link className="account-action-link" href="/konto/edycja">Edytuj konto</Link>
        <Link className="account-action-link" href="/logowanie">Wyloguj</Link>
      </div>
    </form>
  </>;
}
