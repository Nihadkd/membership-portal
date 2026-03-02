import { UserRole } from "@prisma/client";
import { AuthorizationError } from "@/server/lib/errors";
import { createProject, listAllProjects, listProjectsByOwner } from "@/server/repositories/project-repository";

export async function getProjectsForUser(user) {
  if (user.role === UserRole.ADMIN) {
    return listAllProjects();
  }

  return listProjectsByOwner(user.id);
}

export async function createProjectForUser(user, input) {
  if (![UserRole.ADMIN, UserRole.ANALYST].includes(user.role)) {
    throw new AuthorizationError("Du har ikke tilgang til a opprette prosjekter.");
  }

  return createProject({
    name: input.name,
    domain: input.domain.toLowerCase(),
    seoScore: input.seoScore ?? 0,
    indexedPages: input.indexedPages ?? 0,
    criticalIssues: input.criticalIssues ?? 0,
    topKeywords: input.topKeywords ?? 0,
    ownerId: user.id,
  });
}
