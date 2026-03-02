"use client";

export default function ErrorPage({ error, reset }) {
  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="login-copy">
          <p className="eyebrow">Application error</p>
          <h1>Noe gikk galt i applikasjonen.</h1>
          <p>{error?.message || "Ukjent feil."}</p>
        </div>
        <div className="login-form">
          <button className="button primary submit-button" onClick={reset}>
            Proev igjen
          </button>
        </div>
      </section>
    </main>
  );
}
