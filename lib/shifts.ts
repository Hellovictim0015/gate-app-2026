// Paper shifts. Safe to import from client components.

export const PAPER_SHIFTS = ["FULL", "MORNING", "AFTERNOON"] as const;
export type PaperShift = (typeof PAPER_SHIFTS)[number];

export const SHIFT_NAMES: Record<PaperShift, string> = {
  FULL: "Single shift",
  MORNING: "Morning",
  AFTERNOON: "Afternoon",
};

/** "ME 2027", "ME 2027 · Morning". */
export const paperLabel = (branchCode: string, year: number, shift: PaperShift) =>
  `${branchCode} ${year}${shift === "FULL" ? "" : ` · ${SHIFT_NAMES[shift]}`}`;
