/**
 * Development seed. Safe to run more than once (skips rows that already exist).
 *   npm run db:migrate && npm run db:seed
 *
 * Everything marked [Sample] is placeholder content, not a real GATE question.
 */
import bcrypt from "bcryptjs";
import type { z } from "zod";
import type { RowDataPacket } from "mysql2/promise";
import { lessonBlocks, practiceMcqInput, questionInput } from "../lib/validation/content";
import { connect, newId } from "./script-db";
import { BRANCHES, upsertBranches } from "./branch-list";
import { GA_TOPICS } from "./ga-topics";
import { GA_QUANT } from "./content/ga-quant";

const pool = connect();


// ME GATE 2027 course (screens/06_prep_course.html).
const ME_SECTIONS: { name: string; subjects: string[] }[] = [
  { name: "Aptitude & Engineering Maths", subjects: ["General Aptitude", "Engineering Mathematics"] },
  {
    name: "Applied Mechanics & Design",
    subjects: ["Engineering Mechanics", "Mechanics of Materials", "Theory of Machines", "Vibrations", "Machine Design"],
  },
  {
    name: "Fluid & Thermal Sciences",
    subjects: ["Fluid Mechanics", "Heat Transfer", "Thermodynamics", "Applications: Power, IC Engines, RAC, Turbomachinery"],
  },
  {
    name: "Materials, Manufacturing & IE",
    subjects: [
      "Engineering Materials",
      "Casting, Forming & Joining",
      "Machining & Machine Tools",
      "Metrology & Inspection",
      "Computer Integrated Manufacturing",
      "Production Planning & Control",
      "Inventory Control",
      "Operations Research",
    ],
  },
];

// Lesson for "Ratios & percentages" (screens/08_lesson.html).
const RATIO_LESSON = lessonBlocks.parse(GA_QUANT["Ratios & percentages"].lesson);
const S = "[Sample] ";
const RATIO_MCQS = GA_QUANT["Ratios & percentages"].mcqs;

type Q = z.input<typeof questionInput> & { topic?: string };
const SAMPLE_PAPER_QUESTIONS: Q[] = [
  {
    number: 1, section: "GA", type: "MCQ", marks: 1,
    text: `${S}Select the word that is closest in meaning to “candid”.`,
    options: ["Frank", "Secretive", "Cautious", "Bitter"], correctOptions: ["A"],
    solution: "“Candid” means open and honest, so (A) Frank is the closest match.",
    topic: "Vocabulary: words, idioms, phrases",
  },
  {
    number: 2, section: "GA", type: "MCQ", marks: 1,
    text: `${S}A price rises by 25% and then falls by 20%. The net change in price is`,
    options: ["5% increase", "No change", "5% decrease", "1% decrease"], correctOptions: ["B"],
    solution: "25 − 20 + (25 × −20)/100 = 0.",
    topic: "Ratios & percentages",
  },
  {
    number: 6, section: "GA", type: "NAT", marks: 2,
    text: `${S}If 3 pens cost ₹45, the cost of 7 pens (in ₹) is ______.`,
    natMin: 105, natMax: 105,
    solution: "One pen costs 15, so 7 pens cost 105.",
    topic: "Ratios & percentages",
  },
  {
    number: 11, section: "CORE", type: "MCQ", marks: 1,
    text: `${S}The SI unit of dynamic viscosity is`,
    options: ["Pa·s", "m²/s", "N/m", "kg/m³"], correctOptions: ["A"],
    solution: "Dynamic viscosity = shear stress / velocity gradient, in Pa·s.",
  },
  {
    number: 12, section: "CORE", type: "MSQ", marks: 1,
    text: `${S}Which of the following are intensive properties?`,
    options: ["Temperature", "Volume", "Pressure", "Internal energy"], correctOptions: ["A", "C"],
    solution: "Temperature and pressure do not depend on the amount of matter.",
  },
  {
    number: 36, section: "CORE", type: "NAT", marks: 2,
    text: `${S}A cantilever beam of length 2 m carries a point load of 5 kN at its free end. The maximum bending moment in the beam (in kN·m) is ______.`,
    natMin: 10, natMax: 10,
    solution: "Maximum moment is at the fixed end: 5 kN × 2 m = 10 kN·m.",
  },
];

type Row = RowDataPacket & { id: string };

