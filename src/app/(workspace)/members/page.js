import MemberRoleForm from "@/components/member-role-form";
import { getRoleLabel } from "@/lib/roles";
import { requirePageUser } from "@/server/auth/guards";
import { getMembersForUser } from "@/server/services/member-service";

export default async function MembersPage() {
  const user = await requirePageUser();
  const members = await getMembersForUser(user);

  return (
    <div className="workspace-page">
      <section className="workspace-hero">
        <div>
          <p className="eyebrow">Members</p>
          <h1>Medlemskatalog med tydelige roller og tilgangsnivåer.</h1>
        </div>
        <div className="hero-badge accent">{members.length} aktive kontoer</div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Brukere og roller</h2>
          <span>Autentisering + repository</span>
        </div>
        <div className="member-list">
          {members.map((member) => (
            <article key={member.id} className="member-card">
              <div className="member-summary">
                <strong>{member.name}</strong>
                <span>{member.email}</span>
              </div>
              {user.role === "ADMIN" ? (
                <MemberRoleForm currentUserId={user.id} member={member} />
              ) : (
                <span className="role-pill">{getRoleLabel(member.role)}</span>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
