import { createRouteHandler } from "@/server/http/route-handler";
import { applySessionCookie, createSessionToken } from "@/server/auth/session";
import { loginDtoSchema } from "@/server/dto/auth-dto";
import { loginUser } from "@/server/services/auth-service";

export const runtime = "nodejs";

export const POST = createRouteHandler({
  schema: loginDtoSchema,
  rateLimit: "auth",
  handler: async ({ dto }) => {
    const user = await loginUser(dto);
    const token = await createSessionToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      status: 200,
      body: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      mutateResponse: (response) => applySessionCookie(response, token),
    };
  },
});
