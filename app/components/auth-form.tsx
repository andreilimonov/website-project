"use client";
import { useState } from "react";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [message, setMessage] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    if (mode === "register") {
      const user = { name: String(data.get("name") || "Imię Nazwisko"), email, password, phone: "", address: "" };
      localStorage.setItem("ferragosto-user", JSON.stringify(user));
      window.location.href = "/konto";
      return;
    }
    const user = JSON.parse(localStorage.getItem("ferragosto-user") || "null") as { email?: string; password?: string } | null;
    if (user && user.email === email && user.password === password) window.location.href = "/konto";
    else setMessage("Email lub hasło są nieprawidłowe.");
  }
  return <form className="form-grid" onSubmit={submit}>
    {mode === "register" && <input name="name" required placeholder="Imię i nazwisko" />}
    <input name="email" required type="email" placeholder="Email" />
    <input name="password" required type="password" placeholder="Hasło" />
    {mode === "register" && <input name="password-repeat" required type="password" placeholder="Powtórz hasło" />}
    {message && <p role="alert">{message}</p>}
    <button className="primary-button" type="submit">{mode === "login" ? "Zaloguj się" : "Zarejestruj się"}</button>
  </form>;
}
