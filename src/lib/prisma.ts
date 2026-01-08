import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "@/config";
import { PrismaClient } from "@/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: config.databaseUrl,
});

declare global {
  var __prisma__: PrismaClient | undefined;
}

const prisma = (globalThis.__prisma__ ??= new PrismaClient({
  adapter,
  log: ["query", "error", "warn"],
}));

export { prisma };
