import "server-only";
import { randomBytes } from "node:crypto";
import mysql, { type Pool, type PoolConnection, type ResultSetHeader } from "mysql2/promise";
import { env } from "./env";

// Plain MySQL through mysql2: no ORM. Every query is written by hand with `?` placeholders,
// which mysql2 escapes (arrays expand for `IN (?)`, objects for `SET ?`).

type Params = unknown[] | Record<string, unknown>;
/** mysql2's own (stricter) values type; our params are checked at runtime by its escaping. */
type Values = Parameters<Pool["query"]>[1];

export interface Queryable {
  /** All rows. */
  query<T>(sql: string, params?: Params): Promise<T[]>;
  /** First row or null. */
  one<T>(sql: string, params?: Params): Promise<T | null>;
  /** INSERT / UPDATE / DELETE; returns affectedRows etc. */
  exec(sql: string, params?: Params): Promise<ResultSetHeader>;
}

const globalForDb = globalThis as unknown as { mysqlPool?: Pool };

function pool(): Pool {
  if (!globalForDb.mysqlPool) {
    const p = mysql.createPool({
      uri: env().DATABASE_URL,
      connectionLimit: 10,
      timezone: "Z", // store and read DATETIME as UTC
      supportBigNumbers: true,
      decimalNumbers: true, // SUM()/AVG() come back as numbers, not strings
      // TINYINT(1) columns are booleans.
      typeCast(field, next) {
        if (field.type === "TINY" && field.length === 1) {
          const v = field.string();
          return v === null ? null : v === "1";
        }
        return next();
      },
    });
    // CURRENT_TIMESTAMP defaults must be UTC as well.
    p.on("connection", (conn) => {
      conn.query("SET time_zone = '+00:00'");
    });
    // Kept on globalThis so dev hot reloads reuse one pool.
    globalForDb.mysqlPool = p;
  }
  return globalForDb.mysqlPool;
}

function wrap(runner: Pool | PoolConnection): Queryable {
  return {
    async query<T>(sql: string, params?: Params) {
      const [rows] = await runner.query(sql, params as Values);
      return rows as T[];
    },
    async one<T>(sql: string, params?: Params) {
      const [rows] = await runner.query(sql, params as Values);
      return ((rows as T[])[0] ?? null) as T | null;
    },
    async exec(sql: string, params?: Params) {
      const [res] = await runner.query(sql, params as Values);
      return res as ResultSetHeader;
    },
  };
}

/** Pool-backed queries. Created on first use, so importing this module never needs DATABASE_URL. */
export const db: Queryable = {
  query: (sql, params) => wrap(pool()).query(sql, params),
  one: (sql, params) => wrap(pool()).one(sql, params),
  exec: (sql, params) => wrap(pool()).exec(sql, params),
};

/** Runs `fn` in one transaction; rolls back if it throws. */
export async function transaction<T>(fn: (tx: Queryable) => Promise<T>): Promise<T> {
  const conn = await pool().getConnection();
  try {
    await conn.beginTransaction();
    const result = await fn(wrap(conn));
    await conn.commit();
    return result;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

/** Sortable unique id: base36 time + random hex (≈21 chars, fits VARCHAR(32)). */
export function newId(): string {
  return `c${Date.now().toString(36)}${randomBytes(6).toString("hex")}`;
}

/** JSON column value for INSERT/UPDATE. */
export const json = (v: unknown) => JSON.stringify(v);

/** mysql2 error codes we turn into friendly messages. */
export const isDuplicate = (e: unknown) => (e as { code?: string })?.code === "ER_DUP_ENTRY";
export const isReferenced = (e: unknown) =>
  ["ER_ROW_IS_REFERENCED_2", "ER_NO_REFERENCED_ROW_2"].includes((e as { code?: string })?.code ?? "");
