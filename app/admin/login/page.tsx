import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main className="flex min-h-screen flex-col lg:flex-row">
      {/* Brand panel: navy with the yellow-block motif from the app's login screen */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-navy px-8 py-10 text-white lg:w-[44%] lg:px-14 lg:py-14">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-1/2 size-[520px] -translate-y-1/2 rounded-full border-2 border-dotted border-navy-3" />
        <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 size-[340px] -translate-y-1/2 rounded-full border-2 border-dotted border-[#3D4688]" />
        <p className="relative font-mono text-sm font-bold text-yellow">PRASHN · ADMIN</p>
        <div className="relative my-12">
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight lg:text-5xl">
            Every GATE paper.
            <br />
            <span className="text-yellow">Every answer.</span>
          </h1>
          <p className="mt-4 max-w-sm text-[15px] text-[#B9BEDA]">
            Manage previous-year papers, prep courses, lessons and practice questions for the Prashn app.
          </p>
        </div>
        <div className="relative flex flex-wrap gap-2">
          {["ME 2026", "CS 2025", "EE 2024", "CE 2023"].map((t) => (
            <span key={t} className="rounded-lg bg-navy-2 px-2.5 py-1.5 font-mono text-xs font-bold text-yellow">
              {t}
            </span>
          ))}
        </div>
      </section>

      <section className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-extrabold tracking-tight">Sign in</h2>
          <p className="mt-1 text-sm text-muted">Admin accounts only. App users sign in on their phone.</p>
          <Suspense>
            <LoginForm next={searchParams.then((s) => (typeof s.next === "string" ? s.next : undefined))} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
