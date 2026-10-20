"use client";

import { use, useActionState } from "react";
import { login } from "@/lib/admin/actions/auth";
import { Field, btn, inputCls } from "@/components/admin/ui";

export function LoginForm({ next }: { next: Promise<string | undefined> }) {
  const nextPath = use(next);
  const [state, action, pending] = useActionState(login, null);

  return (
    <form action={action} className="mt-8 flex flex-col gap-4">
      {nextPath && <input type="hidden" name="next" value={nextPath} />}
      <Field label="Email">
        <input
          key={state?.at}
          name="email"
          type="email"
          autoComplete="username"
          defaultValue={state?.values?.email}
          required
          className={inputCls}
        />
      </Field>
      <Field label="Password">
        <input name="password" type="password" autoComplete="current-password" required className={inputCls} />
      </Field>
      {state && !state.ok && (
        <p role="alert" className="rounded-xl bg-bad-bg px-3 py-2 text-sm font-semibold text-bad-ink">
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${btn.primary} h-12 text-[15px]`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
