"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocale } from "../locale";

type Step = "email" | "code" | "password" | "done";

type StoredUser = {
  email?: string;
  password?: string;
  [key: string]: unknown;
};

export default function PasswordResetForm() {
  const { t } = useLocale();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (step === "email") {
      setStep("code");
      return;
    }

    if (step === "code") {
      if (!/^\d{6}$/.test(code)) {
        setMessage(t("Wpisz 6-cyfrowy kod."));
        return;
      }
      setStep("password");
      return;
    }

    if (step === "password") {
      if (password.length < 8 || !/\p{Lu}/u.test(password) || !/[^\p{L}\p{N}\s]/u.test(password)) {
        setMessage(t("Hasło musi mieć co najmniej 8 znaków, jedną wielką literę i jeden znak specjalny."));
        return;
      }
      if (password !== repeatPassword) {
        setMessage(t("Nieprawidłowe hasło. Wpisz takie samo hasło jak w pierwszym polu."));
        return;
      }

      const user = JSON.parse(localStorage.getItem("ferragosto-user") || "null") as StoredUser | null;
      if (!user || user.email?.toLowerCase() !== email.trim().toLowerCase()) {
        setMessage(t("Nie znaleźliśmy konta z tym adresem email."));
        return;
      }
      localStorage.setItem("ferragosto-user", JSON.stringify({ ...user, password }));
      setStep("done");
    }
  }

  if (step === "done") {
    return <section className="password-reset-success" aria-live="polite">
      <h2>{t("Hasło zostało zmienione.")}</h2>
      <p>{t("Pozostajesz zalogowany na stronie.")}</p>
      <Link className="primary-button" href="/konto">{t("Przejdź do konta")}</Link>
    </section>;
  }

  return <form className="form-grid password-reset-form" onSubmit={submit}>
    <div className="password-reset-progress" aria-label={`${t("Krok")} ${step === "email" ? "1" : step === "code" ? "2" : "3"} ${t("z 3")}`}>
      <span className={step === "email" ? "is-current" : "is-complete"}>{t("Email")}</span>
      <span className={step === "code" ? "is-current" : step === "password" ? "is-complete" : ""}>{t("Kod")}</span>
      <span className={step === "password" ? "is-current" : ""}>{t("Nowe hasło")}</span>
    </div>

    {step === "email" && <>
      <p>{t("Podaj adres email przypisany do konta.")}</p>
      <input name="email" type="email" required autoComplete="email" placeholder={t("Wpisz adres email")} value={email} onChange={(event) => setEmail(event.target.value)} />
      <button className="primary-button" type="submit">{t("Wyślij kod")}</button>
    </>}

    {step === "code" && <>
      <p>{t("Wpisz 6-cyfrowy kod wysłany na adres:")} <strong>{email}</strong></p>
      <p className="password-reset-demo-note">{t("Podgląd interfejsu: wysyłka i sprawdzanie kodu zostaną podłączone później.")}</p>
      <input className="password-reset-code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required placeholder="000000" aria-label={t("6-cyfrowy kod")} value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} />
      <button className="primary-button" type="submit">{t("Potwierdź kod")}</button>
    </>}

    {step === "password" && <>
      <p>{t("Wprowadź nowe hasło do konta.")}</p>
      <input name="password" type="password" required autoComplete="new-password" placeholder={t("Nowe hasło")} value={password} onChange={(event) => setPassword(event.target.value)} />
      <p className="auth-password-hint">{t("Co najmniej 8 znaków, wielka litera i znak specjalny (np. !, @, #).")}</p>
      <input name="repeat-password" type="password" required autoComplete="new-password" placeholder={t("Powtórz nowe hasło")} value={repeatPassword} onChange={(event) => setRepeatPassword(event.target.value)} />
      <button className="primary-button" type="submit">{t("Zapisz nowe hasło")}</button>
    </>}

    {message && <p className="auth-form-error" role="alert">{message}</p>}
    <Link className="password-reset-back" href="/logowanie">{t("Wróć do logowania")}</Link>
  </form>;
}
