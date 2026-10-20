import { Suspense, type ReactNode } from "react";

/** Admin pages read the session and the database at request time, so their body streams behind Suspense. */
export function PageShell({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;
}

export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="animate-pulse">
      <div className="mb-2 h-3 w-24 rounded bg-line" />
      <div className="mb-8 h-7 w-64 rounded-lg bg-line" />
      <div className="grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 rounded-2xl bg-surface" />
        ))}
      </div>
      <div className="mt-6 h-64 rounded-2xl bg-surface" />
    </div>
  );
}
