import { z } from "zod";

export const createProjectDtoSchema = z.object({
  name: z.string().min(2).max(80),
  domain: z
    .string()
    .min(4)
    .max(120)
    .regex(/^[a-z0-9.-]+\.[a-z]{2,}$/i, "Ugyldig domenenavn."),
  seoScore: z.number().int().min(0).max(100).optional(),
  indexedPages: z.number().int().min(0).optional(),
  criticalIssues: z.number().int().min(0).optional(),
  topKeywords: z.number().int().min(0).optional(),
});
