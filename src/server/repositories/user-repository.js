import { prisma } from "@/server/db/prisma";

export function countUsers() {
  return prisma.user.count();
}

export function countUsersByRole(role) {
  return prisma.user.count({
    where: { role },
  });
}

export function findUserByEmail(email) {
  return prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  });
}

export function findUserById(id) {
  return prisma.user.findUnique({
    where: { id },
  });
}

export function createUser(data) {
  return prisma.user.create({ data });
}

export function listUsersForDirectory() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
}

export function updateUserRole(id, role) {
  return prisma.user.update({
    where: { id },
    data: { role },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
    },
  });
}
