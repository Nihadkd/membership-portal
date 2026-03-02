import { createRouteHandler } from "@/server/http/route-handler";
import { clearSessionCookie } from "@/server/auth/session";

export const runtime = "nodejs";

export const POST = createRouteHandler({
  auth: { required: true },
  rateLimit: "auth",
  handler: async () => ({
    body: { success: true },
    mutateResponse: (response) => clearSessionCookie(response),
  }),
});
