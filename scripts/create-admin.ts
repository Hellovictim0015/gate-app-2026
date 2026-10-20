/**
 * Creates or resets an admin account.
 *   npm run admin:create -- admin@example.com "a strong password" "Full Name"
 * Falls back to ADMIN_EMAIL / ADMIN_PASSWORD from .env.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

async function main() {
  const [emailArg, passwordArg, nameArg] = process.argv.slice(2);
  const email = (emailArg ?? process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = passwordArg ?? process.env.ADMIN_PASSWORD ?? "";
  const name = nameArg ?? "Admin";
  if (!email || password.length < 10) {
    console.error("Usage: npm run admin:create -- <email> <password (10+ chars)> [name]");
    process.exit(1);
  }

  const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
  const passwordHash = await bcrypt.hash(password, 12);
  await db.adminUser.upsert({ where: { email }, create: { email, name, passwordHash }, update: { passwordHash, name } });
  await db.$disconnect();
  console.log(`✓ Admin ${email} ready`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
