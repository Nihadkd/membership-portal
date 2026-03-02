"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const formConfig = {
  login: {
    endpoint: "/api/auth/login",
    button: "Logg inn",
    alternateLabel: "Opprett konto",
    alternateHref: "/register",
  },
  register: {
    endpoint: "/api/auth/register",
    button: "Opprett konto",
    alternateLabel: "Har allerede konto?",
    alternateHref: "/login",
  },
};

export default function AuthForm({ mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [name, setName] = useState("Nytt Medlem");
  const [email, setEmail] = useState(mode === "login" ? "admin@membership-portal.local" : "");
  const [password, setPassword] = useState(mode === "login" ? "ChangeMe123!" : "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const payload = mode === "register" ? { name, email, password } : { email, password };

    const response = await fetch(formConfig[mode].endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error?.message || data.error || "Noe gikk galt.");
      setLoading(false);
      return;
    }

    router.push(searchParams.get("from") || "/dashboard");
    router.refresh();
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      {mode === "register" ? (
        <label>
          <span>Navn</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ditt navn"
          />
        </label>
      ) : null}
      <label>
        <span>E-post</span>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="deg@firma.no"
        />
      </label>
      <label>
        <span>Passord</span>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Minimum 8 tegn"
        />
      </label>
      {error ? <p className="form-error">{error}</p> : null}
      <button className="button primary submit-button" type="submit" disabled={loading}>
        {loading ? "Laster..." : formConfig[mode].button}
      </button>
      <Link className="text-link" href={formConfig[mode].alternateHref}>
        {formConfig[mode].alternateLabel}
      </Link>
    </form>
  );
}
