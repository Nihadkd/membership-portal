export const roleOptions = [
  { value: "ADMIN", label: "Portaladmin", description: "Full tilgang til medlemmer, roller og oppsett." },
  { value: "ANALYST", label: "Redaktor", description: "Kan følge opp medlemmer og drifte innholdet." },
  { value: "VIEWER", label: "Medlem", description: "Har lesetilgang til medlemsportalen." },
];

export const roleLabels = Object.fromEntries(
  roleOptions.map((option) => [option.value, option.label]),
);

export function getRoleLabel(role) {
  return roleLabels[role] || role;
}

export function canManageMembers(role) {
  return role === "ADMIN";
}
