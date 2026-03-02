import { UserRole } from "@prisma/client";
import { AuthorizationError, NotFoundError } from "@/server/lib/errors";
import { createAnalysis, listRecentAnalyses, listRecentAnalysesForUser } from "@/server/repositories/analysis-repository";
import { findProjectById } from "@/server/repositories/project-repository";

export async function getAnalysesForUser(user) {
  if (user.role === UserRole.ADMIN) {
    return listRecentAnalyses();
  }

  return listRecentAnalysesForUser(user.id);
}

export async function createAnalysisForUser(user, input) {
  const project = await findProjectById(input.projectId);

  if (!project) {
    throw new NotFoundError("Fant ikke prosjektet.");
  }

  if (user.role !== UserRole.ADMIN && project.ownerId !== user.id) {
    throw new AuthorizationError("Du har ikke tilgang til dette prosjektet.");
  }

  if (user.role === UserRole.VIEWER) {
    throw new AuthorizationError("Viewer-rollen kan ikke starte analyser.");
  }

  return createAnalysis({
    projectId: input.projectId,
    summary: input.summary,
    status: input.status,
    seoScore: input.seoScore,
    issuesCount: input.issuesCount,
    keywordUpside: input.keywordUpside,
  });
}
