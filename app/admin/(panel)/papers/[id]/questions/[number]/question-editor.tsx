"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { ActionState } from "@/lib/admin/action-state";
import { saveQuestion } from "@/lib/admin/actions/questions";
import { OPTION_KEYS } from "@/lib/scoring";
import { FormMessage } from "@/components/admin/forms";
import { ImageUpload, InlineImageUpload } from "@/components/admin/image-upload";
import { PhoneFrame, QuestionCard } from "@/components/admin/question-preview";
import { Card, Field, btn, cx, inputCls, textareaCls } from "@/components/admin/ui";

type Section = "GA" | "CORE";
type QType = "MCQ" | "MSQ" | "NAT";

type Initial = {
  number: number;
  section: Section;
  type: QType;
  marks: 1 | 2;
  negativeMarks: number;
  text: string;
  imageUrl: string | null;
  options: string[];
  optionImages: (string | null)[] | null;
  correctOptions: string[];
  natMin: number | null;
  natMax: number | null;
  solution: string | null;
  topicId: string | null;
};

/** GATE layout: Q1–5 GA 1 mark, Q6–10 GA 2 marks, Q11–35 core 1 mark, Q36–65 core 2 marks. */
const gateDefaults = (n: number): { section: Section; marks: 1 | 2 } =>
  n <= 10 ? { section: "GA", marks: n <= 5 ? 1 : 2 } : { section: "CORE", marks: n <= 35 ? 1 : 2 };

const toNum = (s: string) => (s.trim() === "" ? null : Number(s));
const fmtNeg = (n: number) => (Math.abs(n - 1 / 3) < 1e-6 ? "−1/3" : Math.abs(n - 2 / 3) < 1e-6 ? "−2/3" : `−${n}`);

