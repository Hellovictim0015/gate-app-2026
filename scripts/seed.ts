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

const pool = connect();

// All 30 GATE papers. Order follows the Home screen design, then the rest alphabetically.
const BRANCHES: [code: string, name: string][] = [
  ["ME", "Mechanical Engineering"],
  ["CE", "Civil Engineering"],
  ["CS", "Computer Science & Information Technology"],
  ["EE", "Electrical Engineering"],
  ["EC", "Electronics & Communication Engineering"],
  ["CH", "Chemical Engineering"],
  ["IN", "Instrumentation Engineering"],
  ["PI", "Production & Industrial Engineering"],
  ["DA", "Data Science & Artificial Intelligence"],
  ["AE", "Aerospace Engineering"],
  ["BT", "Biotechnology"],
  ["MT", "Metallurgical Engineering"],
  ["XE", "Engineering Sciences"],
  ["PE", "Petroleum Engineering"],
  ["AG", "Agricultural Engineering"],
  ["AR", "Architecture & Planning"],
  ["BM", "Biomedical Engineering"],
  ["CY", "Chemistry"],
  ["ES", "Environmental Science & Engineering"],
  ["EY", "Ecology & Evolution"],
  ["GE", "Geomatics Engineering"],
  ["GG", "Geology & Geophysics"],
  ["MA", "Mathematics"],
  ["MN", "Mining Engineering"],
  ["NM", "Naval Architecture & Marine Engineering"],
  ["PH", "Physics"],
  ["ST", "Statistics"],
  ["TF", "Textile Engineering & Fibre Science"],
  ["XH", "Humanities & Social Sciences"],
  ["XL", "Life Sciences"],
];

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

// General Aptitude topics (screens/07_subject.html).
const GA_TOPICS: { group: string; topics: string[] }[] = [
  {
    group: "Verbal Aptitude",
    topics: ["Grammar & sentence completion", "Vocabulary: words, idioms, phrases", "Reading comprehension", "Narrative sequencing"],
  },
  {
    group: "Quantitative Aptitude",
    topics: [
      "Data interpretation: graphs & tables",
      "Ratios & percentages",
      "Powers, exponents & logarithms",
      "Permutations & combinations",
      "Series",
      "Mensuration & geometry",
      "Statistics & probability",
    ],
  },
  { group: "Analytical Aptitude", topics: ["Deduction & induction", "Analogy", "Numerical relations & reasoning"] },
  {
    group: "Spatial Aptitude",
    topics: ["Transformations: rotate, mirror, scale", "Assembling & grouping shapes", "Paper folding, cutting & patterns"],
  },
];

// Lesson for "Ratios & percentages" (screens/08_lesson.html).
const RATIO_LESSON = lessonBlocks.parse([
  {
    id: "concept",
    type: "text",
    heading: "A percentage is just a ratio out of 100",
    body: "25% means 25 parts out of every 100, which is the same as 1/4. Learn the common fractions by heart and most GATE percentage questions become mental maths.",
  },
  {
    id: "fractions",
    type: "table",
    caption: "Fractions to know by heart",
    headers: ["Fraction", "Percent"],
    rows: [
      ["1/2", "50%"],
      ["1/3", "33.33%"],
      ["1/4", "25%"],
      ["1/5", "20%"],
      ["1/6", "16.67%"],
      ["1/8", "12.5%"],
    ],
  },
  {
    id: "see-it",
    type: "image",
    url: "/seed/percent-grid.svg",
    alt: "A 10 by 10 grid with 25 squares shaded",
    caption: "25 shaded squares out of 100 = 25% = 1/4 of the whole.",
  },
  {
    id: "trap",
    type: "callout",
    variant: "trap",
    title: "+20% and then −20% does not bring you back to 100",
    body: "100 → +20 → 120 → −24 → 96. The 20% cut is taken on 120, not on 100, so it removes 24. Net result: 96, a 4% fall.",
  },
  {
    id: "formula",
    type: "formula",
    label: "Successive change of a% then b%",
    expression: "Net % = a + b + (a × b) / 100",
    note: "Use a negative sign for a decrease. For +20 then −20: 20 − 20 − 400/100 = −4%.",
  },
  {
    id: "example",
    type: "example",
    title: "Worked example",
    question: "A price rises by 25% and then falls by 20%. What is the net change?",
    steps: [
      "Write the changes with signs: a = +25, b = −20.",
      "Net % = 25 + (−20) + (25 × −20) / 100 = 25 − 20 − 5.",
      "Net % = 0, so the price ends exactly where it started.",
    ],
    answer: "No change (0%). Check: 100 → 125 → 100.",
  },
]);

