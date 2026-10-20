"use client";

import { saveSection, saveSubject, saveTopic, cloneCourse } from "@/lib/admin/actions/courses";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field, inputCls } from "@/components/admin/ui";

// Small inline forms for the course tree. Each one adds (no id) or edits (id) a node.

const actions = { section: saveSection, subject: saveSubject, topic: saveTopic };
const parentField = { section: "courseId", subject: "sectionId", topic: "subjectId" } as const;

export function NodeForm({
  kind,
  parentId,
  defaults,
  submitLabel,
}: {
  kind: "section" | "subject" | "topic";
  parentId?: string;
  defaults: { id?: string; name?: string; order?: number; group?: string | null; isPublished?: boolean };
  submitLabel: string;
}) {
  const editing = !!defaults.id;
  return (
    <ActionForm action={actions[kind]} resetOnSuccess={!editing}>
      {(errors) => (
        <div className="flex flex-wrap items-end gap-2">
          {editing ? <input type="hidden" name="id" value={defaults.id} /> : <input type="hidden" name={parentField[kind]} value={parentId} />}
          <Field label="Name" error={errors._ ?? errors.name} className="min-w-48 flex-1">
            <input name="name" defaultValue={defaults.name} required className={inputCls} placeholder={`New ${kind} name`} />
          </Field>
          {kind === "topic" && (
            <Field label="Group" className="w-48" hint="Optional sub-heading">
              <input name="group" defaultValue={defaults.group ?? ""} className={inputCls} placeholder="Quantitative Aptitude" list="topic-groups" />
            </Field>
          )}
          <Field label="Order" className="w-20">
            <input name="order" type="number" min={0} defaultValue={defaults.order} className={`${inputCls} font-mono`} />
          </Field>
          {kind === "topic" && editing && (
            <label className="flex h-10 items-center gap-2 text-sm font-semibold">
              <input type="checkbox" name="isPublished" defaultChecked={defaults.isPublished} className="size-4 accent-accent" />
              Published
            </label>
          )}
          <SubmitButton>{submitLabel}</SubmitButton>
        </div>
      )}
    </ActionForm>
  );
}

export function CloneForm({ courseId, nextYear }: { courseId: string; nextYear: number }) {
  return (
    <ActionForm action={cloneCourse}>
      <div className="flex flex-wrap items-end gap-2">
        <input type="hidden" name="id" value={courseId} />
        <Field label="Copy structure to exam year" className="w-56">
          <input name="examYear" type="number" defaultValue={nextYear} className={`${inputCls} font-mono`} />
        </Field>
        <SubmitButton variant="secondary">Copy course</SubmitButton>
      </div>
    </ActionForm>
  );
}
