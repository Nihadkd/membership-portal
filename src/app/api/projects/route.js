import { createRouteHandler } from "@/server/http/route-handler";
import { createProjectDtoSchema } from "@/server/dto/project-dto";
import { createProjectForUser, getProjectsForUser } from "@/server/services/project-service";

export const runtime = "nodejs";

export const GET = createRouteHandler({
  auth: { required: true },
  rateLimit: "api",
  handler: async ({ user }) => {
    const projects = await getProjectsForUser(user);
    return { body: { projects } };
  },
});

export const POST = createRouteHandler({
  auth: { required: true },
  schema: createProjectDtoSchema,
  rateLimit: "api",
  handler: async ({ user, dto }) => {
    const project = await createProjectForUser(user, dto);
    return { status: 201, body: { project } };
  },
});
