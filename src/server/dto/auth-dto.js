import { z } from "zod";

export const registerDtoSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.email(),
  password: z.string().min(8).max(100),
});

export const loginDtoSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(100),
});
