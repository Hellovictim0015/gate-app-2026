"use client";

import { setAllCoursePrices } from "@/lib/admin/actions/payments";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field, inputCls } from "@/components/admin/ui";

export function DefaultPriceForm({ current }: { current: number | null }) {
  return (
    <ActionForm action={setAllCoursePrices}>
      {(errors) => (
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Price for every course (₹)" error={errors.price} hint="0 makes all courses free. Change one course on the Courses page.">
            <input name="price" type="number" min={0} step={1} defaultValue={current ?? 999} required className={`${inputCls} w-40 font-mono`} />
          </Field>
          <SubmitButton variant="secondary">Apply to all courses</SubmitButton>
        </div>
      )}
    </ActionForm>
  );
}
