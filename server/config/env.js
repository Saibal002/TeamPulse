
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().int().positive().default(5000),

  CLIENT_URL: z
    .string()
    .url()
    .default("http://localhost:5173"),

  SUPABASE_URL: z.string().url(),

  SUPABASE_SECRET_KEY: z
    .string()
    .min(1, "Supabase secret key is required"),

  GROQ_API_KEY: z
    .string()
    .min(1, "Groq API key is required"),

  GROQ_MODEL: z
    .string()
    .default("openai/gpt-oss-20b"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment configuration:");
  console.error(result.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = result.data;
