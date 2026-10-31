"use client";

import { useState, type ReactNode } from "react";
import { OPTION_KEYS } from "@/lib/scoring";
import { cx } from "./ui";

// Mirrors the question card in screens/05_paper.html and 09_practice.html at phone width.

export function PhoneFrame({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[390px] overflow-hidden rounded-[28px] border-[6px] border-navy bg-bg shadow-sm">
      <div className="bg-surface px-4 py-3 border-b border-line">
        {subtitle && <p className="text-[11px] font-semibold text-muted">{subtitle}</p>}
        <p className="text-[15px] font-extrabold text-ink">{title}</p>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

export function QuestionCard({
  number,
  badges,
  text,
  imageUrl,
  options,
  optionImages,
  correct,
  nat,
  explanation,
}: {
  number: string;
  badges: string[];
  text: string;
  imageUrl?: string | null;
  options: string[];
  /** Figure per option (aligned with `options`); PYQ options can be diagrams. */
  optionImages?: (string | null)[];
  correct: string[];
  nat?: { min: number | null | undefined; max: number | null | undefined } | null;
  explanation?: string | null;
}) {
  const [reveal, setReveal] = useState(false);

  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[13px] font-bold text-ink">{number}</span>
        {badges.map((b) => (
          <span key={b} className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[11px] font-bold text-accent-ink">
            {b}
          </span>
        ))}
      </div>
      <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-ink">{text || <span className="text-muted">Question text…</span>}</p>
      {imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- preview of arbitrary uploaded URL
        <img src={imageUrl} alt="" className="mt-3 max-h-56 w-full rounded-xl border border-line object-contain" />
      )}

      {nat ? (
        <div className="mt-4 flex h-[52px] items-center rounded-xl border border-line px-3.5 text-sm text-muted">
          {reveal ? (
            <span className="font-mono font-bold text-ok-ink">
              {nat.min === nat.max ? nat.min : `${nat.min ?? "?"} to ${nat.max ?? "?"}`}
            </span>
          ) : (
            "Your answer (numerical)"
          )}
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-2">
          {options.map((o, i) => {
            const key = OPTION_KEYS[i];
            const isCorrect = reveal && correct.includes(key);
            const figure = optionImages?.[i];
            return (
              <div
                key={i}
                className={cx(
                  "flex min-h-[52px] items-start gap-3 rounded-xl px-3.5 py-3",
                  isCorrect ? "border-2 border-ok bg-ok-bg" : "border border-line bg-surface",
                )}
              >
                <span className={cx("font-mono text-[13px] font-bold", isCorrect ? "text-ok-ink" : "text-muted")}>({key})</span>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  {(o || !figure) && <span className="text-sm text-ink">{o || <span className="text-muted">Option {key}</span>}</span>}
                  {figure && (
                    // eslint-disable-next-line @next/next/no-img-element -- preview of arbitrary uploaded URL
                    <img src={figure} alt={`Option ${key}`} className="max-h-40 w-full rounded-lg border border-line bg-surface object-contain" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {reveal && explanation && (
        <div className="mt-3 rounded-xl bg-ok-bg px-3.5 py-3 text-sm text-ok-ink">
          <p className="font-bold">Solution</p>
          <p className="mt-1 whitespace-pre-wrap">{explanation}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setReveal((r) => !r)}
        className="mt-4 h-11 w-full rounded-xl bg-ink text-sm font-bold text-white"
      >
        {reveal ? "Hide answer" : "Check answer"}
      </button>
    </div>
  );
}
