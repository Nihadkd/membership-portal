import { z } from "zod";

export const createAnalysisDtoSchema = z.object({
  projectId: z.string().min(1),
  summary: z.string().min(10).max(280),
  status: z.string().min(3).max(40),
  seoScore: z.number().int().min(0).max(100),
  issuesCount: z.number().int().min(0),
  keywordUpside: z.number().int().min(0),
});