export function QuestionEditor({
  paperId,
  number,
  totalQuestions,
  branchName,
  paperLabel,
  nextHref,
  topics,
  initial,
}: {
  paperId: string;
  number: number;
  totalQuestions: number;
  branchName: string;
  paperLabel: string;
  nextHref: string | null;
  topics: { id: string; label: string }[];
  initial: Initial | null;
}) {
  const router = useRouter();
  const d = gateDefaults(number);
  const [num, setNum] = useState(String(initial?.number ?? number));
  const [section, setSection] = useState<Section>(initial?.section ?? d.section);
  const [type, setType] = useState<QType>(initial?.type ?? "MCQ");
  const [marks, setMarks] = useState<1 | 2>(initial?.marks ?? d.marks);
  const [negOverride, setNegOverride] = useState(initial && initial.type === "MCQ" && Math.abs(initial.negativeMarks - initial.marks / 3) > 1e-6 ? String(initial.negativeMarks) : "");
  const [text, setText] = useState(initial?.text ?? "");
  const [imageUrl, setImageUrl] = useState<string | null>(initial?.imageUrl ?? null);
  const [options, setOptions] = useState<string[]>(initial?.options.length ? initial.options : ["", "", "", ""]);
  // Kept the same length as `options`; null where an option has no figure.
  const [optionImages, setOptionImages] = useState<(string | null)[]>(() =>
    (initial?.options.length ? initial.options : ["", "", "", ""]).map((_, i) => initial?.optionImages?.[i] ?? null),
  );
  const [correct, setCorrect] = useState<string[]>(initial?.correctOptions ?? []);
  const [natMin, setNatMin] = useState(initial?.natMin?.toString() ?? "");
  const [natMax, setNatMax] = useState(initial?.natMax?.toString() ?? "");
  const [solution, setSolution] = useState(initial?.solution ?? "");
  const [topicId, setTopicId] = useState(initial?.topicId ?? "");
  const [state, setState] = useState<ActionState>(null);
  const [pending, start] = useTransition();

  const negativeMarks = type === "MCQ" ? (negOverride ? Number(negOverride) : marks / 3) : 0;
  const err = state?.fieldErrors ?? {};

  function toggleCorrect(key: string) {
    if (type === "MCQ") setCorrect([key]);
    else setCorrect((c) => (c.includes(key) ? c.filter((k) => k !== key) : [...c, key].sort()));
  }

  function changeType(t: QType) {
    setType(t);
    if (t === "MCQ") setCorrect((c) => c.slice(0, 1));
  }

  function save(goNext: boolean) {
    const payload = {
      number: Number(num),
      section,
      type,
      marks,
      negativeMarks: type === "MCQ" && negOverride ? Number(negOverride) : undefined,
      text,
      imageUrl,
      options: type === "NAT" ? [] : options,
      optionImages: type === "NAT" ? null : optionImages,
      correctOptions: type === "NAT" ? [] : correct,
      natMin: type === "NAT" ? toNum(natMin) : null,
      // An empty "to" means an exact answer.
      natMax: type === "NAT" ? toNum(natMax.trim() ? natMax : natMin) : null,
      solution,
      topicId: topicId || null,
    };
    start(async () => {
      const res = await saveQuestion(paperId, initial?.number ?? null, payload);
      setState(res);
      if (!res?.ok) return;
      if (goNext && nextHref) router.push(nextHref);
      else if (Number(num) !== number) router.replace(`/admin/papers/${paperId}/questions/${num}`);
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
      <Card>
        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Number" error={err.number}>
            <input type="number" min={1} max={totalQuestions} value={num} onChange={(e) => setNum(e.target.value)} className={`${inputCls} font-mono`} />
          </Field>
          <Field label="Section" error={err.section}>
            <Segmented value={section} onChange={setSection} options={[["GA", "GA"], ["CORE", "Core"]]} />
          </Field>
          <Field label="Type" error={err.type}>
            <Segmented value={type} onChange={changeType} options={[["MCQ", "MCQ"], ["MSQ", "MSQ"], ["NAT", "NAT"]]} />
          </Field>
          <Field label="Marks" error={err.marks}>
            <Segmented value={String(marks)} onChange={(v) => setMarks(Number(v) as 1 | 2)} options={[["1", "1"], ["2", "2"]]} />
          </Field>
        </div>

        {type === "MCQ" && (
          <Field
            label="Negative marks"
            className="mt-4 max-w-xs"
            hint={`Default ${fmtNeg(marks / 3)} (⅓ of marks). Leave empty to use it.`}
            error={err.negativeMarks}
          >
            <input type="number" step="0.01" min={0} value={negOverride} onChange={(e) => setNegOverride(e.target.value)} placeholder={(marks / 3).toFixed(4)} className={`${inputCls} font-mono`} />
          </Field>
        )}

        <Field label="Question text" className="mt-4" error={err.text}>
          <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} className={textareaCls} placeholder="Type the question exactly as in the paper" />
        </Field>

        <div className="mt-4">
          <ImageUpload value={imageUrl} onChange={setImageUrl} label="Figure (optional)" />
        </div>

        {type === "NAT" ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Answer from" error={err.natMin} hint="Use the same value for an exact answer">
              <input type="number" step="any" value={natMin} onChange={(e) => setNatMin(e.target.value)} className={`${inputCls} font-mono`} />
            </Field>
            <Field label="Answer to" error={err.natMax}>
              <input type="number" step="any" value={natMax} onChange={(e) => setNatMax(e.target.value)} className={`${inputCls} font-mono`} />
            </Field>
          </div>
        ) : (
          <div className="mt-4">
            <p className="mb-1.5 text-xs font-bold text-ink-2">
              Options · tick the correct {type === "MCQ" ? "one" : "ones"} · add a figure where the option is a diagram
            </p>
            <div className="flex flex-col gap-2">
              {options.map((o, i) => {
                const key = OPTION_KEYS[i];
                const on = correct.includes(key);
                return (
                  <div key={i} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCorrect(key)}
                      aria-pressed={on}
                      aria-label={`Mark ${key} correct`}
                      className={cx(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold",
                        on ? "bg-ok text-white" : "border border-line bg-surface text-muted hover:border-ok",
                      )}
                    >
                      {key}
                    </button>
                    <input
                      value={o}
                      onChange={(e) => setOptions(options.map((x, j) => (j === i ? e.target.value : x)))}
                      className={cx(inputCls, err[`options.${i}`] && "border-bad")}
                      placeholder={optionImages[i] ? `Option ${key} (optional with a figure)` : `Option ${key}`}
                    />
                    <InlineImageUpload
                      value={optionImages[i] ?? null}
                      onChange={(url) => setOptionImages(optionImages.map((x, j) => (j === i ? url : x)))}
                      label={`figure for option ${key}`}
                    />
                    {options.length > 2 && (
                      <button
                        type="button"
                        aria-label={`Remove option ${key}`}
                        onClick={() => {
                          setOptions(options.filter((_, j) => j !== i));
                          setOptionImages(optionImages.filter((_, j) => j !== i));
                          // Keys shift after removal, so clear the answer rather than guess.
                          setCorrect([]);
                        }}
                        className="size-10 shrink-0 rounded-xl text-muted hover:bg-bad-bg hover:text-bad-ink"
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            {options.length < OPTION_KEYS.length && (
              <button
                type="button"
                onClick={() => {
                  setOptions([...options, ""]);
                  setOptionImages([...optionImages, null]);
                }}
                className={cx(btn.soft, btn.small, "mt-2")}
              >
                + Add option
              </button>
            )}
            {(() => {
              const optionError =
                err.options ?? err.optionImages ?? options.map((_, i) => err[`options.${i}`]).find(Boolean) ?? err.correctOptions;
              return optionError && <p className="mt-1.5 text-xs font-semibold text-bad-ink">{optionError}</p>;
            })()}
          </div>
        )}

        <Field label="Solution" className="mt-4" error={err.solution} hint="Shown after the student checks or submits">
          <textarea rows={4} value={solution} onChange={(e) => setSolution(e.target.value)} className={textareaCls} />
        </Field>

        <Field label="Topic (optional)" className="mt-4" hint="Linked PYQs appear on the topic's PYQ list in the app" error={err.topicId}>
          <select value={topicId} onChange={(e) => setTopicId(e.target.value)} className={inputCls}>
            <option value="">— None —</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </Field>

        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" disabled={pending} onClick={() => save(false)} className={btn.primary}>
            {pending ? "Saving…" : "Save"}
          </button>
          {nextHref && (
            <button type="button" disabled={pending} onClick={() => save(true)} className={btn.secondary}>
              Save & next →
            </button>
          )}
        </div>
        <FormMessage state={state} />
      </Card>

      <div className="xl:sticky xl:top-8 xl:self-start">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-muted">Live preview</p>
        <PhoneFrame title={`${paperLabel} paper`} subtitle={branchName}>
          <QuestionCard
            number={`Q.${num}`}
            badges={[type, `${marks} mark${marks > 1 ? "s" : ""}`, type === "MCQ" ? `${fmtNeg(negativeMarks)} for wrong` : "No negative"]}
            text={text}
            imageUrl={imageUrl}
            options={type === "NAT" ? [] : options}
            optionImages={type === "NAT" ? [] : optionImages}
            correct={correct}
            nat={type === "NAT" ? { min: toNum(natMin), max: toNum(natMax) } : null}
            explanation={solution}
          />
        </PhoneFrame>
      </div>
    </div>
  );
}

function Segmented<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div role="radiogroup" className="flex h-10 rounded-xl border border-line bg-bg p-1">
      {options.map(([v, label]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={cx("flex-1 rounded-lg text-sm font-bold", value === v ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink")}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
