"use client";

import { saveBranch } from "@/lib/admin/actions/catalog";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field, inputCls } from "@/components/admin/ui";

type Defaults = { id?: string; code?: string; name?: string; order?: number; isActive?: boolean };

export function BranchForm({ defaults }: { defaults: Defaults }) {
  return (
    <ActionForm action={saveBranch} resetOnSuccess={!defaults.id}>
      {(errors) => (
        <div className="grid items-end gap-3 sm:grid-cols-[96px_1fr_88px_auto_auto]">
          {defaults.id && <input type="hidden" name="id" value={defaults.id} />}
          <Field label="Code" error={errors.code}>
            <input name="code" defaultValue={defaults.code} placeholder="ME" maxLength={4} required className={`${inputCls} font-mono uppercase`} />
          </Field>
          <Field label="Name" error={errors.name}>
            <input name="name" defaultValue={defaults.name} placeholder="Mechanical Engineering" required className={inputCls} />
          </Field>
          <Field label="Order" error={errors.order}>
            <input name="order" type="number" min={0} defaultValue={defaults.order} className={`${inputCls} font-mono`} />
          </Field>
          <label className="flex h-10 items-center gap-2 text-sm font-semibold">
            <input name="isActive" type="checkbox" defaultChecked={defaults.isActive} className="size-4 accent-accent" />
            Active
          </label>
          <SubmitButton>{defaults.id ? "Save" : "Add branch"}</SubmitButton>
        </div>
      )}
    </ActionForm>
  );
}
