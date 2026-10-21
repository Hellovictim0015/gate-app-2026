/**
 * Creates the previous-year paper slots (2022–2026) for every branch, as drafts with no questions.
 *   npm run db:papers
 * A year held in two sessions (e.g. CS1/CS2) gets a morning and an afternoon paper.
 * Skips any branch-year that already has a paper, so it's safe to run again.
 */
import { BRANCHES } from "./branch-list";
import { connect, newId } from "./script-db";

const YEARS = [2026, 2025, 2024, 2023, 2022];

// Papers held in two sessions, per the official schedules: session 1 forenoon, session 2 afternoon.
const TWO_SHIFTS: Record<number, string[]> = {
  2022: ["CE", "ME"],
  2023: ["CE"],
  2024: ["CE", "CS"],
  2025: ["CE", "CS"],
  2026: ["CE", "CS"],
};

// First year each paper was held (default: before 2022). RA starts in 2027, so it gets none yet.
const FIRST_YEAR: Record<string, number> = { DA: 2024, RA: 2027 };

async function main() {
  const pool = connect();
  const [rows] = await pool.query("SELECT id, code FROM branches");
  const branchId = new Map((rows as { id: string; code: string }[]).map((b) => [b.code, b.id]));

  let added = 0;
  let skipped = 0;
  for (const year of YEARS) {
    for (const [code] of BRANCHES) {
      const id = branchId.get(code);
      if (!id || year < (FIRST_YEAR[code] ?? 0)) continue;
      const [existing] = await pool.query("SELECT id FROM papers WHERE branchId = ? AND year = ? LIMIT 1", [id, year]);
      if ((existing as unknown[]).length) {
        skipped++;
        continue;
      }
      const shifts = TWO_SHIFTS[year]?.includes(code) ? ["MORNING", "AFTERNOON"] : ["FULL"];
      for (const shift of shifts) {
        await pool.query("INSERT INTO papers SET ?", [{ id: newId(), branchId: id, year, shift }]);
        added++;
      }
    }
  }
  console.log(`✓ ${added} papers added as drafts (${YEARS.at(-1)}–${YEARS[0]}), ${skipped} branch-years already had papers`);
  await pool.end();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
