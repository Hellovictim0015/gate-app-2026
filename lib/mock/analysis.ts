/**
 * Pure PYQ analysis used to shape mock tests. No database access.
 *
 * It answers: which question types are asked most, how marks are split, which concepts repeat across years
 * and which subjects / topics carry the most marks. PYQs are not tagged with topics (questions.topicId is
 * empty), so each text question is matched to a subject and topic of the branch course by keyword overlap.
 * Image-only questions have no text to match, so they stay "untagged"; the analysis reports the coverage.
 */
import { buildCandidates, tokens, type Candidate, type PoolRow } from "./pick";

export type SubjectDef = { id: string; name: string; topics: { id: string; name: string }[] };

export type TaggedCandidate = Candidate & { subjectId: string | null; topicId: string | null };

const GENERIC = new Set([
  "refer", "image", "below", "shown", "figure", "option", "options", "answer", "equal", "number", "data", "case",
  "using", "used", "following", "given", "based", "using", "between", "value", "values", "function", "system",
]);

function keyTokens(text: string): string[] {
  return [...tokens(text)].filter((t) => !GENERIC.has(t));
}

/** Matches questions to subjects/topics by IDF-weighted keyword overlap. Returns subjectId/topicId or null. */
export function tagQuestions(rows: Candidate[], subjects: SubjectDef[]): TaggedCandidate[] {
  // Keyword bag per topic (topic name + subject name), IDF over all topics of the branch.
  type Topic = { id: string; subjectId: string; toks: Set<string>; isGA: boolean };
  const topics: Topic[] = [];
  for (const s of subjects) {
    const isGA = /general aptitude/i.test(s.name);
    const subjectToks = keyTokens(s.name);
    for (const t of s.topics) topics.push({ id: t.id, subjectId: s.id, toks: new Set([...keyTokens(t.name), ...subjectToks.map((x) => x)]), isGA });
  }
  const df = new Map<string, number>();
  for (const t of topics) for (const w of t.toks) df.set(w, (df.get(w) ?? 0) + 1);
  const idf = (w: string) => Math.log(1 + topics.length / (df.get(w) ?? 1));

  return rows.map((r) => {
    const qToks = new Set(keyTokens(r.text));
    if (qToks.size < 4) return { ...r, subjectId: null, topicId: null }; // image/short questions
    const wantGA = r.section === "GA";
    let best: { t: Topic; score: number } | null = null;
    let second = 0;
    for (const t of topics) {
      if (t.isGA !== wantGA) continue;
      let score = 0;
      for (const w of t.toks) if (qToks.has(w)) score += idf(w);
      if (score <= 0) continue;
      score /= Math.sqrt(t.toks.size); // do not favour topics with long names
      if (!best || score > best.score) {
        if (best) second = best.score;
        best = { t, score };
      } else if (score > second) second = score;
    }
    if (!best || best.score < 0.9 || best.score < second * 1.15) return { ...r, subjectId: null, topicId: null };
    return { ...r, subjectId: best.t.subjectId, topicId: best.t.id };
  });
}

export type BranchAnalysis = {
  generatedAt: string;
  poolQuestions: number;
  years: number[];
  sections: Record<string, { questions: number; marks: number }>;
  typeShare: Record<string, Record<string, number>>; // section -> type -> questions
  marksShare: Record<string, number>; // "1" / "2" -> questions
  perYear: { year: number; questions: number; MCQ: number; MSQ: number; NAT: number }[];
  repeats: { concepts: number; repeated: number; repeatRate: number; top: { text: string; years: number[] }[] };
  subjects: { name: string; questions: number; marks: number; sharePct: number }[];
  topics: { subject: string; topic: string; questions: number; marks: number }[];
  taggedPct: number; // share of questions that could be matched to a subject (text questions only)
};

