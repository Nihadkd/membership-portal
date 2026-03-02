import { Prisma } from "@prisma/client";
import { ZodError } from "zod";

export class AppError extends Error {
  constructor(message, { statusCode = 500, code = "INTERNAL_ERROR", details, expose = true } = {}) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    this.expose = expose;
  }
}

export class AuthenticationError extends AppError {
  constructor(message = "Ikke autentisert.") {
    super(message, { statusCode: 401, code: "AUTHENTICATION_ERROR" });
  }
}

export class AuthorizationError extends AppError {
  constructor(message = "Ikke autorisert.") {
    super(message, { statusCode: 403, code: "AUTHORIZATION_ERROR" });
  }
}

export class ValidationAppError extends AppError {
  constructor(message = "Validering feilet.", details) {
    super(message, { statusCode: 422, code: "VALIDATION_ERROR", details });
  }
}

export class ConflictError extends AppError {
  constructor(message = "Ressurskonflikt.") {
    super(message, { statusCode: 409, code: "CONFLICT" });
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Fant ikke ressursen.") {
    super(message, { statusCode: 404, code: "NOT_FOUND" });
  }
}

export class RateLimitError extends AppError {
  constructor(message = "For mange foresporsler.", details = {}) {
    super(message, { statusCode: 429, code: "RATE_LIMITED", details });
  }
}

export function normalizeError(error) {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof ZodError) {
    return new ValidationAppError(error.issues[0]?.message || "Validering feilet.", error.issues);
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return new ConflictError("Ressursen finnes allerede.");
    }

    if (error.code === "P2025") {
      return new NotFoundError("Fant ikke ressursen.");
    }
  }

  return new AppError("Intern serverfeil.", {
    statusCode: 500,
    code: "INTERNAL_ERROR",
    expose: false,
    details: error instanceof Error ? error.message : String(error),
  });
}
