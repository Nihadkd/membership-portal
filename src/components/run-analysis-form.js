"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RunAnalysisForm({ projects }) {
  const router = useRouter();
  const [projectId, setProjectId] = useState(projects[0]?.id || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const project = projects.find((item) => item.id === projectId);

    const response = await fetch("/api/analyses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId,
        summary: `Automatisert SEO-analyse for ${project?.domain || "ukjent domene"}.`,
        status: "queued",
        seoScore: 88,
        issuesCount: 9,
        keywordUpside: 1700,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error?.message || data.error || "Kunne ikke starte analyse.");
      setLoading(false);
      return;
    }

    router.refresh();
    setLoading(false);
  }

  return (
    <form className="compact-form stacked" onSubmit={handleSubmit}>
      <select value={projectId} onChange={(event) => setProjectId(event.target.value)}>
        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.domain}
          </option>
        ))}
      </select>
      <button className="button primary" type="submit" disabled={loading || !projectId}>
        {loading ? "Starter..." : "Kjor analyse"}
      </button>
      {error ? <p className="form-error compact-error">{error}</p> : null}
    </form>
  );
}
