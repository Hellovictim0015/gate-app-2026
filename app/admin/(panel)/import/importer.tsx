"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { commitImport, previewImport, type ImportResult } from "@/lib/admin/actions/import";
import type { RowError } from "@/lib/admin/import";
import { Badge, Card, Field, Table, btn, cx, inputCls, textareaCls } from "@/components/admin/ui";

type Kind = "questions" | "practice";
type Option = { id: string; group: string; label: string };

function groupOptions(opts: Option[]) {
  const map = new Map<string, Option[]>();
  for (const o of opts) map.set(o.group, [...(map.get(o.group) ?? []), o]);
  return [...map.entries()];
}

const csvCell = (v: string | number) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

function downloadErrors(errors: RowError[], fileName: string) {
  const csv = ["row,field,message", ...errors.map((e) => [e.row, e.field, e.message].map(csvCell).join(","))].join("\n");
  const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${fileName.replace(/\.[^.]+$/, "") || "import"}-errors.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function Importer({
  initialKind,
  initialTarget,
  papers,
  topics,
}: {
  initialKind: Kind;
  initialTarget: string;
  papers: Option[];
  topics: Option[];
}) {
  const router = useRouter();
  const [kind, setKind] = useState<Kind>(initialKind);
  const [targetId, setTargetId] = useState(initialTarget);
  const [fileName, setFileName] = useState("");
  const [content, setContent] = useState("");
  const [format, setFormat] = useState<"csv" | "json">("csv");
  const [skipInvalid, setSkipInvalid] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [pending, start] = useTransition();

  const options = kind === "questions" ? papers : topics;
  const grouped = useMemo(() => groupOptions(options), [options]);
  const target = options.find((o) => o.id === targetId);

  function reset(next?: Partial<{ kind: Kind; content: string }>) {
    setResult(null);
    if (next?.kind) {
      setKind(next.kind);
      setTargetId("");
    }
  }

  async function onFile(file: File) {
    setFileName(file.name);
    setFormat(file.name.toLowerCase().endsWith(".json") ? "json" : "csv");
    setContent(await file.text());
    setResult(null);
  }

  const req = () => ({ kind, targetId, format, content, skipInvalid });
  const validate = () => start(async () => setResult(await previewImport(req())));
  const commit = () =>
    start(async () => {
      const r = await commitImport(req());
      setResult(r);
      if (r.committed) router.refresh();
    });

  const canCommit = !!result && !result.committed && result.validCount > 0 && (result.errors.length === 0 || skipInvalid);

  return (
    <div className="flex flex-col gap-6">
      <Card title="1 · What are you importing?">
        <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
          <div role="radiogroup" className="flex h-11 rounded-xl border border-line bg-bg p-1">
            {(
              [
                ["questions", "PYQ questions"],
                ["practice", "Practice MCQs"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={kind === k}
                onClick={() => reset({ kind: k })}
                className={cx("flex-1 rounded-lg text-sm font-bold", kind === k ? "bg-surface shadow-sm" : "text-muted")}
              >
                {label}
              </button>
            ))}
          </div>
          <Field label={kind === "questions" ? "Into paper" : "Into topic"}>
            <select value={targetId} onChange={(e) => (setTargetId(e.target.value), setResult(null))} className={inputCls}>
              <option value="">Choose…</option>
              {grouped.map(([group, opts]) => (
                <optgroup key={group} label={group}>
                  {opts.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">Templates:</span>
          <a href={`/api/admin/import/template?kind=${kind}&format=csv`} className={cx(btn.soft, btn.small)}>
            {kind === "questions" ? "Questions" : "Practice"} CSV
          </a>
          <a href={`/api/admin/import/template?kind=${kind}&format=json`} className={cx(btn.soft, btn.small)}>
            {kind === "questions" ? "Questions" : "Practice"} JSON
          </a>
        </div>
        <ColumnHelp kind={kind} />
      </Card>

      <Card title="2 · Choose the file">
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = e.dataTransfer.files[0];
            if (f) onFile(f);
          }}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dotted border-accent/40 bg-accent-soft/40 px-6 py-8 text-center hover:border-accent"
        >
          <input type="file" accept=".csv,.json,text/csv,application/json" className="sr-only" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
          <span className="text-sm font-bold text-accent-ink">{fileName || "Drop a .csv or .json file, or click to choose"}</span>
          {content && (
            <span className="text-xs text-muted">
              {format.toUpperCase()} · {content.length.toLocaleString("en-IN")} characters
            </span>
          )}
        </label>
        <details className="mt-3">
          <summary className="cursor-pointer text-xs font-bold text-accent-ink">…or paste the contents</summary>
          <div className="mt-2 flex flex-col gap-2">
            <select value={format} onChange={(e) => setFormat(e.target.value as "csv" | "json")} className={`${inputCls} w-32`} aria-label="Format">
              <option value="csv">CSV</option>
              <option value="json">JSON</option>
            </select>
            <textarea
              rows={6}
              value={content}
              onChange={(e) => (setContent(e.target.value), setFileName("pasted"), setResult(null))}
              className={`${textareaCls} font-mono text-xs`}
            />
          </div>
        </details>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={validate} disabled={pending || !content || !targetId} className={btn.primary}>
            {pending && !result ? "Checking…" : "Check file"}
          </button>
          {!targetId && <span className="text-xs text-muted">Choose a {kind === "questions" ? "paper" : "topic"} first.</span>}
        </div>
      </Card>

      {result && (
        <Card title="3 · Review and import">
          {result.message && (
            <p role="alert" className={cx("mb-4 rounded-xl px-3 py-2 text-sm font-semibold", result.committed ? "bg-ok-bg text-ok-ink" : "bg-bad-bg text-bad-ink")}>
              {result.message}
            </p>
          )}
          {result.committed ? (
            <div className="rounded-xl bg-ok-bg px-4 py-4 text-ok-ink">
              <p className="text-base font-extrabold">Imported into {target?.label.replace(/ \(.*\)$/, "")}</p>
              <p className="mt-1 text-sm">
                {result.created} created{result.updated > 0 && `, ${result.updated} replaced`}
                {result.errors.length > 0 && `, ${result.errors.length} problems skipped`}.
              </p>
            </div>
          ) : (
            result.total > 0 && (
              <div className="flex flex-wrap gap-2">
                <Badge mono>{result.total} rows</Badge>
                <Badge tone="ok" mono>
                  {result.validCount} valid
                </Badge>
                {result.errors.length > 0 && (
                  <Badge tone="bad" mono>
                    {new Set(result.errors.map((e) => e.row)).size} rows with errors
                  </Badge>
                )}
                {kind === "questions" && (
                  <>
                    <Badge tone="accent" mono>
                      {result.created} new
                    </Badge>
                    {result.updated > 0 && (
                      <Badge tone="warn" mono>
                        {result.updated} will replace existing
                      </Badge>
                    )}
                  </>
                )}
              </div>
            )
          )}

          {result.errors.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold">Errors</h3>
                <button type="button" onClick={() => downloadErrors(result.errors, fileName)} className={cx(btn.secondary, btn.small)}>
                  Download error report (CSV)
                </button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                <Table>
                  <thead>
                    <tr>
                      <th className="w-20">Row</th>
                      <th className="w-40">Field</th>
                      <th>Problem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.errors.slice(0, 500).map((e, i) => (
                      <tr key={i}>
                        <td className="font-mono font-bold">{e.row}</td>
                        <td className="font-mono text-xs">{e.field}</td>
                        <td className="text-bad-ink">{e.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
              {result.errors.length > 500 && <p className="mt-1 text-xs text-muted">Showing 500 of {result.errors.length}; the report has all of them.</p>}
            </div>
          )}

          {!result.committed && result.validCount > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-line pt-4">
              {result.errors.length > 0 && (
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input type="checkbox" checked={skipInvalid} onChange={(e) => setSkipInvalid(e.target.checked)} className="size-4 accent-accent" />
                  Skip rows with errors and import the {result.validCount} valid rows
                </label>
              )}
              <button type="button" onClick={commit} disabled={pending || !canCommit} className={btn.primary}>
                {pending ? "Importing…" : `Import ${result.validCount} rows`}
              </button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
}

function ColumnHelp({ kind }: { kind: Kind }) {
  const rows =
    kind === "questions"
      ? [
          ["number", "1–65, required. An existing number is replaced."],
          ["section", "GA or CORE"],
          ["type", "MCQ, MSQ or NAT"],
          ["marks", "1 or 2"],
          ["negative_marks", "Optional. MCQ default is marks ÷ 3; MSQ/NAT always 0."],
          ["text", "Question text"],
          ["option_a … option_f", "MCQ/MSQ options, from A with no gaps. Leave empty for NAT."],
          ["option_a_image … option_f_image", "Optional figure URL for an option drawn as a diagram; its text may then be empty. JSON: option_images array."],
          ["correct", "A, or A;C for MSQ. Empty for NAT."],
          ["nat_min, nat_max", "NAT answer range (or one nat_answer column for an exact value)"],
          ["solution, image_url", "Optional"],
          ["topic / topic_id", "Optional: topic name from this branch's course, or its id"],
        ]
      : [
          ["difficulty", "EASY, MEDIUM or HARD"],
          ["order", "Optional position; blank rows go after the last MCQ"],
          ["text", "Question text"],
          ["option_a … option_d", "2–6 options, from A with no gaps"],
          ["correct", "One letter, e.g. B"],
          ["explanation", "Required"],
          ["tag, image_url", "Optional. Tag groups wrong answers into weak areas."],
        ];
  return (
    <details className="mt-4">
      <summary className="cursor-pointer text-xs font-bold text-accent-ink">Column reference</summary>
      <dl className="mt-2 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[180px_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-mono text-xs font-bold">{k}</dt>
            <dd className="text-muted">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-muted">JSON uses the same keys; options can also be an array and correct can be [&quot;A&quot;,&quot;C&quot;].</p>
    </details>
  );
}
