import { createRouteHandler } from "@/server/http/route-handler";
import { createMemberDtoSchema } from "@/server/dto/member-dto";
import { createMemberForUser, getMembersForUser } from "@/server/services/member-service";

export const runtime = "nodejs";

export const GET = createRouteHandler({
  auth: { required: true },
  rateLimit: "api",
  handler: async () => {
    const users = await getMembersForUser();
    return { body: { users } };
  },
});

export const POST = createRouteHandler({
  auth: { required: true },
  schema: createMemberDtoSchema,
  rateLimit: "api",
  handler: async ({ user, dto }) => {
    const createdUser = await createMemberForUser(user, dto);
    return { status: 201, body: { user: createdUser } };
  },
});
