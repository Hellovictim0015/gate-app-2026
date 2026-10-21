"use client";

import { createPaper, updatePaper } from "@/lib/admin/actions/catalog";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field, inputCls } from "@/components/admin/ui";
import { PAPER_SHIFTS, SHIFT_NAMES, type PaperShift } from "@/lib/shifts";

type Defaults = {
  id?: string;
  branchId?: string;
  year?: number;
  shift?: PaperShift;
  totalQuestions?: number;
  totalMarks?: number;
  durationMin?: number;
};

export function PaperForm({
  branches,
  defaults,
}: {
  branches: { id: string; code: string; name: string }[];
  defaults: Defaults;
}) {
  const editing = !!defaults.id;
  return (
    <ActionForm action={editing ? updatePaper : createPaper}>
      {(errors) => (
        <div className="grid items-end gap-3 sm:grid-cols-3 xl:grid-cols-[1.5fr_100px_140px_100px_100px_110px_auto]">
          {editing && <input type="hidden" name="id" value={defaults.id} />}
          <Field label="Branch" error={errors.branchId}>
            <select name="branchId" defaultValue={defaults.branchId ?? ""} required className={inputCls}>
              <option value="" disabled>
                Choose…
              </option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.code} · {b.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Year" error={errors.year}>
            <input name="year" type="number" min={1990} max={2100} defaultValue={defaults.year} required className={`${inputCls} font-mono`} />
          </Field>
          <Field label="Shift" error={errors.shift} hint="Two papers a year? Add both">
            <select name="shift" defaultValue={defaults.shift ?? "FULL"} className={inputCls}>
              {PAPER_SHIFTS.map((s) => (
                <option key={s} value={s}>
                  {SHIFT_NAMES[s]}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Questions" error={errors.totalQuestions}>
            <input name="totalQuestions" type="number" min={1} defaultValue={defaults.totalQuestions ?? 65} className={`${inputCls} font-mono`} />
          </Field>
          <Field label="Marks" error={errors.totalMarks}>
            <input name="totalMarks" type="number" min={1} defaultValue={defaults.totalMarks ?? 100} className={`${inputCls} font-mono`} />
          </Field>
          <Field label="Minutes" error={errors.durationMin}>
            <input name="durationMin" type="number" min={1} defaultValue={defaults.durationMin ?? 180} className={`${inputCls} font-mono`} />
          </Field>
          <SubmitButton>{editing ? "Save" : "Add paper"}</SubmitButton>
        </div>
      )}
    </ActionForm>
  );
}
