"use client";

import { useState, useTransition } from "react";
import type { ActionState } from "@/lib/admin/action-state";
import { saveLesson } from "@/lib/admin/actions/courses";
import type { LessonBlock, LessonBlockType } from "@/lib/validation/content";
import { FormMessage } from "@/components/admin/forms";
import { ImageUpload } from "@/components/admin/image-upload";
import { PhoneFrame } from "@/components/admin/question-preview";
import { Field, btn, cx, inputCls, textareaCls } from "@/components/admin/ui";

const BLOCK_TYPES: { type: LessonBlockType; label: string; hint: string }[] = [
  { type: "text", label: "Text", hint: "Concept explanation" },
  { type: "callout", label: "Callout", hint: "Tip, trap or note" },
  { type: "formula", label: "Formula", hint: "Expression + note" },
  { type: "example", label: "Worked example", hint: "Question, steps, answer" },
  { type: "table", label: "Table", hint: "Rows and columns" },
  { type: "image", label: "Image", hint: "Figure or diagram" },
];

const newId = () => crypto.randomUUID().slice(0, 8);

function emptyBlock(type: LessonBlockType): LessonBlock {
  const id = newId();
  switch (type) {
    case "text":
      return { id, type, heading: null, body: "" };
    case "callout":
      return { id, type, variant: "trap", title: null, body: "" };
    case "formula":
      return { id, type, label: null, expression: "", note: null };
    case "example":
      return { id, type, title: null, question: "", steps: [""], answer: "" };
    case "table":
      return { id, type, caption: null, headers: ["", ""], rows: [["", ""]] };
    case "image":
      return { id, type, url: "", alt: "", caption: null };
  }
}

export function LessonEditor({
  topicId,
  topicName,
  subjectName,
  initial,
}: {
  topicId: string;
  topicName: string;
  subjectName: string;
  initial: LessonBlock[];
}) {
  const [blocks, setBlocks] = useState<LessonBlock[]>(initial);
  const [dirty, setDirty] = useState(false);
  const [state, setState] = useState<ActionState>(null);
  const [pending, start] = useTransition();

  const update = (next: LessonBlock[]) => {
    setBlocks(next);
    setDirty(true);
  };
  const patch = (i: number, b: LessonBlock) => update(blocks.map((x, j) => (j === i ? b : x)));
  const move = (i: number, d: -1 | 1) => {
    const j = i + d;
    if (j < 0 || j >= blocks.length) return;
    const next = [...blocks];
    [next[i], next[j]] = [next[j], next[i]];
    update(next);
  };
  const insert = (at: number, type: LessonBlockType) => update([...blocks.slice(0, at), emptyBlock(type), ...blocks.slice(at)]);

  function save() {
    start(async () => {
      const res = await saveLesson(topicId, blocks);
      setState(res);
      if (res?.ok) setDirty(false);
    });
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
      <div>
        <div className="sticky top-0 z-10 -mx-1 mb-4 flex flex-wrap items-center gap-2 bg-bg/95 px-1 py-2 backdrop-blur">
          <button type="button" onClick={save} disabled={pending} className={btn.primary}>
            {pending ? "Saving…" : "Save lesson"}
          </button>
          <span className="text-sm text-muted">
            {blocks.length} blocks{dirty && " · unsaved changes"}
          </span>
        </div>
        <FormMessage state={state} />

        <div className="mt-3 flex flex-col gap-3">
          <AddBar onAdd={(t) => insert(0, t)} />
          {blocks.map((b, i) => (
            <div key={b.id}>
              <div className="rounded-2xl border border-line bg-surface">
                <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                  <span className="font-mono text-xs font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent-ink">
                    {BLOCK_TYPES.find((t) => t.type === b.type)?.label}
                  </span>
                  <div className="ml-auto flex gap-1">
                    <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
                      ↑
                    </IconBtn>
                    <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === blocks.length - 1}>
                      ↓
                    </IconBtn>
                    <IconBtn label="Delete block" onClick={() => update(blocks.filter((_, j) => j !== i))} danger>
                      ×
                    </IconBtn>
                  </div>
                </div>
                <div className="p-4">
                  <BlockFields block={b} onChange={(nb) => patch(i, nb)} />
                </div>
              </div>
              <AddBar onAdd={(t) => insert(i + 1, t)} />
            </div>
          ))}
        </div>
      </div>

      <div className="xl:sticky xl:top-8 xl:self-start">
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-muted">Live preview</p>
        <PhoneFrame title={topicName} subtitle={subjectName}>
          <div className="flex max-h-[70vh] flex-col gap-3 overflow-y-auto">
            {blocks.length === 0 && <p className="p-6 text-center text-sm text-muted">Add a block to start.</p>}
            {blocks.map((b, i) => (
              <BlockPreview key={b.id} block={b} index={i} />
            ))}
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}

