import { UserRole } from "@prisma/client";
import { hashPassword } from "@/server/auth/password";
import { AuthorizationError, ConflictError, ValidationAppError } from "@/server/lib/errors";
import {
  countUsersByRole,
  createUser,
  findUserByEmail,
  listUsersForDirectory,
  updateUserRole,
} from "@/server/repositories/user-repository";

export async function getMembersForUser() {
  return listUsersForDirectory();
}

export async function createMemberForUser(user, input) {
  if (user.role !== UserRole.ADMIN) {
    throw new AuthorizationError("Kun portaladmin kan opprette medlemmer.");
  }

  const existingUser = await findUserByEmail(input.email);
  if (existingUser) {
    throw new ConflictError("E-posten er allerede i bruk.");
  }

  const passwordHash = await hashPassword(input.password);

  const createdUser = await createUser({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
    role: input.role,
  });

  return {
    id: createdUser.id,
    name: createdUser.name,
    email: createdUser.email,
    role: createdUser.role,
    createdAt: createdUser.createdAt,
  };
}

export async function changeMemberRoleForUser(user, targetUserId, nextRole) {
  if (user.role !== UserRole.ADMIN) {
    throw new AuthorizationError("Kun portaladmin kan endre roller.");
  }

  if (user.id === targetUserId && nextRole !== UserRole.ADMIN) {
    const adminsCount = await countUsersByRole(UserRole.ADMIN);
    if (adminsCount <= 1) {
      throw new ValidationAppError("Du kan ikke fjerne den siste portaladmin-rollen.");
    }
  }

  return updateUserRole(targetUserId, nextRole);
}
