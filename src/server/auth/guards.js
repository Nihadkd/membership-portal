import { redirect } from "next/navigation";
import { getPageSessionPayload, getRequestSessionPayload } from "@/server/auth/session";
import { AuthenticationError, AuthorizationError } from "@/server/lib/errors";
import { findUserById } from "@/server/repositories/user-repository";

async function hydrateUser(payload) {
  if (!payload?.sub) {
    return null;
  }

  return findUserById(payload.sub);
}

export async function getPageUser() {
  return hydrateUser(await getPageSessionPayload());
}

export async function requirePageUser(roles) {
  const user = await getPageUser();

  if (!user) {
    redirect("/login");
  }

  if (roles?.length && !roles.includes(user.role)) {
    redirect("/dashboard");
  }

  return user;
}

export async function getRequestUser(request) {
  return hydrateUser(await getRequestSessionPayload(request));
}

export async function requireRequestUser(request, roles) {
  const user = await getRequestUser(request);

  if (!user) {
    throw new AuthenticationError();
  }

  if (roles?.length && !roles.includes(user.role)) {
    throw new AuthorizationError();
  }

  return user;
}
