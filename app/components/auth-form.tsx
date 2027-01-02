"use client";
import { useState } from "react";
import Link from "next/link";
import { useLocale } from "../locale";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { t } = useLocale();
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "");
    if (mode === "register") {
      if (password !== repeatPassword) {
        setMessage(t("Nieprawidłowe hasło. Wpisz takie samo hasło jak w pierwszym polu."));
        return;
      }
      if (password.length < 8 || !/\p{Lu}/u.test(password) || !/[^\p{L}\p{N}\s]/u.test(password)) {
        setMessage(t("Hasło musi mieć co najmniej 8 znaków, jedną wielką literę i jeden znak specjalny."));
        return;
      }
      const user = { name: String(data.get("name") || "Imię Nazwisko"), email, password, phone: "", address: "" };
      localStorage.setItem("ferragosto-user", JSON.stringify(user));
      window.location.href = "/konto";
      return;
    }
    const loginPassword = String(data.get("password") || "");
    const user = JSON.parse(localStorage.getItem("ferragosto-user") || "null") as { email?: string; password?: string } | null;
    if (user && user.email === email && user.password === loginPassword) window.location.href = "/konto";
    else {
      setRecoveryEmail(email);
      setMessage(t("Email lub hasło są nieprawidłowe."));
    }
  }
  return <form className="form-grid auth-form" onSubmit={submit}>
    {mode === "register" && <input name="name" required placeholder={t("Imię i nazwisko")} />}
    <input name="email" required type="email" placeholder={t("Email")} />
    <input name="password" required type="password" autoComplete={mode === "register" ? "new-password" : "current-password"} placeholder={t("Hasło")} value={mode === "register" ? password : undefined} onChange={mode === "register" ? (event) => { setPassword(event.target.value); setMessage(""); } : undefined} />
    {mode === "register" && <>
      <p className="auth-password-hint">{t("Co najmniej 8 znaków, wielka litera i znak specjalny (np. !, @, #).")}</p>
      <input name="password-repeat" required type="password" autoComplete="new-password" placeholder={t("Powtórz hasło")} value={repeatPassword} onChange={(event) => { setRepeatPassword(event.target.value); setMessage(""); }} />
    </>}
    {message && <p className="auth-form-error" role="alert">{message}</p>}
    {mode === "login" && message && <Link className="password-recovery-link" href="/odzyskiwanie-hasla">{t("Nie pamiętasz hasła? Odzyskaj je przez e-mail")}</Link>}
    <button className="primary-button" type="submit">{t(mode === "login" ? "Zaloguj się" : "Zarejestruj się")}</button>
  </form>;
}
