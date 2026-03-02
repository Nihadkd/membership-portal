"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { roleOptions } from "@/lib/roles";

export default function CreateMemberForm() {
  const router = useRouter();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    password: "",
    role: "VIEWER",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(field, value) {
    setFormState((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formState),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error?.message || data.error || "Kunne ikke opprette medlem.");
      setLoading(false);
      return;
    }

    setFormState({
      name: "",
      email: "",
      password: "",
      role: "VIEWER",
    });
    router.refresh();
    setLoading(false);
  }

  return (
    <form className="member-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={formState.name}
        onChange={(event) => updateField("name", event.target.value)}
        placeholder="Fullt navn"
      />
      <input
        type="email"
        value={formState.email}
        onChange={(event) => updateField("email", event.target.value)}
        placeholder="navn@medlemsportal.no"
      />
      <input
        type="password"
        value={formState.password}
        onChange={(event) => updateField("password", event.target.value)}
        placeholder="Midlertidig passord"
      />
      <select
        value={formState.role}
        onChange={(event) => updateField("role", event.target.value)}
      >
        {roleOptions.map((role) => (
          <option key={role.value} value={role.value}>
            {role.label}
          </option>
        ))}
      </select>
      <button className="button primary" type="submit" disabled={loading}>
        {loading ? "Oppretter..." : "Legg til medlem"}
      </button>
      {error ? <p className="form-error compact-error">{error}</p> : null}
    </form>
  );
}
