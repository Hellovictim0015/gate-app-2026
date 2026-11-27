"use client";

import { saveCourse } from "@/lib/admin/actions/courses";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field, inputCls } from "@/components/admin/ui";

export function CourseForm({
  branches,
  defaults,
}: {
  branches: { id: string; code: string; name: string }[];
  defaults: { id?: string; branchId?: string; examYear?: number; title?: string; price?: number };
}) {
  return (
    <ActionForm action={saveCourse}>
      {(errors) => (
        <div className="grid items-end gap-3 sm:grid-cols-[1.2fr_110px_1.5fr_120px_auto]">
          {defaults.id && <input type="hidden" name="id" value={defaults.id} />}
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
          <Field label="Exam year" error={errors.examYear}>
            <input name="examYear" type="number" min={2000} max={2100} defaultValue={defaults.examYear ?? 2027} required className={`${inputCls} font-mono`} />
          </Field>
          <Field label="Title" error={errors.title}>
            <input name="title" defaultValue={defaults.title} placeholder="GATE 2027 Mechanical" required className={inputCls} />
          </Field>
          <Field label="Price (₹)" error={errors.price} hint="0 = free">
            <input name="price" type="number" min={0} step={1} defaultValue={defaults.price ?? 999} required className={`${inputCls} font-mono`} />
          </Field>
          <SubmitButton>{defaults.id ? "Save" : "Create course"}</SubmitButton>
        </div>
      )}
    </ActionForm>
  );
}
