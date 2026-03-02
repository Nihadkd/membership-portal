"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { roleOptions } from "@/lib/roles";

export default function MemberRoleForm({ currentUserId, member }) {
  const router = useRouter();
  const [role, setRole] = useState(member.role);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleChange(nextRole) {
    setRole(nextRole);
    setLoading(true);
    setError("");

    const response = await fetch(`/api/users/${member.id}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: nextRole }),
    });

    const data = await response.json();

    if (!response.ok) {
      setRole(member.role);
      setError(data.error?.message || data.error || "Kunne ikke oppdatere rollen.");
      setLoading(false);
      return;
    }

    router.refresh();
    setLoading(false);
  }

  return (
    <div className="role-editor">
      <select
        value={role}
        onChange={(event) => handleChange(event.target.value)}
        disabled={loading}
        aria-label={`Endre rolle for ${member.name}`}
      >
        {roleOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {member.id === currentUserId ? <small>Egen konto</small> : null}
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}
