import { ValidationAppError } from "@/server/lib/errors";

export function parseDto(schema, payload) {
  const result = schema.safeParse(payload);

  if (!result.success) {
    throw new ValidationAppError(result.error.issues[0]?.message || "Validering feilet.", result.error.issues);
  }

  return result.data;
}
