"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
type User = { name: string; email: string; phone?: string; address?: string };
const fallback: User = { name: "Imię Nazwisko", email: "imie_uzytkownika@gmail.com", phone: "+48 111 111 111", address: "Miasto, Ulica, kod pocztowy" };
export default function AccountPanel() {
  const [user, setUser] = useState(fallback);
  useEffect(() => { const saved = localStorage.getItem("ferragosto-user"); if (saved) setUser({ ...fallback, ...JSON.parse(saved) as Partial<User> }); }, []);
  return <><h1 className="display">{user.name}</h1><div className="account-grid"><div>Imię Nazwisko:</div><div>{user.name}</div><div>Email:</div><div>{user.email}</div><div>Numer telefonu:</div><div>{user.phone || fallback.phone}</div><div>Adres:</div><div>{user.address || fallback.address}</div></div><p><Link className="primary-button" href="/zamowienia">Moje zamówienia</Link></p><p><Link href="/konto/edycja">Edytuj konto</Link></p><p><Link href="/logowanie">Wyloguj</Link></p></>;
}
