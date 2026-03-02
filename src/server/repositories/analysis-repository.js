import { prisma } from "@/server/db/prisma";

export function listRecentAnalysesForUser(ownerId) {
  return prisma.analysis.findMany({
    where: {
      project: {
        ownerId,
      },
    },
    orderBy: { performedAt: "desc" },
    include: {
      project: {
        select: { id: true, name: true, domain: true },
      },
    },
  });
}

export function listRecentAnalyses() {
  return prisma.analysis.findMany({
    orderBy: { performedAt: "desc" },
    include: {
      project: {
        select: { id: true, name: true, domain: true, ownerId: true },
      },
    },
  });
}

export function createAnalysis(data) {
  return prisma.analysis.create({ data });
}
