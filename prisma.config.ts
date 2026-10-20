import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Not env() so `prisma generate` / `validate` work before a database exists.
    url: process.env.DATABASE_URL ?? "",
  },
});
