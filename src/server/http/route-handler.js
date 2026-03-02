import { NextResponse } from "next/server";
import { getRequestUser, requireRequestUser } from "@/server/auth/guards";
import { parseDto } from "@/server/lib/dto";
import { normalizeError } from "@/server/lib/errors";
import { logger } from "@/server/lib/logger";
import { enforceRateLimit } from "@/server/lib/rate-limit";

function buildSuccessResponse(result) {
  const response = NextResponse.json(result.body ?? result, {
    status: result.status || 200,
    headers: result.headers,
  });

  if (typeof result.mutateResponse === "function") {
    return result.mutateResponse(response) || response;
  }

  return response;
}

function buildErrorResponse(error, requestId) {
  const normalizedError = normalizeError(error);

  logger.error("api.request.failed", {
    requestId,
    code: normalizedError.code,
    statusCode: normalizedError.statusCode,
    details: normalizedError.details,
  });

  return NextResponse.json(
    {
      error: {
        code: normalizedError.code,
        message: normalizedError.expose ? normalizedError.message : "Intern serverfeil.",
      },
    },
    {
      status: normalizedError.statusCode,
      headers:
        normalizedError.code === "RATE_LIMITED" && normalizedError.details?.retryAfter
          ? { "Retry-After": String(normalizedError.details.retryAfter) }
          : undefined,
    },
  );
}

export function createRouteHandler({ schema, auth, rateLimit = "api", handler }) {
  return async function routeHandler(request, context) {
    const requestId = crypto.randomUUID();

    try {
      if (rateLimit) {
        enforceRateLimit(request, rateLimit, request.nextUrl.pathname);
      }

      let user = null;

      if (auth?.required) {
        user = await requireRequestUser(request, auth.roles);
      } else if (auth?.optional) {
        user = await getRequestUser(request);
      }

      const dto = schema ? parseDto(schema, await request.json()) : undefined;
      const result = await handler({ request, context, dto, user, requestId });

      logger.info("api.request.completed", {
        requestId,
        method: request.method,
        pathname: request.nextUrl.pathname,
        statusCode: result?.status || 200,
      });

      return buildSuccessResponse(result);
    } catch (error) {
      return buildErrorResponse(error, requestId);
    }
  };
}
