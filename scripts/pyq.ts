/**
 * Imports transcribed previous-year papers from db/data/pyq/*.json, with their figures cropped from the PDF.
 *   npm run db:pyq -- db/data/pyq/CS_2024_S1.json [more.json …]
 *
 * Each JSON names its branch, year, shift and source PDF (relative to PYQ_DIR, default ../gatepyq) and lists
 * the questions. A figure is [page, x0, y0, x1, y1] in PDF points; scripts/pyq-crop.py renders it with
 * PYQ_PYTHON (default "python", needs PyMuPDF). Where the PDF carries the official key, a question has an
 * `answer`: "B" or "A,C" for MCQ/MSQ, [min, max] for NAT. Without it the question arrives unanswered and the
 * paper stays a draft (it can't be published until every answer is filled in).
 * Re-running replaces the paper's questions; a published paper or one with attempts is left alone.
 */
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { connect, newId } from "./script-db";

type Fig = [page: number, x0: number, y0: number, x1: number, y1: number];
interface PyqQuestion {
  n: number;
  type: "MCQ" | "MSQ" | "NAT";
  text: string;
  /** One rectangle, or several that are stacked (a question that runs over a page break). */
  fig?: Fig | Fig[];
  options?: string[];
  optionFigs?: (Fig | Fig[] | null)[];
  answer?: string | [min: number, max: number];
  /** Set for papers whose layout differs from the usual 65 (e.g. GE has 84). */
  marks?: number;
  section?: "GA" | "CORE";
}
interface PyqPaper {
  branch: string;
  year: number;
  shift: "FULL" | "MORNING" | "AFTERNOON";
  pdf: string;
  /** Defaults to 65. GE papers carry 84 questions (Q47–65 and Q66–84 are alternative sections). */
  totalQuestions?: number;
  questions: PyqQuestion[];
}

const PYQ_DIR = path.resolve(process.env.PYQ_DIR ?? "../gatepyq");
const PYTHON = process.env.PYQ_PYTHON ?? "python";
const PUBLIC_PATH = process.env.UPLOAD_PUBLIC_PATH ?? "/uploads";
const UPLOADS = path.join(process.cwd(), "storage", "uploads");

// GATE layout since 2016: GA 1–5 (1 mark), GA 6–10 (2), core 11–35 (1), core 36–65 (2).
const section = (n: number) => (n <= 10 ? "GA" : "CORE");
const marks = (n: number) => (n <= 5 || (n > 10 && n <= 35) ? 1 : 2);

function check(p: PyqPaper) {
  const seen = new Set<number>();
  for (const q of p.questions) {
    const at = `${p.branch} ${p.year} Q${q.n}`;
    if (!Number.isInteger(q.n) || q.n < 1 || q.n > (p.totalQuestions ?? 65) || seen.has(q.n)) throw new Error(`${at}: bad or repeated number`);
    seen.add(q.n);
    if (!q.text?.trim()) throw new Error(`${at}: no text`);
    const opts = q.options ?? [];
    if (q.type === "NAT") {
      if (opts.length || q.optionFigs) throw new Error(`${at}: NAT has no options`);
      if (q.answer !== undefined && !(Array.isArray(q.answer) && q.answer.length === 2 && q.answer[0] <= q.answer[1])) {
        throw new Error(`${at}: NAT answer must be [min, max]`);
      }
    } else {
      if (opts.length !== 4) throw new Error(`${at}: needs 4 options`);
      if (opts.some((o, i) => !o.trim() && !q.optionFigs?.[i])) throw new Error(`${at}: an option has no text or figure`);
      if (q.answer !== undefined) {
        const keys = typeof q.answer === "string" ? q.answer.split(",") : [];
        if (!keys.length || keys.some((k) => !"ABCD".includes(k) || k.length !== 1) || (q.type === "MCQ" && keys.length !== 1)) {
          throw new Error(`${at}: bad answer ${JSON.stringify(q.answer)}`);
        }
      }
    }
  }
}

