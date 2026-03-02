import { createRouteHandler } from "@/server/http/route-handler";

export const runtime = "nodejs";

export const GET = createRouteHandler({
  auth: { required: true },
  rateLimit: "api",
  handler: async ({ user }) => ({
    body: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    },
  }),
});
