import { prisma } from "@/server/db/prisma";

export function listProjectsByOwner(ownerId) {
  return prisma.project.findMany({
    where: { ownerId },
    orderBy: { createdAt: "desc" },
    include: {
      analyses: {
        orderBy: { performedAt: "desc" },
        take: 3,
      },
    },
  });
}

export function listAllProjects() {
  return prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      owner: {
        select: { id: true, name: true, email: true, role: true },
      },
      analyses: {
        orderBy: { performedAt: "desc" },
        take: 3,
      },
    },
  });
}

export function createProject(data) {
  return prisma.project.create({ data });
}

export function findProjectById(id) {
  return prisma.project.findUnique({
    where: { id },
    include: {
      analyses: {
        orderBy: { performedAt: "desc" },
      },
      owner: {
        select: { id: true, name: true, email: true, role: true },
      },
    },
  });
}
