import { UserRole } from "@prisma/client";
import { hashPassword, verifyPassword } from "@/server/auth/password";
import { AuthenticationError, ConflictError } from "@/server/lib/errors";
import { countUsers, createUser, findUserByEmail } from "@/server/repositories/user-repository";

export async function registerUser({ name, email, password }) {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new ConflictError("E-posten er allerede registrert.");
  }

  const usersCount = await countUsers();
  const passwordHash = await hashPassword(password);

  return createUser({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: usersCount === 0 ? UserRole.ADMIN : UserRole.VIEWER,
  });
}

export async function loginUser({ email, password }) {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new AuthenticationError("Ugyldig e-post eller passord.");
  }

  const passwordMatches = await verifyPassword(password, user.passwordHash);

  if (!passwordMatches) {
    throw new AuthenticationError("Ugyldig e-post eller passord.");
  }

  return user;
}
