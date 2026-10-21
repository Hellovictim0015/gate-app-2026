/**
 * Creates or resets an admin account.
 *   npm run admin:create -- admin@example.com "a strong password" "Full Name"
 * Falls back to ADMIN_EMAIL / ADMIN_PASSWORD from .env.
 */
import bcrypt from "bcryptjs";
import { connect, newId } from "./script-db";

async function main() {
  const [emailArg, passwordArg, nameArg] = process.argv.slice(2);
  const email = (emailArg ?? process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = passwordArg ?? process.env.ADMIN_PASSWORD ?? "";
  const name = nameArg ?? "Admin";
  if (!email || password.length < 10) {
    console.error("Usage: npm run admin:create -- <email> <password (10+ chars)> [name]");
    process.exit(1);
  }

  const pool = connect();
  const passwordHash = await bcrypt.hash(password, 12);
  await pool.query(
    `INSERT INTO admin_users (id, email, name, passwordHash) VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE name = VALUES(name), passwordHash = VALUES(passwordHash)`,
    [newId(), email, name, passwordHash],
  );
  await pool.end();
  console.log(`✓ Admin ${email} ready`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
