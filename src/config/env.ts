import { config as dotenv } from "dotenv";
import { z } from "zod/v4";

dotenv({ path: ".env" });

const envSchema = z.object({
  PORT: z
    .string({ error: "PORT is required" })
    .nonempty({ error: "PORT is required" })
    .default("3000"),
  DATABASE_URL: z
    .string({ error: "DATABASE_URL is required" })
    .nonempty({ error: "DATABASE_URL is required" }),
  SECRET_KEY: z.string().default("testKey")
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid or missing environment variables:");
  const prettyError = z.treeifyError(parsed.error);
  console.error(JSON.stringify(prettyError, null, 2));
  process.exit(1);
}

export const env = Object.freeze({ ...parsed.data });
