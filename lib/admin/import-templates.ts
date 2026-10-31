// Downloadable import templates. Column reference is in docs/import.md.

export const QUESTION_COLUMNS = [
  "number",
  "section",
  "type",
  "marks",
  "negative_marks",
  "text",
  "option_a",
  "option_b",
  "option_c",
  "option_d",
  "correct",
  "nat_min",
  "nat_max",
  "solution",
  "image_url",
  "option_a_image",
  "option_b_image",
  "option_c_image",
  "option_d_image",
  "topic",
] as const;

export const PRACTICE_COLUMNS = [
  "difficulty",
  "order",
  "text",
  "option_a",
  "option_b",
  "option_c",
  "option_d",
  "correct",
  "explanation",
  "tag",
  "image_url",
] as const;

export const QUESTION_SAMPLES: Record<(typeof QUESTION_COLUMNS)[number], string | number>[] = [
  {
    number: 1, section: "GA", type: "MCQ", marks: 1, negative_marks: "",
    text: "Select the word that is closest in meaning to “candid”.",
    option_a: "Frank", option_b: "Secretive", option_c: "Cautious", option_d: "Bitter",
    correct: "A", nat_min: "", nat_max: "", solution: "Candid means open and honest.", image_url: "", option_a_image: "", option_b_image: "", option_c_image: "", option_d_image: "",
    topic: "Vocabulary: words, idioms, phrases",
  },
  {
    number: 12, section: "CORE", type: "MSQ", marks: 1, negative_marks: "",
    text: "Which of the following are intensive properties?",
    option_a: "Temperature", option_b: "Volume", option_c: "Pressure", option_d: "Internal energy",
    correct: "A;C", nat_min: "", nat_max: "", solution: "They do not depend on the amount of matter.", image_url: "", option_a_image: "", option_b_image: "", option_c_image: "", option_d_image: "", topic: "",
  },
  {
    number: 36, section: "CORE", type: "NAT", marks: 2, negative_marks: "",
    text: "A cantilever of length 2 m carries 5 kN at its free end. The maximum bending moment (kN·m) is ______.",
    option_a: "", option_b: "", option_c: "", option_d: "",
    correct: "", nat_min: 9.9, nat_max: 10.1, solution: "5 × 2 = 10 kN·m at the fixed end.", image_url: "", option_a_image: "", option_b_image: "", option_c_image: "", option_d_image: "", topic: "",
  },
];

export const PRACTICE_SAMPLES: Record<(typeof PRACTICE_COLUMNS)[number], string | number>[] = [
  {
    difficulty: "EASY", order: 1, text: "25% written as a fraction is",
    option_a: "1/3", option_b: "1/4", option_c: "2/5", option_d: "1/5",
    correct: "B", explanation: "25/100 = 1/4.", tag: "Fraction ↔ percent", image_url: "",
  },
  {
    difficulty: "MEDIUM", order: 2,
    text: "A price is increased by 10% and then decreased by 10%. The net change is",
    option_a: "No change", option_b: "1% decrease", option_c: "1% increase", option_d: "2% decrease",
    correct: "B", explanation: "10 − 10 − 100/100 = −1%.", tag: "Successive % change", image_url: "",
  },
];
