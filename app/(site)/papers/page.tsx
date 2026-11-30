import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "../_components/info-page";
import { PAPERS } from "../_components/papers";

export const metadata: Metadata = {
  title: { absolute: "GATE previous year papers (PYQ) — GateX" },
  description: "Previous year papers for all 30 GATE papers, with answers and solutions, in the GateX app.",
  alternates: { canonical: "/papers" },
  robots: { index: true, follow: true },
};

export default function PapersPage() {
  return (
    <InfoPage kicker="ALL 30 GATE PAPERS" title="GATE previous year papers for every branch">
      <p>
        GateX has previous year papers for all 30 GATE papers. Pick your branch in the app, open any year and shift, and solve the full
        65-question paper with the answer key, marks and negative marking handled for you.
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PAPERS.map(([code, name]) => (
          <Link
            key={code}
            href={`/papers/${code.toLowerCase()}`}
            className="flex h-14 items-center gap-3 rounded-2xl border-2 border-dotted border-accent bg-surface px-4 text-[15px] font-semibold transition-colors hover:bg-accent-soft"
          >
            <span className="font-mono font-bold text-accent-ink">{code}</span>
            <span className="text-ink-2">{name}</span>
          </Link>
        ))}
      </div>
      <p>
        Papers and mock tests of a branch are free to browse. To open and attempt them you buy that branch&apos;s course in the app.
      </p>
    </InfoPage>
  );
}