function AddBar({ onAdd }: { onAdd: (t: LessonBlockType) => void }) {
  return (
    <details className="group my-1">
      <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-bold text-muted hover:text-accent-ink">
        <span className="h-px flex-1 bg-line group-hover:bg-accent/40" />+ Add block here
        <span className="h-px flex-1 bg-line group-hover:bg-accent/40" />
      </summary>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {BLOCK_TYPES.map((t) => (
          <button
            key={t.type}
            type="button"
            onClick={(e) => {
              onAdd(t.type);
              (e.currentTarget.closest("details") as HTMLDetailsElement).open = false;
            }}
            className="rounded-xl border border-line bg-surface px-3 py-2 text-left hover:border-accent"
          >
            <span className="block text-sm font-bold">{t.label}</span>
            <span className="text-xs text-muted">{t.hint}</span>
          </button>
        ))}
      </div>
    </details>
  );
}

function IconBtn({ label, onClick, disabled, danger, children }: { label: string; onClick: () => void; disabled?: boolean; danger?: boolean; children: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cx("size-8 rounded-lg text-sm font-bold text-muted disabled:opacity-30", danger ? "hover:bg-bad-bg hover:text-bad-ink" : "hover:bg-bg hover:text-ink")}
    >
      {children}
    </button>
  );
}

const orNull = (s: string) => (s.trim() ? s : null);

