import { z } from "zod";

// 401, 403: { "error": "Unauthorized" }
export const errorResponseSchema = z.object({
  error: z.string().min(1),
});

// 404: { "message": "Requested item not found" }
export const messageResponseSchema = z.object({
  message: z.string().min(1),
});

// 422: { "email": ["The email field is required."], "password": [...] }
export const validationErrorSchema = z.record(
  z.string(),
  z.array(z.string().min(1)),
);

export type ErrorResponse = z.infer<typeof errorResponseSchema>;
export type ValidationError = z.infer<typeof validationErrorSchema>;
