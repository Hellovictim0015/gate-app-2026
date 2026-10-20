import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

// Server-safe building blocks for the admin UI, styled with the Prashn tokens from globals.css.

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const btnBase =
  "inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl text-sm font-bold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
export const btn = {
  primary: `${btnBase} bg-accent text-white hover:bg-accent-hover`,
  secondary: `${btnBase} bg-surface text-ink-2 border border-line hover:border-line-2 hover:bg-bg`,
  soft: `${btnBase} bg-accent-soft text-accent-ink hover:bg-[#dfe0fb]`,
  danger: `${btnBase} bg-surface text-bad-ink border border-line hover:bg-bad-bg hover:border-bad`,
  small: "h-8 px-3 rounded-lg text-xs",
};

export function LinkButton({
  variant = "secondary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof btn }) {
  return <Link {...props} className={cx(btn[variant], className)} />;
}

export function PageHeader({
  title,
  eyebrow,
  description,
  actions,
  back,
}: {
  title: ReactNode;
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  back?: { href: string; label: string };
}) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        {back && (
          <Link href={back.href} className="mb-2 inline-block text-sm font-semibold text-muted hover:text-accent-ink">
            ← {back.label}
          </Link>
        )}
        {eyebrow && <p className="text-xs font-bold uppercase tracking-wider text-muted">{eyebrow}</p>}
        <h1 className="text-2xl font-extrabold tracking-tight text-ink">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

export function Card({ title, actions, children, className }: { title?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx("rounded-2xl border border-line bg-surface", className)}>
      {(title || actions) && (
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
          <h2 className="text-sm font-extrabold text-ink">{title}</h2>
          {actions}
        </div>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

const badgeTones = {
  neutral: "bg-bg text-ink-2 border border-line",
  accent: "bg-accent-soft text-accent-ink",
  ok: "bg-ok-bg text-ok-ink",
  bad: "bg-bad-bg text-bad-ink",
  warn: "bg-warn-bg text-warn-ink",
  navy: "bg-navy text-white",
  yellow: "bg-yellow text-yellow-ink",
};
export function Badge({ tone = "neutral", mono, children }: { tone?: keyof typeof badgeTones; mono?: boolean; children: ReactNode }) {
  return (
    <span className={cx("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold", mono && "font-mono", badgeTones[tone])}>
      {children}
    </span>
  );
}

export const PublishedBadge = ({ published }: { published: boolean }) =>
  published ? <Badge tone="ok">Published</Badge> : <Badge tone="warn">Draft</Badge>;

export function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full text-left text-sm [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3 [&_th]:text-xs [&_th]:font-bold [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-muted [&_thead]:border-b [&_thead]:border-line [&_tbody_tr]:border-b [&_tbody_tr]:border-line [&_tbody_tr:last-child]:border-0 [&_tbody_tr:hover]:bg-bg/60">
        {children}
      </table>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border-2 border-dotted border-line-2 bg-surface px-6 py-10 text-center text-sm text-muted">{children}</div>;
}

// ── Form fields ──

export const inputCls =
  "h-10 w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 disabled:bg-bg";
export const textareaCls =
  "w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20";

export function Field({ label, hint, error, children, className }: { label: ReactNode; hint?: ReactNode; error?: string; children: ReactNode; className?: string }) {
  return (
    <label className={cx("flex flex-col gap-1.5", className)}>
      <span className="text-xs font-bold text-ink-2">{label}</span>
      {children}
      {hint && !error && <span className="text-xs text-muted">{hint}</span>}
      {error && <span className="text-xs font-semibold text-bad-ink">{error}</span>}
    </label>
  );
}

export function Stat({ label, value, sub, href }: { label: string; value: ReactNode; sub?: ReactNode; href?: string }) {
  const body = (
    <>
      <p className="text-xs font-bold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-2 font-mono text-3xl font-bold text-ink">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </>
  );
  const cls = "block rounded-2xl border border-line bg-surface p-5";
  return href ? (
    <Link href={href} className={cx(cls, "hover:border-accent")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export const fmtDate = (d: Date | null | undefined) =>
  d ? new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(d) : "—";

export const fmtDuration = (sec: number) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  return h ? `${h}h ${m}m` : `${m}m ${sec % 60}s`;
};
