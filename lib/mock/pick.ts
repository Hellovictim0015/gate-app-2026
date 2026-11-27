/**
 * Pure selection logic for a GATE-pattern mock test. No database access, so it can be tested
 * directly with the rows of the PYQ pool.
 *
 * Pattern (real paper: 65 questions, 100 marks):
 *   GA   : 5 × 1-mark + 5 × 2-mark   (10 questions, 15 marks)
 *   CORE : 25 × 1-mark + 30 × 2-mark (55 questions, 85 marks)
 * Within each group, MCQ / MSQ / NAT are picked in the same proportion as the PYQ pool.
 *
 * Weightage: questions with near-identical text are grouped into one "concept" cluster (that is how
 * repeats show up across years). A concept asked in more years is more likely to be picked, and so
 * is a recent year. At most one question per concept goes into a mock, so no concept is asked twice.
 *
 * Topic weightage is not used yet: PYQs are not tagged with topics (questions.topicId is empty).
 */

export const MOCK_PATTERN = [
  { section: "GA", marks: 1, count: 5 },
  { section: "GA", marks: 2, count: 5 },
  { section: "CORE", marks: 1, count: 25 },
  { section: "CORE", marks: 2, count: 30 },
] as const;

export const MOCK_QUESTION_COUNT = MOCK_PATTERN.reduce((n, g) => n + g.count, 0); // 65
export const MOCK_TOTAL_MARKS = MOCK_PATTERN.reduce((n, g) => n + g.count * g.marks, 0); // 100

export type PoolRow = {
  id: string;
  text: string;
  section: string;
  type: string;
  marks: number;
  year: number;
};

export type Candidate = PoolRow & { cluster: number; weight: number };

const STOP = new Set([
  "the", "and", "for", "are", "with", "that", "which", "from", "this", "given", "following", "value", "find",
  "what", "will", "its", "their", "has", "have", "where", "when", "then", "there", "than", "into",
]);

export function tokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .split(" ")
      .filter((t) => t.length > 2 && !STOP.has(t)),
  );
}

/** Jaccard similarity of two token sets. */
export function similarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  const [small, big] = a.size <= b.size ? [a, b] : [b, a];
  let inter = 0;
  for (const t of small) if (big.has(t)) inter++;
  return inter / (a.size + b.size - inter);
}

/** Groups the pool into concept clusters and gives each question a weight. */
export function buildCandidates(rows: PoolRow[]): Candidate[] {
  if (rows.length === 0) return [];

  // Union-find over near-duplicate questions.
  const parent = rows.map((_, i) => i);
  const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const sets = rows.map((r) => tokens(r.text));
  for (let i = 0; i < rows.length; i++) {
    if (sets[i].size < 6) continue; // too short to compare safely
    for (let j = i + 1; j < rows.length; j++) {
      if (sets[j].size < 6) continue;
      const lo = Math.min(sets[i].size, sets[j].size);
      const hi = Math.max(sets[i].size, sets[j].size);
      if (lo / hi < 0.5) continue; // sizes too different to be near-duplicates
      if (similarity(sets[i], sets[j]) >= 0.55) parent[find(i)] = find(j);
    }
  }

  // Years each cluster appeared in: a concept asked in 3 different years counts as repeated.
  const clusterYears = new Map<number, Set<number>>();
  rows.forEach((r, i) => {
    const c = find(i);
    if (!clusterYears.has(c)) clusterYears.set(c, new Set());
    clusterYears.get(c)!.add(r.year);
  });

  const years = rows.map((r) => r.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const span = maxYear - minYear || 1;

  return rows.map((r, i) => {
    const c = find(i);
    const repeats = Math.min((clusterYears.get(c)?.size ?? 1) - 1, 4); // years beyond the first
    const recency = (r.year - minYear) / span; // 0 (oldest) … 1 (latest)
    return { ...r, cluster: c, weight: 1 + 2 * repeats + recency };
  });
}

/** Weighted random order without replacement (exponential race: a smaller key is picked earlier). */
function weightedOrder<T extends { weight: number }>(items: T[], rand: () => number): T[] {
  return items
    .map((item) => ({ item, key: -Math.log(rand() || 1e-12) / item.weight }))
    .sort((a, b) => a.key - b.key)
    .map((x) => x.item);
}

function pickFrom(pool: Candidate[], n: number, used: Set<number>, rand: () => number): Candidate[] {
  const out: Candidate[] = [];
  for (const c of weightedOrder(pool, rand)) {
    if (out.length === n) break;
    if (used.has(c.cluster)) continue;
    used.add(c.cluster);
    out.push(c);
  }
  return out;
}

/** Splits n into per-type counts in proportion to the pool's shares (largest remainder). */
export function typeTargets(n: number, share: Record<string, number>): Record<string, number> {
  const types = ["MCQ", "MSQ", "NAT"];
  const total = types.reduce((s, t) => s + (share[t] ?? 0), 0) || 1;
  const raw = types.map((t) => ({ t, exact: (n * (share[t] ?? 0)) / total }));
  const target: Record<string, number> = Object.fromEntries(raw.map((r) => [r.t, Math.floor(r.exact)]));
  let left = n - Object.values(target).reduce((s, v) => s + v, 0);
  for (const r of [...raw].sort((a, b) => b.exact % 1 - a.exact % 1)) {
    if (left-- > 0) target[r.t]++;
  }
  return target;
}

/** Picks the 65 questions for one mock, in paper order (GA first, then CORE). Throws if the pool is too small. */
export function pickQuestions(candidates: Candidate[], rand: () => number = Math.random): Candidate[] {
  const used = new Set<number>();
  const picked: Candidate[] = [];

  for (const group of MOCK_PATTERN) {
    const pool = candidates.filter((c) => c.section === group.section && c.marks === group.marks);
    const sectionPool = candidates.filter((c) => c.section === group.section);

    const share: Record<string, number> = {};
    for (const c of sectionPool) share[c.type] = (share[c.type] ?? 0) + 1;
    const targets = typeTargets(group.count, share);

    const chosen: Candidate[] = [];
    for (const t of ["MCQ", "MSQ", "NAT"]) {
      chosen.push(...pickFrom(pool.filter((c) => c.type === t), targets[t] ?? 0, used, rand));
    }
    // A type ran short: fill the rest from anything left in the group.
    if (chosen.length < group.count) chosen.push(...pickFrom(pool, group.count - chosen.length, used, rand));
    if (chosen.length < group.count) {
      throw new Error(`Not enough different ${group.section} ${group.marks}-mark PYQ questions for a mock yet`);
    }
    picked.push(...chosen);
  }
  return picked;
}