export function analyzePool(
  rows: PoolRow[],
  subjects: SubjectDef[],
): { analysis: BranchAnalysis; candidates: TaggedCandidate[]; subjectWeight: Map<string, number> } {
  const base = buildCandidates(rows);
  const tagged = tagQuestions(base, subjects);

  const sections: BranchAnalysis["sections"] = {};
  const typeShare: BranchAnalysis["typeShare"] = {};
  const marksShare: Record<string, number> = {};
  const perYearMap = new Map<number, { year: number; questions: number; MCQ: number; MSQ: number; NAT: number }>();
  for (const c of tagged) {
    (sections[c.section] ??= { questions: 0, marks: 0 });
    sections[c.section].questions++;
    sections[c.section].marks += c.marks;
    (typeShare[c.section] ??= {});
    typeShare[c.section][c.type] = (typeShare[c.section][c.type] ?? 0) + 1;
    marksShare[String(c.marks)] = (marksShare[String(c.marks)] ?? 0) + 1;
    const y = perYearMap.get(c.year) ?? { year: c.year, questions: 0, MCQ: 0, MSQ: 0, NAT: 0 };
    y.questions++;
    if (c.type === "MCQ" || c.type === "MSQ" || c.type === "NAT") y[c.type]++;
    perYearMap.set(c.year, y);
  }

  // Repeated concepts (clusters asked in 2+ different years).
  const byCluster = new Map<number, TaggedCandidate[]>();
  for (const c of tagged) (byCluster.get(c.cluster) ?? byCluster.set(c.cluster, []).get(c.cluster)!).push(c);
  const repeatedClusters = [...byCluster.values()]
    .map((g) => ({ g, years: [...new Set(g.map((x) => x.year))].sort() }))
    .filter((x) => x.years.length >= 2)
    .sort((a, b) => b.years.length - a.years.length);

  // Subject / topic marks from the tagged questions.
  const subName = new Map(subjects.map((s) => [s.id, s.name]));
  const topName = new Map(subjects.flatMap((s) => s.topics.map((t) => [t.id, { name: t.name, subject: s.name }] as const)));
  const subMarks = new Map<string, { questions: number; marks: number }>();
  const topMarks = new Map<string, { questions: number; marks: number }>();
  let tagCount = 0;
  for (const c of tagged) {
    if (!c.subjectId || !c.topicId) continue;
    tagCount++;
    const s = subMarks.get(c.subjectId) ?? { questions: 0, marks: 0 };
    s.questions++; s.marks += c.marks; subMarks.set(c.subjectId, s);
    const t = topMarks.get(c.topicId) ?? { questions: 0, marks: 0 };
    t.questions++; t.marks += c.marks; topMarks.set(c.topicId, t);
  }
  const totalTaggedMarks = [...subMarks.values()].reduce((n, s) => n + s.marks, 0) || 1;
  const subjectList = [...subMarks.entries()]
    .map(([id, v]) => ({ name: subName.get(id) ?? id, questions: v.questions, marks: v.marks, sharePct: Math.round((v.marks * 1000) / totalTaggedMarks) / 10 }))
    .sort((a, b) => b.marks - a.marks);
  const topicList = [...topMarks.entries()]
    .map(([id, v]) => ({ subject: topName.get(id)?.subject ?? "", topic: topName.get(id)?.name ?? id, ...v }))
    .sort((a, b) => b.marks - a.marks)
    .slice(0, 25);

  // Weight multiplier per subject: subjects that carry more marks than average are favoured in mocks.
  const avgMarks = totalTaggedMarks / Math.max(subMarks.size, 1);
  const subjectWeight = new Map<string, number>();
  for (const [id, v] of subMarks) subjectWeight.set(id, Math.min(3, Math.max(0.6, v.marks / avgMarks)));

  const years = [...new Set(tagged.map((c) => c.year))].sort();
  const analysis: BranchAnalysis = {
    generatedAt: new Date().toISOString(),
    poolQuestions: tagged.length,
    years,
    sections,
    typeShare,
    marksShare,
    perYear: [...perYearMap.values()].sort((a, b) => a.year - b.year),
    repeats: {
      concepts: byCluster.size,
      repeated: repeatedClusters.length,
      repeatRate: Math.round((repeatedClusters.length * 1000) / Math.max(byCluster.size, 1)) / 10,
      top: repeatedClusters.slice(0, 10).map((x) => ({ text: x.g[0].text.replace(/\s+/g, " ").slice(0, 110), years: x.years })),
    },
    subjects: subjectList,
    topics: topicList,
    taggedPct: Math.round((tagCount * 1000) / Math.max(tagged.length, 1)) / 10,
  };
  return { analysis, candidates: tagged, subjectWeight };
}

/** Same weighting as buildCandidates, multiplied by how many marks the question's subject carries in PYQs. */
export function applySubjectWeights(candidates: TaggedCandidate[], subjectWeight: Map<string, number>): TaggedCandidate[] {
  return candidates.map((c) => (c.subjectId ? { ...c, weight: c.weight * (subjectWeight.get(c.subjectId) ?? 1) } : c));
}

export type MockAnalysis = {
  questions: number;
  marks: number;
  typeMix: Record<string, number>;
  marksMix: Record<string, number>;
  repeatedConcepts: number; // questions whose concept appeared in 2+ years
  years: { min: number; max: number };
  subjects: { name: string; marks: number }[];
  taggedPct: number;
};

export function describeMock(picked: TaggedCandidate[], all: TaggedCandidate[], subjects: SubjectDef[]): MockAnalysis {
  const yearsByCluster = new Map<number, Set<number>>();
  for (const c of all) (yearsByCluster.get(c.cluster) ?? yearsByCluster.set(c.cluster, new Set()).get(c.cluster)!).add(c.year);
  const subName = new Map(subjects.map((s) => [s.id, s.name]));
  const typeMix: Record<string, number> = {};
  const marksMix: Record<string, number> = {};
  const subMarks = new Map<string, number>();
  let repeated = 0, tagged = 0;
  for (const c of picked) {
    typeMix[c.type] = (typeMix[c.type] ?? 0) + 1;
    marksMix[String(c.marks)] = (marksMix[String(c.marks)] ?? 0) + 1;
    if ((yearsByCluster.get(c.cluster)?.size ?? 1) >= 2) repeated++;
    if (c.subjectId) {
      tagged++;
      const n = subName.get(c.subjectId) ?? c.subjectId;
      subMarks.set(n, (subMarks.get(n) ?? 0) + c.marks);
    }
  }
  const ys = picked.map((c) => c.year);
  return {
    questions: picked.length,
    marks: picked.reduce((n, c) => n + c.marks, 0),
    typeMix,
    marksMix,
    repeatedConcepts: repeated,
    years: { min: Math.min(...ys), max: Math.max(...ys) },
    subjects: [...subMarks.entries()].map(([name, marks]) => ({ name, marks })).sort((a, b) => b.marks - a.marks),
    taggedPct: Math.round((tagged * 1000) / Math.max(picked.length, 1)) / 10,
  };
}
