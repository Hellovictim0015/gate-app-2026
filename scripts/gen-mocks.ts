/**
 * Analyses the published PYQs of every branch and stores (a) the pattern analysis and (b) new mock tests that follow it.
 *
 *   npx tsx scripts/gen-mocks.ts [--count 5] [--branch CE] [--dry]
 *
 * Mocks are 65 questions in the real GATE pattern. A question is more likely when its concept repeats across years,
 * when it is recent and when its subject carries many PYQ marks. Existing mocks are kept; new ones are added.
 */
import { randomBytes } from "node:crypto";
import { connect } from "./script-db";
import { pickQuestions, type PoolRow } from "../lib/mock/pick";
import { analyzePool, applySubjectWeights, describeMock, type SubjectDef } from "../lib/mock/analysis";

const args = process.argv.slice(2);
const flag = (n: string) => args.includes(`--${n}`);
const opt = (n: string, d: string) => (args.includes(`--${n}`) ? args[args.indexOf(`--${n}`) + 1] : d);
const COUNT = Number(opt("count", "5"));
const ONLY = opt("branch", "");
const DRY = flag("dry");

(async () => {
  const db = connect();
  const [branches] = await db.query<any[]>(
    `SELECT b.id, b.code FROM branches b WHERE EXISTS (SELECT 1 FROM papers p WHERE p.branchId = b.id AND p.isPublished = 1) ORDER BY b.code`,
  );
  for (const b of branches) {
    if (ONLY && b.code !== ONLY) continue;
    const [rows] = (await db.query<any[]>(
      `SELECT q.id, q.text, q.section, q.type, q.marks, p.year
         FROM questions q JOIN papers p ON p.id = q.paperId
        WHERE p.branchId = ? AND p.isPublished = 1
          AND IF(q.type = 'NAT', q.natMin IS NOT NULL, JSON_LENGTH(q.correctOptions) > 0)`,
      [b.id],
    )) as unknown as [PoolRow[]];
    const [subRows] = await db.query<any[]>(
      `SELECT s.id sid, s.name sname, t.id tid, t.name tname
         FROM courses c JOIN course_sections cs ON cs.courseId = c.id JOIN subjects s ON s.sectionId = cs.id
         LEFT JOIN topics t ON t.subjectId = s.id
        WHERE c.branchId = ? ORDER BY s.\`order\`, t.\`order\``,
      [b.id],
    );
    const subjects = new Map<string, SubjectDef>();
    for (const r of subRows) {
      const s: SubjectDef = subjects.get(r.sid) ?? { id: r.sid, name: r.sname, topics: [] };
      if (r.tid) s.topics.push({ id: r.tid, name: r.tname });
      subjects.set(r.sid, s);
    }
    const subjectList = [...subjects.values()];

    const { analysis, candidates, subjectWeight } = analyzePool(rows, subjectList);
    const weighted = applySubjectWeights(candidates, subjectWeight);
    const typeLine = Object.entries(analysis.typeShare).map(([s, t]) => `${s}:${JSON.stringify(t)}`).join(" ");
    console.log(
      `${b.code}: ${rows.length} keyed PYQs, years ${analysis.years[0]}-${analysis.years[analysis.years.length - 1]}, ` +
        `repeated concepts ${analysis.repeats.repeated}/${analysis.repeats.concepts} (${analysis.repeats.repeatRate}%), ` +
        `subject-tagged ${analysis.taggedPct}% | ${typeLine} | top subject: ${analysis.subjects[0]?.name ?? "-"}`,
    );
    if (DRY) continue;

    await db.query(
      "INSERT INTO pyq_analysis (branchId, data) VALUES (?, ?) ON DUPLICATE KEY UPDATE data = VALUES(data)",
      [b.id, JSON.stringify(analysis)],
    );
    const [[{ n: existing }]] = await db.query<any[]>("SELECT COUNT(*) n FROM mock_tests WHERE branchId = ?", [b.id]);
    let made = 0;
    for (let k = 1; k <= COUNT; k++) {
      let picked;
      try {
        picked = pickQuestions(weighted);
      } catch (e) {
        console.log(`  ${b.code}: skipped - ${(e as Error).message}`);
        break;
      }
      const mockAnalysis = describeMock(picked as any, weighted, subjectList);
      const id = `mock_${randomBytes(16).toString("hex")}`;
      await db.query("INSERT INTO mock_tests (id, branchId, title, questionIds, analysis) VALUES (?, ?, ?, ?, ?)", [
        id,
        b.id,
        `Mock Test ${Number(existing) + k}`,
        JSON.stringify(picked.map((c) => c.id)),
        JSON.stringify(mockAnalysis),
      ]);
      made++;
    }
    console.log(`  ${b.code}: added ${made} mock tests`);
  }
  await db.end();
})();
