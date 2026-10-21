// Shapes of the hand-written course content in scripts/content/*. Validated on load by scripts/content.ts.

export type Difficulty = "EASY" | "MEDIUM" | "HARD";
export type OptionKey = "A" | "B" | "C" | "D";

/** [difficulty, question, options, correct option, explanation, tag] */
export type Mcq = readonly [Difficulty, string, readonly string[], OptionKey, string, string];

export type Block =
  | { id: string; type: "text"; heading?: string; body: string }
  | { id: string; type: "formula"; label?: string; expression: string; note?: string }
  | { id: string; type: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { id: string; type: "image"; url: string; alt: string; caption?: string }
  | { id: string; type: "example"; title?: string; question: string; steps: string[]; answer: string }
  | { id: string; type: "callout"; variant: "tip" | "trap" | "note"; title?: string; body: string };

export interface TopicContent {
  lesson: Block[];
  mcqs: readonly Mcq[];
}
