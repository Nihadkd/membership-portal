import { createRouteHandler } from "@/server/http/route-handler";
import { createAnalysisDtoSchema } from "@/server/dto/analysis-dto";
import { createAnalysisForUser, getAnalysesForUser } from "@/server/services/analysis-service";

export const runtime = "nodejs";

export const GET = createRouteHandler({
  auth: { required: true },
  rateLimit: "api",
  handler: async ({ user }) => {
    const analyses = await getAnalysesForUser(user);
    return { body: { analyses } };
  },
});

export const POST = createRouteHandler({
  auth: { required: true },
  schema: createAnalysisDtoSchema,
  rateLimit: "api",
  handler: async ({ user, dto }) => {
    const analysis = await createAnalysisForUser(user, dto);
    return { status: 201, body: { analysis } };
  },
});