const S = "[Sample] ";
const RATIO_MCQS = [
  ["EASY", "25% written as a fraction is", ["1/3", "1/4", "2/5", "1/5"], "B", "25/100 = 1/4.", "Fraction ↔ percent"],
  ["EASY", "12.5% of 640 is", ["64", "72", "80", "96"], "C", "12.5% = 1/8, and 640 / 8 = 80.", "Fraction ↔ percent"],
  ["EASY", "₹64 is split in the ratio 3 : 5. The larger share is", ["₹24", "₹36", "₹40", "₹48"], "C", "5/8 × 64 = 40.", "Mixtures & ratio splits"],
  ["EASY", "An item bought for ₹200 is sold for ₹250. The profit is", ["20%", "25%", "50%", "30%"], "B", "Profit 50 on cost 200 = 25%.", "Profit, loss & discount"],
  ["EASY", "20 is what percent of 80?", ["20%", "25%", "40%", "16%"], "B", "20 / 80 = 1/4 = 25%.", "Fraction ↔ percent"],
  ["MEDIUM", "A shirt's price is first increased by 10% and then decreased by 10%. The net change is", ["No change", "1% decrease", "1% increase", "2% decrease"], "B", "Net % = 10 + (−10) + (10 × −10)/100 = −1. On ₹100: 100 → 110 → 99.", "Successive % change"],
  ["MEDIUM", "Two successive increases of 20% equal a single increase of", ["40%", "42%", "44%", "48%"], "C", "20 + 20 + (20 × 20)/100 = 44%.", "Successive % change"],
  ["MEDIUM", "Marked price ₹500, discount 20%, profit still 25%. The cost price is", ["₹300", "₹320", "₹340", "₹375"], "B", "Selling price = 400. Cost = 400 / 1.25 = 320.", "Profit, loss & discount"],
  ["MEDIUM", "A earns 25% more than B. B earns what percent less than A?", ["25%", "20%", "22.5%", "15%"], "B", "If B = 100, A = 125. Difference 25 on base 125 = 20%.", "Fraction ↔ percent"],
  ["MEDIUM", "40 L of milk and water is in the ratio 3 : 1. How much water must be added to make it 3 : 2?", ["5 L", "8 L", "10 L", "12 L"], "C", "Milk 30 L, water 10 L. For 3 : 2 water must be 20 L, so add 10 L.", "Mixtures & ratio splits"],
  ["HARD", "A population rises 10%, then 20%, then falls 25%. The net change is", ["No change", "1% decrease", "5% increase", "2% decrease"], "B", "1.1 × 1.2 × 0.75 = 0.99, a 1% decrease.", "Successive % change"],
  ["HARD", "A shopkeeper uses a 900 g weight for 1 kg and sells at cost price. His profit is", ["10%", "11.11%", "9.09%", "12.5%"], "B", "He gains 100 g on every 900 g: 100/900 = 11.11%.", "Profit, loss & discount"],
  ["HARD", "Price rises 25%. By how much must consumption fall to keep spending the same?", ["25%", "20%", "15%", "33.33%"], "B", "New consumption = 1/1.25 = 0.8 of old, a 20% fall.", "Successive % change"],
] as const;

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
  // Branches (name and order kept in sync with the list above)
  for (const [i, [code, name]] of BRANCHES.entries()) {
    await pool.query(
      "INSERT INTO branches (id, code, name, `order`) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE name = VALUES(name), `order` = VALUES(`order`)",
      [newId(), code, name, i + 1],
    );
  }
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
