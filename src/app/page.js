import Link from "next/link";

const proofPoints = [
  { label: "Aktive medlemmer", value: "4,200+" },
  { label: "Roller styrt", value: "12" },
  { label: "Innlogginger siste uke", value: "91%" },
];

const features = [
  {
    title: "Technical SEO overblikk",
    text: "Samle medlemmer, tilgang og portalinnhold i ett kontrollert system.",
  },
  {
    title: "Rollebasert tilgang",
    text: "Gi portaladmin, redaktorer og medlemmer tydelige ansvarsflater.",
  },
  {
    title: "Driftsklar onboarding",
    text: "Opprett medlemmer, del midlertidige passord og juster roller uten manuelle steg.",
  },
];

export default function HomePage() {
  return (
    <main className="marketing-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">Membership Portal</p>
          <h1>Run Membership Portal med produksjonsklar arkitektur fra dag en.</h1>
          <p className="hero-text">
            Medlemsportalen kommer med ekte autentisering, rollebasert tilgang, database,
            API-ruter, service layer, repository pattern, DTO-validering, sentral feilhandtering,
            logging og rate limiting fra start.
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/login">
              Logg inn
            </Link>
            <Link className="button secondary" href="/register">
              Opprett konto
            </Link>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-header">
            <span>Template Status</span>
            <span>Membership Ops</span>
          </div>
          <div className="score-ring">
            <strong>24/7</strong>
            <span>portal</span>
          </div>
          <div className="score-grid">
            {proofPoints.map((item) => (
              <article key={item.label} className="score-metric">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-grid">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

