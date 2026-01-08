import { env } from "./env";

export const config = Object.freeze({
  port: env.PORT,
  databaseUrl: env.DATABASE_URL,
  secretKey: env.SECRET_KEY,
});
