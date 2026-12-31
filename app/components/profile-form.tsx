"use client";
import { useEffect, useState } from "react";
import { useLocale } from "../locale";
type User = { name: string; email: string; phone?: string; address?: string };
export default function ProfileForm() {
  const { t } = useLocale();
  const [user, setUser] = useState<User>({ name: "", email: "", phone: "", address: "" });
  useEffect(() => { const saved = localStorage.getItem("ferragosto-user"); if (saved) setUser(JSON.parse(saved) as User); }, []);
  function save(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); const data = new FormData(event.currentTarget); const next = { name: String(data.get("name")), email: String(data.get("email")), phone: String(data.get("phone")), address: String(data.get("address")) }; localStorage.setItem("ferragosto-user", JSON.stringify(next)); window.location.href = "/konto"; }
  return <form className="form-grid" onSubmit={save}><input name="name" required placeholder={t("Imię i nazwisko")} value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} /><input name="email" required type="email" placeholder={t("Email")} value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} /><input name="phone" type="tel" placeholder={t("Numer telefonu")} value={user.phone || ""} onChange={(e) => setUser({ ...user, phone: e.target.value })} /><input name="address" placeholder={t("Miasto, ulica, kod pocztowy")} value={user.address || ""} onChange={(e) => setUser({ ...user, address: e.target.value })} /><button className="primary-button" type="submit">{t("Zapisz")}</button></form>;
}
