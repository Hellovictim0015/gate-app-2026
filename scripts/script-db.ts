// MySQL connection for CLI scripts (seed, admin:create). lib/db.ts is server-only, so scripts use this.
import "dotenv/config";
import { randomBytes } from "node:crypto";
import mysql from "mysql2/promise";

export function connect() {
  const uri = process.env.DATABASE_URL;
  if (!uri) throw new Error("DATABASE_URL is not set (see .env.example)");
  const pool = mysql.createPool({ uri, connectionLimit: 2, timezone: "Z", decimalNumbers: true });
  // Same as lib/db.ts: CURRENT_TIMESTAMP defaults must be written in UTC.
  pool.on("connection", (conn) => {
    conn.query("SET time_zone = '+00:00'");
  });
  return pool;
}

export const newId = () => `c${Date.now().toString(36)}${randomBytes(6).toString("hex")}`;
