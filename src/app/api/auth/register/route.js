import { createRouteHandler } from "@/server/http/route-handler";
import { applySessionCookie, createSessionToken } from "@/server/auth/session";
import { registerDtoSchema } from "@/server/dto/auth-dto";
import { registerUser } from "@/server/services/auth-service";

export const runtime = "nodejs";

export const POST = createRouteHandler({
  schema: registerDtoSchema,
  rateLimit: "auth",
  handler: async ({ dto }) => {
    const user = await registerUser(dto);
    const token = await createSessionToken({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      status: 201,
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
