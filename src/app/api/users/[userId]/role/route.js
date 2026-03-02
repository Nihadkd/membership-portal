import { createRouteHandler } from "@/server/http/route-handler";
import { updateMemberRoleDtoSchema } from "@/server/dto/member-dto";
import { changeMemberRoleForUser } from "@/server/services/member-service";

export const runtime = "nodejs";

export const PATCH = createRouteHandler({
  auth: { required: true },
  schema: updateMemberRoleDtoSchema,
  rateLimit: "api",
  handler: async ({ user, dto, context }) => {
    const updatedUser = await changeMemberRoleForUser(user, context.params.userId, dto.role);
    return { body: { user: updatedUser } };
  },
});
