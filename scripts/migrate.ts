/**
 * Applies db/migrations/*.sql in name order, once each.
 *   npm run db:migrate
 * Creates the database named in DATABASE_URL if it doesn't exist yet.
 * Applied files are recorded in the `schema_migrations` table.
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

async function main() {
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error("DATABASE_URL is not set (see .env.example)");
  const url = new URL(raw);
  const database = decodeURIComponent(url.pathname.replace(/^\//, ""));
  if (!/^[A-Za-z0-9_]+$/.test(database)) throw new Error(`Database name "${database}" should be letters, digits or _`);

  // Connect without a database first so it can be created.
  const server = await mysql.createConnection({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    multipleStatements: true,
  });
  await server.query(
    `CREATE DATABASE IF NOT EXISTS \`${database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci`,
  );
  await server.query(`USE \`${database}\``);
  await server.query("SET time_zone = '+00:00'");
  await server.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    name VARCHAR(190) NOT NULL PRIMARY KEY,
    appliedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
  )`);

  const [rows] = await server.query("SELECT name FROM schema_migrations");
  const applied = new Set((rows as { name: string }[]).map((r) => r.name));
  const dir = path.join(process.cwd(), "db", "migrations");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort();

  let count = 0;
  for (const file of files) {
    if (applied.has(file)) continue;
    const sql = fs.readFileSync(path.join(dir, file), "utf8");
    // DDL commits implicitly in MySQL, so a failed file is reported and must be fixed by hand.
    try {
      await server.query(sql);
    } catch (e) {
      throw new Error(`Migration ${file} failed: ${(e as Error).message}`);
    }
    await server.query("INSERT INTO schema_migrations (name) VALUES (?)", [file]);
    console.log(`✓ applied ${file}`);
    count++;
  }
  console.log(count ? `Database ${database} is up to date (${count} applied).` : `Database ${database} is already up to date.`);
  await server.end();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
