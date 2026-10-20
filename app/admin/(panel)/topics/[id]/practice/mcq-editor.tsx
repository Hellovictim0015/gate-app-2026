"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { ActionState } from "@/lib/admin/action-state";
import { savePracticeMcq } from "@/lib/admin/actions/questions";
import { OPTION_KEYS } from "@/lib/scoring";
import { FormMessage } from "@/components/admin/forms";
import { ImageUpload } from "@/components/admin/image-upload";
import { PhoneFrame, QuestionCard } from "@/components/admin/question-preview";
import { Card, Field, btn, cx, inputCls, textareaCls } from "@/components/admin/ui";

type Level = "EASY" | "MEDIUM" | "HARD";
type Initial = {
  id: string;
  difficulty: Level;
  order: number;
  text: string;
  imageUrl: string | null;
  options: string[];
  correctOption: string;
  explanation: string;
  tag: string | null;
};

export function McqEditor({ topicId, topicName, initial, tags }: { topicId: string; topicName: string; initial: Initial | null; tags: string[] }) {
  const router = useRouter();
  const [difficulty, setDifficulty] = useState<Level>(initial?.difficulty ?? "EASY");
  const [order, setOrder] = useState(initial ? String(initial.order) : "");
  const [text, setText] = useState(initial?.text ?? "");
  const [imageUrl, setImageUrl] = useState<string | null>(initial?.imageUrl ?? null);
  const [options, setOptions] = useState<string[]>(initial?.options ?? ["", "", "", ""]);
  const [correct, setCorrect] = useState(initial?.correctOption ?? "");
  const [explanation, setExplanation] = useState(initial?.explanation ?? "");
  const [tag, setTag] = useState(initial?.tag ?? "");
  const [state, setState] = useState<ActionState>(null);
  const [pending, start] = useTransition();
  const err = state?.fieldErrors ?? {};

  function save(addAnother: boolean) {
    const payload = { difficulty, order: order ? Number(order) : 0, text, imageUrl, options, correctOption: correct, explanation, tag };
    start(async () => {
      const res = await savePracticeMcq(topicId, initial?.id ?? null, payload);
      setState(res);
      if (!res?.ok) return;
      if (addAnother) {
        // Keep level and tag; clear the question.
        setOrder("");
        setText("");
        setImageUrl(null);
        setOptions(["", "", "", ""]);
        setCorrect("");
        setExplanation("");
        if (initial) router.push(`/admin/topics/${topicId}/practice/new`);
      } else {
        router.push(`/admin/topics/${topicId}`);
      }
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
      <Card>
        <div className="grid gap-4 sm:grid-cols-[1fr_100px_1fr]">
          <Field label="Difficulty" error={err.difficulty}>
            <div role="radiogroup" className="flex h-10 rounded-xl border border-line bg-bg p-1">
              {(["EASY", "MEDIUM", "HARD"] as const).map((l) => (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={difficulty === l}
                  onClick={() => setDifficulty(l)}
                  className={cx("flex-1 rounded-lg text-sm font-bold", difficulty === l ? "bg-surface text-ink shadow-sm" : "text-muted")}
                >
                  {l[0] + l.slice(1).toLowerCase()}
                </button>
              ))}
            </div>
          </Field>
          <Field label="Position" hint="Blank = last" error={err.order}>
            <input type="number" min={0} value={order} onChange={(e) => setOrder(e.target.value)} className={`${inputCls} font-mono`} />
          </Field>
          <Field label="Concept tag" hint="Groups wrong answers into weak areas" error={err.tag}>
            <input value={tag} onChange={(e) => setTag(e.target.value)} list="mcq-tags" placeholder="Successive % change" className={inputCls} />
            <datalist id="mcq-tags">
              {tags.map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
          </Field>
        </div>

        <Field label="Question" className="mt-4" error={err.text}>
          <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} className={textareaCls} />
        </Field>
        <div className="mt-4">
          <ImageUpload value={imageUrl} onChange={setImageUrl} label="Figure (optional)" />
        </div>

        <p className="mb-1.5 mt-4 text-xs font-bold text-ink-2">Options · tick the correct one</p>
        <div className="flex flex-col gap-2">
          {options.map((o, i) => {
            const key = OPTION_KEYS[i];
            return (
              <div key={i} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCorrect(key)}
                  aria-pressed={correct === key}
                  aria-label={`Mark ${key} correct`}
                  className={cx(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold",
                    correct === key ? "bg-ok text-white" : "border border-line bg-surface text-muted hover:border-ok",
                  )}
                >
                  {key}
                </button>
                <input value={o} onChange={(e) => setOptions(options.map((x, j) => (j === i ? e.target.value : x)))} placeholder={`Option ${key}`} className={inputCls} />
              </div>
            );
          })}
        </div>
        {(err.options || err.correctOption) && <p className="mt-1.5 text-xs font-semibold text-bad-ink">{err.options ?? err.correctOption}</p>}

        <Field label="Explanation" className="mt-4" error={err.explanation}>
          <textarea rows={3} value={explanation} onChange={(e) => setExplanation(e.target.value)} className={textareaCls} />
        </Field>

        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" disabled={pending} onClick={() => save(false)} className={btn.primary}>
            {pending ? "Saving…" : "Save"}
          </button>
          <button type="button" disabled={pending} onClick={() => save(true)} className={btn.secondary}>
            Save & add another
          </button>
        </div>
        <FormMessage state={state} />
      </Card>

      <div className="xl:sticky xl:top-8 xl:self-start">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-muted">Live preview</p>
        <PhoneFrame title={topicName} subtitle="Practice · 100 MCQs">
          <QuestionCard
            number={`Q.${order || "–"}`}
            badges={[difficulty[0] + difficulty.slice(1).toLowerCase(), "MCQ"]}
            text={text}
            imageUrl={imageUrl}
            options={options}
            correct={correct ? [correct] : []}
            explanation={explanation}
          />
        </PhoneFrame>
      </div>
    </div>
  );
}
