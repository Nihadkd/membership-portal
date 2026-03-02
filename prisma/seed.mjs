import bcrypt from "bcryptjs";
import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  if (process.env.NODE_ENV === "production") {
    console.log("Skipping demo seed in production mode.");
    return;
  }

  const passwordHash = await bcrypt.hash("ChangeMe123!", 12);

  const admin = await prisma.user.upsert({
    where: { email: "admin@membership-portal.local" },
    update: {
      name: "Portal Admin",
      role: UserRole.ADMIN,
      passwordHash,
    },
    create: {
      email: "admin@membership-portal.local",
      name: "Portal Admin",
      role: UserRole.ADMIN,
      passwordHash,
    },
  });

  await prisma.user.upsert({
    where: { email: "editor@membership-portal.local" },
    update: {
      name: "Innholdsredaktor",
      role: UserRole.ANALYST,
      passwordHash,
    },
    create: {
      email: "editor@membership-portal.local",
      name: "Innholdsredaktor",
      role: UserRole.ANALYST,
      passwordHash,
    },
  });

  await prisma.user.upsert({
    where: { email: "member@membership-portal.local" },
    update: {
      name: "Aktivt Medlem",
      role: UserRole.VIEWER,
      passwordHash,
    },
    create: {
      email: "member@membership-portal.local",
      name: "Aktivt Medlem",
      role: UserRole.VIEWER,
      passwordHash,
    },
  });

  const project = await prisma.project.upsert({
    where: { domain: "membership-portal.local" },
    update: {
      name: "Membership Portal",
      seoScore: 98,
      indexedPages: 42,
      criticalIssues: 1,
      topKeywords: 12,
      ownerId: admin.id,
    },
    create: {
      name: "Membership Portal",
      domain: "membership-portal.local",
      seoScore: 98,
      indexedPages: 42,
      criticalIssues: 1,
      topKeywords: 12,
      ownerId: admin.id,
    },
  });

  const existingAnalyses = await prisma.analysis.count({
    where: { projectId: project.id },
  });

  if (existingAnalyses === 0) {
    await prisma.analysis.createMany({
      data: [
        {
          projectId: project.id,
          summary: "Tre nye medlemmer venter pa rolleavklaring for tilgang til premium-innhold.",
          status: "oppfolging",
          seoScore: 98,
          issuesCount: 3,
          keywordUpside: 12,
        },
        {
          projectId: project.id,
          summary: "Redaktorrollen mangler publiseringstilgang til ett omrade og bor justeres.",
          status: "prioritert",
          seoScore: 95,
          issuesCount: 1,
          keywordUpside: 4,
        },
      ],
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
