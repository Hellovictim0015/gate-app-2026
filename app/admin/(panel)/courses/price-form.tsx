"use client";

import { saveCoursePrice } from "@/lib/admin/actions/payments";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { inputCls } from "@/components/admin/ui";

/** Inline price editor for one course (₹; 0 = free). */
export function PriceForm({ id, rupees }: { id: string; rupees: number }) {
  return (
    <ActionForm action={saveCoursePrice}>
      <div className="flex items-center gap-1.5">
        <input type="hidden" name="id" value={id} />
        <span className="text-sm font-bold text-muted">₹</span>
        <input name="price" type="number" min={0} step={1} defaultValue={rupees} required aria-label="Price in rupees" className={`${inputCls} h-8 w-24 font-mono`} />
        <SubmitButton variant="soft" small>
          Save
        </SubmitButton>
      </div>
    </ActionForm>
  );
}
