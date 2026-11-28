import type { ReactNode } from "react";
import { SiteFooter, SiteNav } from "./site";

// Where users write for support, privacy requests and account deletion.
// TODO: set the real support address before the pages go live.
export const CONTACT_EMAIL = "support@example.com";
export const LEGAL_UPDATED = "28 November 2026";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-[760px] px-6 pt-14 pb-24">
        <h1 className="text-[34px] leading-tight font-extrabold tracking-tight text-navy">{title}</h1>
        <p className="mt-2 text-sm text-muted">Last updated: {LEGAL_UPDATED}</p>
        <div className="mt-8 flex flex-col gap-6 text-[16px] leading-7 text-ink-2 [&_h2]:mt-4 [&_h2]:text-[21px] [&_h2]:font-extrabold [&_h2]:text-navy [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5">
          {children}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
