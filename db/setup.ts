// Database connection settings and schema setup, shared by the app (lib/db.ts) and the CLI scripts.
// No "server-only" import so the scripts can use it too.
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import mysql, { type Connection } from "mysql2/promise";

export interface DbConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

/** Reads DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME from the environment (.env). */
export function dbConfig(source: NodeJS.ProcessEnv = process.env): DbConfig {
  const database = source.DB_NAME?.trim() || "prashn";
  if (!/^[A-Za-z0-9_]+$/.test(database)) throw new Error(`DB_NAME "${database}" should be letters, digits or _`);
  const user = source.DB_USER?.trim();
  if (!user) throw new Error("DB_USER is not set. Add DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and DB_NAME to .env");
  return {
    host: source.DB_HOST?.trim() || "127.0.0.1",
    port: Number(source.DB_PORT) || 3306,
    user,
    password: source.DB_PASSWORD ?? "",
    database,
  };
}

/** db/migrations/*.sql file names in the order they apply. */
export function migrationFiles(): string[] {
  return fs
    .readdirSync(path.join(process.cwd(), "db", "migrations"))
    .filter((f) => f.endsWith(".sql"))
    .sort();
}

/**
 * Creates the database if needed and applies db/migrations/*.sql in name order, once each
 * (recorded in `schema_migrations`). Returns the files it applied.
 */
export async function migrate(config: DbConfig): Promise<string[]> {
  // Connect without a database first so it can be created.
  const conn = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    multipleStatements: true,
  });
  try {
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${config.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`,
    );
    await conn.query(`USE \`${config.database}\``);
    await conn.query("SET time_zone = '+00:00'");
    await conn.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name VARCHAR(190) NOT NULL PRIMARY KEY,
      appliedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
    )`);

    const [rows] = await conn.query("SELECT name FROM schema_migrations");
    const done = new Set((rows as { name: string }[]).map((r) => r.name));
    const dir = path.join(process.cwd(), "db", "migrations");
    const files = migrationFiles();

    const applied: string[] = [];
    for (const file of files) {
      if (done.has(file)) continue;
      // DDL commits implicitly in MySQL, so a failed file is reported and must be fixed by hand.
      try {
        await conn.query(fs.readFileSync(path.join(dir, file), "utf8"));
      } catch (e) {
        throw new Error(`Migration ${file} failed: ${(e as Error).message}`);
      }
      await conn.query("INSERT INTO schema_migrations (name) VALUES (?)", [file]);
      applied.push(file);
    }
    await ensureFirstAdmin(conn);
    return applied;
  } finally {
    await conn.end();
  }
}

/** While there is no admin yet, creates one from ADMIN_EMAIL / ADMIN_PASSWORD so the panel can be signed into. */
async function ensureFirstAdmin(conn: Connection) {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!email || password.length < 8) return;
  const [rows] = await conn.query("SELECT COUNT(*) AS n FROM admin_users");
  if ((rows as { n: number }[])[0].n > 0) return;
  const id = `c${Date.now().toString(36)}${randomBytes(6).toString("hex")}`;
  await conn.query("INSERT INTO admin_users (id, email, name, passwordHash) VALUES (?, ?, ?, ?)", [
    id,
    email,
    "Admin",
    await bcrypt.hash(password, 12),
  ]);
  console.log(`[db] created admin ${email}`);
}