/** Returns the id of the row matching `where`, inserting `values` first if there is none. */
async function idOf(table: string, where: Record<string, unknown>, values: Record<string, unknown> = {}) {
  const keys = Object.keys(where);
  const [rows] = await pool.query<Row[]>(
    `SELECT id FROM ${table} WHERE ${keys.map((k) => `\`${k}\` = ?`).join(" AND ")} LIMIT 1`,
    keys.map((k) => where[k]),
  );
  if (rows[0]) return rows[0].id;
  const id = newId();
  await pool.query(`INSERT INTO ${table} SET ?`, [{ id, ...where, ...values }]);
  return id;
}

async function main() {
  await upsertBranches(pool);
  const meId = await idOf("branches", { code: "ME" });
  console.log(`✓ ${BRANCHES.length} branches`);

  // ME 2027 course → sections → subjects
  const courseId = await idOf("courses", { branchId: meId, examYear: 2027 }, { title: "GATE 2027 Mechanical", isPublished: true });
  const subjectIds = new Map<string, string>();
  for (const [si, s] of ME_SECTIONS.entries()) {
    const sectionId = await idOf("course_sections", { courseId, name: s.name }, { order: si + 1 });
    for (const [ji, name] of s.subjects.entries()) {
      subjectIds.set(name, await idOf("subjects", { sectionId, name }, { order: ji + 1 }));
    }
  }
  console.log(`✓ ME 2027 course: ${ME_SECTIONS.length} sections, ${subjectIds.size} subjects`);

  // General Aptitude topics
  const gaId = subjectIds.get("General Aptitude")!;
  const topicIds = new Map<string, string>();
  let order = 0;
  for (const g of GA_TOPICS) {
    for (const name of g.topics) {
      order += 1;
      topicIds.set(name, await idOf("topics", { subjectId: gaId, name }, { group: g.group, order, isPublished: true }));
    }
  }
  console.log(`✓ ${topicIds.size} General Aptitude topics`);

  // Ratios & percentages: lesson + practice MCQs
  const ratioId = topicIds.get("Ratios & percentages")!;
  await pool.query("INSERT IGNORE INTO lessons (id, topicId, blocks) VALUES (?, ?, ?)", [
    newId(),
    ratioId,
    JSON.stringify(RATIO_LESSON),
  ]);
  const [[{ n }]] = await pool.query<(RowDataPacket & { n: number })[]>(
    "SELECT COUNT(*) AS n FROM practice_mcqs WHERE topicId = ?",
    [ratioId],
  );
  if (n === 0) {
    for (const [i, [difficulty, text, options, correctOption, explanation, tag]] of RATIO_MCQS.entries()) {
      const m = practiceMcqInput.parse({ difficulty, order: i + 1, text: S + text, options: [...options], correctOption, explanation, tag });
      await pool.query("INSERT INTO practice_mcqs SET ?", [
        { id: newId(), topicId: ratioId, ...m, options: JSON.stringify(m.options) },
      ]);
    }
  }
  console.log(`✓ Lesson + ${RATIO_MCQS.length} practice MCQs for "Ratios & percentages"`);

  // ME papers 2017–2026 with a few sample questions each
  for (let year = 2017; year <= 2026; year++) {
    const paperId = await idOf("papers", { branchId: meId, year, shift: "FULL" }, { isPublished: true });
    for (const { topic, ...raw } of SAMPLE_PAPER_QUESTIONS) {
      const q = questionInput.parse(raw);
      await pool.query("INSERT IGNORE INTO questions SET ?", [
        {
          id: newId(),
          paperId,
          ...q,
          options: JSON.stringify(q.options),
          correctOptions: JSON.stringify(q.correctOptions),
          topicId: topic ? (topicIds.get(topic) ?? null) : null,
        },
      ]);
    }
  }
  console.log(`✓ ME papers 2017–2026 with ${SAMPLE_PAPER_QUESTIONS.length} sample questions each`);

  // First admin
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    await pool.query("INSERT IGNORE INTO admin_users (id, email, name, passwordHash) VALUES (?, ?, ?, ?)", [
      newId(),
      email,
      "Admin",
      await bcrypt.hash(password, 12),
    ]);
    console.log(`✓ Admin ${email}`);
  } else {
    console.log("· Skipped admin (set ADMIN_EMAIL and ADMIN_PASSWORD, or run npm run admin:create)");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
