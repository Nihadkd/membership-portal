import CreateMemberForm from "@/components/create-member-form";
import { getRoleLabel } from "@/lib/roles";
import { requirePageUser } from "@/server/auth/guards";
import { getMembersForUser } from "@/server/services/member-service";

const priorities = [
  "Folg opp medlemmer som fortsatt mangler rolleavklaring.",
  "Oppdater onboarding for nye redaktorer med eget innholdsansvar.",
  "Gjor medlemskatalogen til primar kilde for tilgang og ansvar.",
];

export default async function DashboardPage() {
  const user = await requirePageUser();
  const members = await getMembersForUser(user);
  const admins = members.filter((member) => member.role === "ADMIN").length;
  const editors = members.filter((member) => member.role === "ANALYST").length;
  const viewers = members.filter((member) => member.role === "VIEWER").length;
  const newestMembers = members.slice(0, 5);

  const metrics = [
    { label: "Totale kontoer", value: members.length, delta: "Aktive kontoer i portalen" },
    { label: "Portaladmins", value: admins, delta: "Kan styre roller og tilgang" },
    { label: "Redaktorer", value: editors, delta: "Operative brukere" },
    { label: "Standardmedlemmer", value: viewers, delta: "Lesetilgang og selvbetjening" },
  ];

  return (
    <div className="workspace-page">
      <section className="workspace-hero">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Medlemsportal med ekte brukere, roller og vedvarende tilgangsstyring.</h1>
        </div>
        <div className="hero-badge">{getRoleLabel(user.role)}</div>
      </section>

      <section className="metric-grid">
        {metrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <small>{metric.delta}</small>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <article className="panel">
          <div className="panel-header">
            <h2>Prioriterte tiltak</h2>
            <span>Service layer</span>
          </div>
          <ul className="task-list">
            {priorities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <div className="panel-header">
            <h2>Nye medlemmer</h2>
            <span>{newestMembers.length} vist</span>
          </div>
          {newestMembers.length > 0 ? (
            <div className="project-list">
              {newestMembers.map((member) => (
                <div key={member.id} className="project-row">
                  <div>
                    <strong>{member.name}</strong>
                    <span>{member.email}</span>
                  </div>
                  <b>{getRoleLabel(member.role)}</b>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">Ingen medlemmer registrert enna.</p>
          )}
        </article>
      </section>

      {user.role === "ADMIN" ? (
        <section className="panel">
          <div className="panel-header">
            <h2>Legg til medlem</h2>
            <span>Adminstyrt onboarding</span>
          </div>
          <CreateMemberForm />
        </section>
      ) : null}
    </div>
  );
}
