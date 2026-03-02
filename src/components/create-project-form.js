"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateProjectForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [domain, setDomain] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, domain }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error?.message || data.error || "Kunne ikke opprette prosjekt.");
      setLoading(false);
      return;
    }

    setName("");
    setDomain("");
    router.refresh();
    setLoading(false);
  }

  return (
    <form className="compact-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Prosjektnavn"
      />
      <input
        type="text"
        value={domain}
        onChange={(event) => setDomain(event.target.value)}
        placeholder="eksempel.no"
      />
      <button className="button primary" type="submit" disabled={loading}>
        {loading ? "Lagrer..." : "Nytt prosjekt"}
      </button>
      {error ? <p className="form-error compact-error">{error}</p> : null}
    </form>
  );
}
