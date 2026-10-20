"use client";

import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { ActionState } from "@/lib/admin/action-state";
import { btn, cx } from "./ui";

type FormAction = (state: ActionState, formData: FormData) => Promise<ActionState>;

/**
 * <form> bound to a server action through useActionState. Shows the result message and
 * passes field errors to children via a render prop.
 */
export function ActionForm({
  action,
  children,
  className,
  resetOnSuccess,
}: {
  action: FormAction;
  children: ReactNode | ((errors: Record<string, string>, pending: boolean) => ReactNode);
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok && resetOnSuccess) ref.current?.reset();
  }, [state, resetOnSuccess]);

  return (
    <form ref={ref} action={formAction} className={className}>
      {typeof children === "function" ? children(state?.fieldErrors ?? {}, pending) : children}
      <FormMessage state={state} />
    </form>
  );
}

export function FormMessage({ state }: { state: ActionState }) {
  const [visible, setVisible] = useState<ActionState>(null);
  useEffect(() => {
    if (!state) return;
    // Reflect the latest server result; success messages fade after a moment.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(state);
    if (state.ok) {
      const t = setTimeout(() => setVisible(null), 2500);
      return () => clearTimeout(t);
    }
  }, [state]);
  if (!visible?.message) return null;
  return (
    <p
      role={visible.ok ? "status" : "alert"}
      className={cx(
        "mt-3 rounded-xl px-3 py-2 text-sm font-semibold",
        visible.ok ? "bg-ok-bg text-ok-ink" : "bg-bad-bg text-bad-ink",
      )}
    >
      {visible.message}
    </p>
  );
}

export function SubmitButton({
  children,
  variant = "primary",
  className,
  small,
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "soft" | "danger";
  className?: string;
  small?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={cx(btn[variant], small && btn.small, className)}>
      {pending ? "Saving…" : children}
    </button>
  );
}

/** One-button form for toggles and deletes; asks for confirmation when `confirm` is set. */
export function ActionButton({
  action,
  fields,
  children,
  confirm,
  variant = "secondary",
  small = true,
}: {
  action: (formData: FormData) => Promise<void>;
  fields?: Record<string, string>;
  children: ReactNode;
  confirm?: string;
  variant?: "primary" | "secondary" | "soft" | "danger";
  small?: boolean;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (confirm && !window.confirm(confirm)) e.preventDefault();
      }}
    >
      {Object.entries(fields ?? {}).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      <SubmitButton variant={variant} small={small}>
        {children}
      </SubmitButton>
    </form>
  );
}
