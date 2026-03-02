import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { env } from "@/server/config/env";

const key = new TextEncoder().encode(env.SESSION_SECRET);

export async function createSessionToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${env.auth.sessionTtlSeconds}s`)
    .sign(key);
}

export async function verifySessionToken(token) {
  try {
    const { payload } = await jwtVerify(token, key);
    return payload;
  } catch {
    return null;
  }
}

export async function getPageSessionPayload() {
  const cookieStore = await cookies();
  const token = cookieStore.get(env.auth.cookieName)?.value;

  if (!token) {
    return null;
  }

  return verifySessionToken(token);
}

export async function getRequestSessionPayload(request) {
  const token = request.cookies.get(env.auth.cookieName)?.value;

  if (!token) {
    return null;
  }

  return verifySessionToken(token);
}

export function applySessionCookie(response, token) {
  response.cookies.set(env.auth.cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: env.isProduction,
    path: "/",
    maxAge: env.auth.sessionTtlSeconds,
  });

  return response;
}

export function clearSessionCookie(response) {
  response.cookies.set(env.auth.cookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: env.isProduction,
    path: "/",
    expires: new Date(0),
  });

  return response;
}
