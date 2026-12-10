
import { z } from "zod";

export const demoLoginSchema = z.object({
  email: z
    .string({
      error: "Email is required",
    })
    .trim()
    .toLowerCase()
    .email("Please provide a valid email address"),
});