function BlockFields({ block: b, onChange }: { block: LessonBlock; onChange: (b: LessonBlock) => void }) {
  switch (b.type) {
    case "text":
      return (
        <div className="flex flex-col gap-3">
          <Field label="Heading (optional)">
            <input value={b.heading ?? ""} onChange={(e) => onChange({ ...b, heading: orNull(e.target.value) })} className={inputCls} />
          </Field>
          <Field label="Body">
            <textarea rows={4} value={b.body} onChange={(e) => onChange({ ...b, body: e.target.value })} className={textareaCls} />
          </Field>
        </div>
      );
    case "callout":
      return (
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-[160px_1fr]">
            <Field label="Kind">
              <select value={b.variant} onChange={(e) => onChange({ ...b, variant: e.target.value as typeof b.variant })} className={inputCls}>
                <option value="trap">Trap</option>
                <option value="tip">Tip</option>
                <option value="note">Note</option>
              </select>
            </Field>
            <Field label="Title (optional)">
              <input value={b.title ?? ""} onChange={(e) => onChange({ ...b, title: orNull(e.target.value) })} className={inputCls} />
            </Field>
          </div>
          <Field label="Body">
            <textarea rows={3} value={b.body} onChange={(e) => onChange({ ...b, body: e.target.value })} className={textareaCls} />
          </Field>
        </div>
      );
    case "formula":
      return (
        <div className="flex flex-col gap-3">
          <Field label="Label (optional)">
            <input value={b.label ?? ""} onChange={(e) => onChange({ ...b, label: orNull(e.target.value) })} className={inputCls} />
          </Field>
          <Field label="Expression" hint="Plain text or LaTeX">
            <input value={b.expression} onChange={(e) => onChange({ ...b, expression: e.target.value })} className={`${inputCls} font-mono`} />
          </Field>
          <Field label="Note (optional)">
            <textarea rows={2} value={b.note ?? ""} onChange={(e) => onChange({ ...b, note: orNull(e.target.value) })} className={textareaCls} />
          </Field>
        </div>
      );
    case "example":
      return (
        <div className="flex flex-col gap-3">
          <Field label="Title (optional)">
            <input value={b.title ?? ""} onChange={(e) => onChange({ ...b, title: orNull(e.target.value) })} className={inputCls} />
          </Field>
          <Field label="Question">
            <textarea rows={2} value={b.question} onChange={(e) => onChange({ ...b, question: e.target.value })} className={textareaCls} />
          </Field>
          <Field label="Steps" hint="One step per line">
            <textarea
              rows={4}
              value={b.steps.join("\n")}
              onChange={(e) => onChange({ ...b, steps: e.target.value.split("\n") })}
              className={textareaCls}
            />
          </Field>
          <Field label="Answer">
            <input value={b.answer} onChange={(e) => onChange({ ...b, answer: e.target.value })} className={inputCls} />
          </Field>
        </div>
      );
    case "image":
      return (
        <div className="flex flex-col gap-3">
          <ImageUpload value={b.url || null} onChange={(url) => onChange({ ...b, url: url ?? "" })} />
          <Field label="Alt text" hint="Describes the image for screen readers">
            <input value={b.alt} onChange={(e) => onChange({ ...b, alt: e.target.value })} className={inputCls} />
          </Field>
          <Field label="Caption (optional)">
            <input value={b.caption ?? ""} onChange={(e) => onChange({ ...b, caption: orNull(e.target.value) })} className={inputCls} />
          </Field>
        </div>
      );
    case "table":
      return <TableFields block={b} onChange={onChange} />;
  }
}

