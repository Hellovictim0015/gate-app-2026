import "server-only";
import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { db } from "@/lib/db";
import { env } from "@/lib/env";

/**
 * Settings edited in the admin panel (payment keys…), stored in app_settings.
 * Secret values are encrypted with AES-256-GCM. The key comes from SETTINGS_ENCRYPTION_KEY, or from
 * JWT_SECRET when that is not set. Changing that secret makes saved secrets unreadable: enter them again.
 */

const key = () =>
  createHash("sha256")
    .update(`app-settings:${env().SETTINGS_ENCRYPTION_KEY || env().JWT_SECRET}`)
    .digest();

function encrypt(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const data = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return ["v1", iv.toString("base64"), cipher.getAuthTag().toString("base64"), data.toString("base64")].join(":");
}

function decrypt(stored: string): string | null {
  const [v, iv, tag, data] = stored.split(":");
  if (v !== "v1" || !iv || !tag || !data) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(iv, "base64"));
    decipher.setAuthTag(Buffer.from(tag, "base64"));
    return Buffer.concat([decipher.update(Buffer.from(data, "base64")), decipher.final()]).toString("utf8");
  } catch {
    return null; // wrong key or tampered value
  }
}

const cache = new Map<string, { at: number; value: string | null }>();
const CACHE_MS = 10_000;

export async function getSetting(k: string): Promise<string | null> {
  const hit = cache.get(k);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.value;
  const value = await loadSetting(k);
  cache.set(k, { at: Date.now(), value });
  return value;
}

async function loadSetting(k: string): Promise<string | null> {
  const row = await db.one<{ v: string; isSecret: number }>("SELECT v, isSecret FROM app_settings WHERE k = ?", [k]);
  if (!row) return null;
  return row.isSecret ? decrypt(row.v) : row.v;
}

/** Whether a value is stored (and for secrets, readable), without returning it. */
export async function hasSetting(k: string): Promise<boolean> {
  return (await getSetting(k)) !== null;
}

export async function setSetting(k: string, value: string, secret = false): Promise<void> {
  cache.delete(k);
  await db.exec(
    "INSERT INTO app_settings (k, v, isSecret) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v), isSecret = VALUES(isSecret)",
    [k, secret ? encrypt(value) : value, secret ? 1 : 0],
  );
  cache.delete(k);
}

export async function deleteSetting(k: string): Promise<void> {
  cache.delete(k);
  await db.exec("DELETE FROM app_settings WHERE k = ?", [k]);
  cache.delete(k);
}
