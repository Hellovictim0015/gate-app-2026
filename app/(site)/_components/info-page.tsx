import type { ReactNode } from "react";
import { PlayStoreButton, SiteFooter, SiteNav } from "./site";

/** Plain content page of the marketing site: nav, a heading, the body, a download button and the footer. */
export function InfoPage({ kicker, title, children }: { kicker: string; title: string; children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <main className="mx-auto max-w-[900px] px-6 pt-12 pb-16">
        <span className="font-mono text-[13px] font-bold tracking-[0.06em] text-accent-ink">{kicker}</span>
        <h1 className="mt-2 text-[clamp(32px,4vw,46px)] leading-[1.1] font-extrabold tracking-tight text-navy">{title}</h1>
        <div className="mt-8 flex flex-col gap-6 text-[17px] leading-7 text-ink-2 [&_h2]:mt-3 [&_h2]:text-[22px] [&_h2]:font-extrabold [&_h2]:text-navy [&_li]:ml-5 [&_li]:list-disc [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2">
          {children}
        </div>
        <div className="mt-12">
          <PlayStoreButton />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