function TableFields({ block: b, onChange }: { block: Extract<LessonBlock, { type: "table" }>; onChange: (b: LessonBlock) => void }) {
  const cols = b.headers.length;
  const setHeader = (c: number, v: string) => onChange({ ...b, headers: b.headers.map((h, j) => (j === c ? v : h)) });
  const setCell = (r: number, c: number, v: string) =>
    onChange({ ...b, rows: b.rows.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)) });
  const cell = "h-9 w-full min-w-24 rounded-lg border border-line px-2 text-sm focus:border-accent focus:outline-none";

  return (
    <div className="flex flex-col gap-3">
      <Field label="Caption (optional)">
        <input value={b.caption ?? ""} onChange={(e) => onChange({ ...b, caption: orNull(e.target.value) })} className={inputCls} />
      </Field>
      <div className="overflow-x-auto">
        <table className="border-separate border-spacing-1">
          <thead>
            <tr>
              {b.headers.map((h, c) => (
                <th key={c}>
                  <input value={h} onChange={(e) => setHeader(c, e.target.value)} placeholder={`Column ${c + 1}`} className={`${cell} bg-bg font-bold`} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((row, r) => (
              <tr key={r}>
                {row.map((v, c) => (
                  <td key={c}>
                    <input value={v} onChange={(e) => setCell(r, c, e.target.value)} className={cell} />
                  </td>
                ))}
                <td>
                  <IconBtn label="Remove row" danger disabled={b.rows.length === 1} onClick={() => onChange({ ...b, rows: b.rows.filter((_, i) => i !== r) })}>
                    ×
                  </IconBtn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={cx(btn.soft, btn.small)} onClick={() => onChange({ ...b, rows: [...b.rows, Array(cols).fill("")] })}>
          + Row
        </button>
        <button
          type="button"
          className={cx(btn.soft, btn.small)}
          onClick={() => onChange({ ...b, headers: [...b.headers, ""], rows: b.rows.map((r) => [...r, ""]) })}
        >
          + Column
        </button>
        {cols > 1 && (
          <button
            type="button"
            className={cx(btn.secondary, btn.small)}
            onClick={() => onChange({ ...b, headers: b.headers.slice(0, -1), rows: b.rows.map((r) => r.slice(0, -1)) })}
          >
            − Last column
          </button>
        )}
      </div>
    </div>
  );
}

// ── Preview: mirrors screens/08_lesson.html ──

const CALLOUT_STYLE = {
  trap: "bg-bad-bg text-bad-ink",
  tip: "bg-ok-bg text-ok-ink",
  note: "bg-accent-soft text-accent-ink",
};

function BlockPreview({ block: b, index }: { block: LessonBlock; index: number }) {
  const label = (s: string) => (
    <p className="mb-1.5 font-mono text-[11px] font-bold tracking-wider text-muted">
      {String(index + 1).padStart(2, "0")} · {s.toUpperCase()}
    </p>
  );
  const card = "rounded-2xl border border-line bg-surface p-4";

  switch (b.type) {
    case "text":
      return (
        <div className={card}>
          {label("Concept")}
          {b.heading && <p className="mb-1.5 text-[17px] font-extrabold leading-snug">{b.heading}</p>}
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-ink-2">{b.body}</p>
        </div>
      );
    case "callout":
      return (
        <div className={cx("rounded-2xl p-4", CALLOUT_STYLE[b.variant])}>
          <p className="mb-1.5 font-mono text-[11px] font-bold tracking-wider opacity-80">
            {String(index + 1).padStart(2, "0")} · {b.variant === "trap" ? "THE CLASSIC TRAP" : b.variant.toUpperCase()}
          </p>
          {b.title && <p className="mb-1 text-[15px] font-extrabold">{b.title}</p>}
          <p className="whitespace-pre-wrap text-sm">{b.body}</p>
        </div>
      );
    case "formula":
      return (
        <div className="rounded-2xl bg-navy p-4 text-white">
          <p className="mb-1.5 font-mono text-[11px] font-bold tracking-wider text-yellow">
            {String(index + 1).padStart(2, "0")} · FORMULA
          </p>
          {b.label && <p className="text-sm font-bold text-[#C9CDE6]">{b.label}</p>}
          <p className="my-3 rounded-xl bg-navy-2 px-3 py-3 text-center font-mono text-[15px] font-bold">{b.expression}</p>
          {b.note && <p className="text-xs text-[#C9CDE6]">{b.note}</p>}
        </div>
      );
    case "example":
      return (
        <div className={card}>
          {label(b.title ?? "Worked example")}
          <p className="text-[15px] font-bold">{b.question}</p>
          <ol className="mt-3 flex flex-col gap-2">
            {b.steps.filter(Boolean).map((s, i) => (
              <li key={i} className="flex gap-2.5 text-sm">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-bold text-accent-ink">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          {b.answer && <p className="mt-3 rounded-xl bg-ok-bg px-3 py-2 text-sm font-bold text-ok-ink">Answer: {b.answer}</p>}
        </div>
      );
    case "table":
      return (
        <div className={card}>
          {label(b.caption ?? "Table")}
          <table className="w-full text-sm">
            <thead>
              <tr>
                {b.headers.map((h, i) => (
                  <th key={i} className="border-b border-line pb-1.5 text-left text-xs font-bold text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} className={cx("border-b border-line py-1.5", j === 0 && "font-mono font-bold")}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <div className={card}>
          {label("See it")}
          {b.url ? (
            // eslint-disable-next-line @next/next/no-img-element -- arbitrary uploaded URL
            <img src={b.url} alt={b.alt} className="mx-auto max-h-60 rounded-xl object-contain" />
          ) : (
            <div className="flex h-32 items-center justify-center rounded-xl bg-bg text-xs text-muted">No image</div>
          )}
          {b.caption && <p className="mt-2 text-center text-xs text-muted">{b.caption}</p>}
        </div>
      );
  }
}
