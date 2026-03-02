import { UserRole } from "@prisma/client";
import { z } from "zod";

export const createMemberDtoSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email().max(160),
  password: z.string().min(8).max(128),
  role: z.nativeEnum(UserRole),
});

export const updateMemberRoleDtoSchema = z.object({
  role: z.nativeEnum(UserRole),
});