/** Crops every figure; returns name → public URL. Names are stable per paper, so a re-import overwrites in place. */
function cropFigures(p: PyqPaper) {
  const specs: Record<string, Fig | Fig[]> = {};
  for (const q of p.questions) {
    if (q.fig) specs[`q${q.n}`] = q.fig;
    q.optionFigs?.forEach((f, i) => f && (specs[`q${q.n}${"abcd"[i]}`] = f));
  }
  const urls = new Map<string, string>();
  if (!Object.keys(specs).length) return urls;

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pyq-"));
  try {
    const run = spawnSync(PYTHON, ["-I", path.join("scripts", "pyq-crop.py"), path.join(PYQ_DIR, p.pdf), tmp], {
      input: JSON.stringify(specs),
      encoding: "utf8",
    });
    if (run.status !== 0) throw new Error(`pyq-crop.py failed: ${run.stderr || run.error?.message}`);
    const month = new Date().toISOString().slice(0, 7);
    fs.mkdirSync(path.join(UPLOADS, month), { recursive: true });
    for (const name of Object.keys(specs)) {
      const file = createHash("sha1").update(`pyq:${p.branch}:${p.year}:${p.shift}:${name}`).digest("hex").slice(0, 24) + ".png";
      fs.copyFileSync(path.join(tmp, `${name}.png`), path.join(UPLOADS, month, file));
      urls.set(name, `${PUBLIC_PATH}/${month}/${file}`);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return urls;
}

/** Deletes the paper's old figures that the new import no longer uses (e.g. cropped in an earlier month). */
function removeStale(oldUrls: string[], keep: Set<string>) {
  for (const url of oldUrls) {
    if (keep.has(url) || !url.startsWith(`${PUBLIC_PATH}/`)) continue;
    const m = /^(\d{4}-\d{2})\/([a-f0-9]{24})\.png$/.exec(url.slice(PUBLIC_PATH.length + 1));
    if (m) fs.rmSync(path.join(UPLOADS, m[1], `${m[2]}.png`), { force: true });
  }
}

async function main() {
  const files = process.argv.slice(2);
  if (!files.length) throw new Error("Usage: npm run db:pyq -- db/data/pyq/<PAPER>.json [...]");
  const pool = connect();

  for (const file of files) {
    const p = JSON.parse(fs.readFileSync(file, "utf8")) as PyqPaper;
    check(p);
    const label = `${p.branch} ${p.year}${p.shift === "FULL" ? "" : ` ${p.shift.toLowerCase()}`}`;

    const [[branch]] = (await pool.query("SELECT id FROM branches WHERE code = ?", [p.branch])) as unknown as [{ id: string }[]];
    if (!branch) throw new Error(`${label}: no branch ${p.branch}`);
    const [others] = (await pool.query("SELECT id, shift, isPublished FROM papers WHERE branchId = ? AND year = ?", [
      branch.id,
      p.year,
    ])) as unknown as [{ id: string; shift: string; isPublished: number }[]];
    let paper = others.find((o) => o.shift === p.shift);
    if (!paper) {
      // Same rule as the admin form: a year is either one FULL paper or morning/afternoon papers.
      if (others.some((o) => (o.shift === "FULL") !== (p.shift === "FULL"))) {
        throw new Error(`${label}: the year already has papers with a different shift layout`);
      }
      paper = { id: newId(), shift: p.shift, isPublished: 0 };
      await pool.query("INSERT INTO papers SET ?", [{ id: paper.id, branchId: branch.id, year: p.year, shift: p.shift }]);
    }
    if (p.totalQuestions) await pool.query("UPDATE papers SET totalQuestions = ? WHERE id = ?", [p.totalQuestions, paper.id]);
    if (paper.isPublished) {
      console.log(`- ${label}: published, skipped`);
      continue;
    }
    const [[{ attempts }]] = (await pool.query("SELECT COUNT(*) AS attempts FROM attempts WHERE paperId = ?", [
      paper.id,
    ])) as unknown as [{ attempts: number }[]];
    if (attempts) {
      console.log(`- ${label}: has ${attempts} attempts, skipped`);
      continue;
    }

    const [old] = (await pool.query("SELECT imageUrl, optionImages FROM questions WHERE paperId = ?", [paper.id])) as unknown as [
      { imageUrl: string | null; optionImages: (string | null)[] | null }[],
    ];
    const urls = cropFigures(p);
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      await conn.query("DELETE FROM questions WHERE paperId = ?", [paper.id]);
      for (const q of p.questions) {
        const optionImages = q.optionFigs?.some(Boolean)
          ? (q.options ?? []).map((_, i) => (q.optionFigs?.[i] ? urls.get(`q${q.n}${"abcd"[i]}`)! : null))
          : null;
        await conn.query("INSERT INTO questions SET ?", [
          {
            id: newId(),
            paperId: paper.id,
            number: q.n,
            section: q.section ?? section(q.n),
            type: q.type,
            marks: q.marks ?? marks(q.n),
            negativeMarks: q.type === "MCQ" ? (q.marks ?? marks(q.n)) / 3 : 0,
            text: q.text.trim(),
            imageUrl: q.fig ? urls.get(`q${q.n}`)! : null,
            options: JSON.stringify((q.options ?? []).map((o) => o.trim())),
            optionImages: optionImages && JSON.stringify(optionImages),
            correctOptions: JSON.stringify(typeof q.answer === "string" ? q.answer.split(",") : []),
            natMin: Array.isArray(q.answer) ? q.answer[0] : null,
            natMax: Array.isArray(q.answer) ? q.answer[1] : null,
          },
        ]);
      }
      await conn.commit();
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
    removeStale(
      old.flatMap((q) => [q.imageUrl, ...(q.optionImages ?? [])]).filter((u): u is string => !!u),
      new Set(urls.values()),
    );
    const answered = p.questions.filter((q) => q.answer !== undefined).length;
    console.log(`✓ ${label}: ${p.questions.length} questions, ${urls.size} figures, ${answered} answers`);
  }
  await pool.end();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
