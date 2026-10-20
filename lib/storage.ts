import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { env } from "@/lib/env";

// Image storage behind a small interface so a cloud bucket (S3, R2, GCS) can replace local disk later.
export interface ImageStorage {
  save(data: Buffer, ext: ImageExt): Promise<string>; // returns the public URL
  read(key: string): Promise<{ data: Buffer; contentType: string } | null>;
}

export const IMAGE_TYPES = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
} as const;
export type ImageExt = keyof typeof IMAGE_TYPES;

/** Detects the type from the file's first bytes; the browser-sent MIME type is not trusted. SVG is refused (can carry scripts). */
export function sniffImage(buf: Buffer): ImageExt | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") return "png";
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (buf.toString("ascii", 0, 4) === "GIF8") return "gif";
  return null;
}

// Writes to <project>/storage/uploads. The path is spelled out in each call so the build can
// tell it stays inside that folder (a dynamic root makes Next trace the whole project).
class LocalDiskStorage implements ImageStorage {
  async save(data: Buffer, ext: ImageExt) {
    const month = new Date().toISOString().slice(0, 7); // 2026-10
    const name = `${randomBytes(12).toString("hex")}.${ext}`;
    const dir = path.join(process.cwd(), "storage", "uploads", month);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(process.cwd(), "storage", "uploads", month, name), data);
    return `${env().UPLOAD_PUBLIC_PATH}/${month}/${name}`;
  }

  async read(key: string) {
    // Only "YYYY-MM/<hex>.<ext>" keys, so nothing outside the upload folder can be read.
    const m = /^(\d{4}-\d{2})\/([a-f0-9]{24})\.(png|jpg|webp|gif)$/.exec(key);
    if (!m) return null;
    try {
      const data = await readFile(path.join(process.cwd(), "storage", "uploads", m[1], `${m[2]}.${m[3]}`));
      return { data, contentType: IMAGE_TYPES[m[3] as ImageExt] };
    } catch {
      return null;
    }
  }
}

export const storage: ImageStorage = new LocalDiskStorage();
