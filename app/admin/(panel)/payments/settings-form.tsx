"use client";

import { savePaymentSettings } from "@/lib/admin/actions/payments";
import { ActionForm, SubmitButton } from "@/components/admin/forms";
import { Field, inputCls } from "@/components/admin/ui";

export function PaymentSettingsForm({
  keyId,
  hasSecret,
  hasWebhookSecret,
  enabled,
}: {
  keyId: string;
  hasSecret: boolean;
  hasWebhookSecret: boolean;
  enabled: boolean;
}) {
  return (
    <ActionForm action={savePaymentSettings}>
      {(errors) => (
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Razorpay Key ID" error={errors.keyId} hint="Public key. Starts with rzp_test_ (test mode) or rzp_live_ (real money).">
              <input name="keyId" defaultValue={keyId} placeholder="rzp_test_XXXXXXXXXXXXXX" autoComplete="off" className={`${inputCls} font-mono`} />
            </Field>
            <Field
              label="Razorpay Key Secret"
              error={errors.keySecret}
              hint={hasSecret ? "Saved (hidden). Leave empty to keep it, or paste a new one to replace it." : "Not saved yet."}
            >
              <input
                name="keySecret"
                type="password"
                placeholder={hasSecret ? "••••••••••••••••" : "Paste the Key Secret"}
                autoComplete="new-password"
                className={`${inputCls} font-mono`}
              />
            </Field>
          </div>
          <Field
            label="Webhook secret"
            error={errors.webhookSecret}
            hint={hasWebhookSecret ? "Saved (hidden). Leave empty to keep it." : "Set the same value in the Razorpay dashboard webhook (see below)."}
          >
            <input
              name="webhookSecret"
              type="password"
              placeholder={hasWebhookSecret ? "••••••••" : "A secret you choose, 6+ characters"}
              autoComplete="new-password"
              className={`${inputCls} font-mono sm:max-w-md`}
            />
          </Field>
          <label className="flex items-center gap-2.5 text-sm font-semibold text-ink">
            <input type="checkbox" name="enabled" defaultChecked={enabled} className="size-4 accent-[var(--color-accent)]" />
            Payments ON (paid courses are locked until bought). OFF keeps every course open.
          </label>
          <div>
            <SubmitButton>Save payment settings</SubmitButton>
          </div>
        </div>
      )}
    </ActionForm>
  );
}
