import { z } from "zod";

export const loginUserSchema = z.object({
  access_token: z.string().min(1),
  token_type: z.literal("bearer"),
  expires_in: z.number().positive(),
});

export type LoginUser = z.infer<typeof loginUserSchema>;
