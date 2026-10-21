/**
 * Adds the hand-written lessons and practice MCQs in scripts/content/ to every course.
 *   npm run db:content            (validate, then write)
 *   npm run db:content -- --check (validate only)
 * Content is matched by subject and topic name, so one General Aptitude lesson fills the GA topic
 * of all 30 courses. A topic that already has a lesson keeps it; MCQs are added only to topics
 * that have none. Safe to run again.
 */
import { lessonBlocks, practiceMcqInput } from "../lib/validation/content";
import { GA_QUANT } from "./content/ga-quant";
import { GA_REASONING } from "./content/ga-reasoning";
import { GA_VERBAL } from "./content/ga-verbal";
import type { TopicContent } from "./content/types";
import { GA_TOPICS } from "./ga-topics";
import { connect, newId } from "./script-db";

// subject name → topic name → content
const CONTENT: Record<string, Record<string, TopicContent>> = {
  "General Aptitude": { ...GA_VERBAL, ...GA_QUANT, ...GA_REASONING },
};

/** Validates everything up front with the admin's own rules, so a bad item never reaches the database. */
function validate() {
  const out: Record<string, Record<string, { blocks: unknown; mcqs: ReturnType<typeof practiceMcqInput.parse>[] }>> = {};
  for (const [subject, topics] of Object.entries(CONTENT)) {
    out[subject] = {};
    for (const [topic, c] of Object.entries(topics)) {
      const where = `${subject} › ${topic}`;
      const blocks = lessonBlocks.safeParse(c.lesson);
      if (!blocks.success) throw new Error(`${where}: lesson: ${blocks.error.issues[0].message} at ${blocks.error.issues[0].path.join(".")}`);
      const ids = c.lesson.map((b) => b.id);
      if (new Set(ids).size !== ids.length) throw new Error(`${where}: duplicate lesson block ids`);
      const mcqs = c.mcqs.map(([difficulty, text, options, correctOption, explanation, tag], i) => {
        const m = practiceMcqInput.safeParse({ difficulty, order: i + 1, text, options: [...options], correctOption, explanation, tag });
        if (!m.success) throw new Error(`${where}: MCQ ${i + 1}: ${m.error.issues[0].message}`);
        return m.data;
      });
      const texts = mcqs.map((m) => m.text);
      if (new Set(texts).size !== texts.length) throw new Error(`${where}: duplicate MCQ text`);
      out[subject][topic] = { blocks: blocks.data, mcqs };
    }
  }
  // Every General Aptitude topic should have content.
  const missing = GA_TOPICS.flatMap((g) => g.topics).filter((t) => !CONTENT["General Aptitude"][t]);
  if (missing.length) throw new Error(`General Aptitude topics without content: ${missing.join(", ")}`);
  return out;
}

async function main() {
  const content = validate();
  const lessons = Object.values(content).reduce((n, t) => n + Object.keys(t).length, 0);
  const mcqs = Object.values(content).reduce((n, t) => n + Object.values(t).reduce((k, c) => k + c.mcqs.length, 0), 0);
  console.log(`✓ content valid: ${lessons} lessons, ${mcqs} practice MCQs`);
  if (process.argv.includes("--check")) return;

  const pool = connect();
  let lessonsAdded = 0;
  let mcqTopics = 0;
  let mcqsAdded = 0;
  for (const [subject, topics] of Object.entries(content)) {
    const [rows] = await pool.query(
      `SELECT t.id, t.name,
              EXISTS (SELECT 1 FROM lessons l WHERE l.topicId = t.id) AS hasLesson,
              (SELECT COUNT(*) FROM practice_mcqs m WHERE m.topicId = t.id) AS mcqCount
         FROM topics t JOIN subjects s ON s.id = t.subjectId
        WHERE s.name = ? AND t.name IN (?)`,
      [subject, Object.keys(topics)],
    );
    for (const t of rows as { id: string; name: string; hasLesson: number; mcqCount: number }[]) {
      const c = topics[t.name];
      if (!t.hasLesson) {
        await pool.query("INSERT IGNORE INTO lessons (id, topicId, blocks) VALUES (?, ?, ?)", [newId(), t.id, JSON.stringify(c.blocks)]);
        lessonsAdded++;
      }
      if (t.mcqCount === 0 && c.mcqs.length) {
        await pool.query(
          "INSERT INTO practice_mcqs (id, topicId, difficulty, `order`, text, imageUrl, options, correctOption, explanation, tag) VALUES ?",
          [c.mcqs.map((m) => [newId(), t.id, m.difficulty, m.order, m.text, m.imageUrl, JSON.stringify(m.options), m.correctOption, m.explanation, m.tag])],
        );
        mcqTopics++;
        mcqsAdded += c.mcqs.length;
      }
    }
  }
  console.log(`✓ ${lessonsAdded} lessons added; ${mcqsAdded} MCQs added to ${mcqTopics} topics (topics that already had content were left alone)`);
  await pool.end();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
