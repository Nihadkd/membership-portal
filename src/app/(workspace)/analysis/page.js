import { UserRole } from "@prisma/client";
import RunAnalysisForm from "@/components/run-analysis-form";
import { requirePageUser } from "@/server/auth/guards";
import { getAnalysesForUser } from "@/server/services/analysis-service";
import { getProjectsForUser } from "@/server/services/project-service";

export default async function AnalysisPage() {
  const user = await requirePageUser();
  const [analyses, projects] = await Promise.all([
    getAnalysesForUser(user),
    getProjectsForUser(user),
  ]);

  return (
    <div className="workspace-page">
      <section className="workspace-hero">
        <div>
          <p className="eyebrow">Analysis</p>
          <h1>Detaljert analyse av tekniske og innholdsmessige SEO-signaler.</h1>
        </div>
        <div className="hero-badge accent">{analyses.length} analyser tilgjengelig</div>
      </section>

      <section className="analysis-layout">
        <article className="panel">
          <div className="panel-header">
            <h2>Funn</h2>
            <span>Service layer</span>
          </div>
          {analyses.length > 0 ? (
            <div className="finding-list">
              {analyses.map((analysis) => (
                <div key={analysis.id} className="finding-card">
                  <div>
                    <strong>{analysis.project?.name || "Project"}</strong>
                    <p>{analysis.summary}</p>
                  </div>
                  <span className="severity-pill">{analysis.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="empty-state">Ingen analyser er registrert enna.</p>
          )}
        </article>

        <article className="panel">
          <div className="panel-header">
            <h2>Analyse-actions</h2>
            <span>Rate limited API</span>
          </div>
          {[UserRole.ADMIN, UserRole.ANALYST].includes(user.role) ? (
            <RunAnalysisForm projects={projects} />
          ) : (
            <p className="empty-state">
              Viewer-rollen kan lese analyser, men kan ikke starte nye.
            </p>
          )}
          <div className="opportunity-list">
            {analyses.slice(0, 3).map((analysis) => (
              <div key={analysis.id} className="opportunity-row">
                <div>
                  <strong>{analysis.project?.domain || "ukjent domene"}</strong>
                  <span>{analysis.issuesCount} issues</span>
                </div>
                <b>+{analysis.keywordUpside}</b>
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
