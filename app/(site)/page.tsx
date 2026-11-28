import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowIcon,
  PlayStoreButton,
  Ring,
  SITE_LINKS,
  SectionHeading,
  SiteFooter,
  SiteNav,
} from "./_components/site";

export const metadata: Metadata = {
  title: { absolute: "GateX — GATE previous year papers" },
  description:
    "Every GATE paper from the last 10 years in one app. Solve full 65-question papers for all 30 GATE papers and prepare for GATE 2027 with visual lessons and 100 MCQs per topic.",
  robots: { index: true, follow: true },
};

const PAPERS: [string, string][] = [
  ["AE", "Aerospace"],
  ["AG", "Agricultural"],
  ["AR", "Architecture & Planning"],
  ["BM", "Biomedical"],
  ["BT", "Biotechnology"],
  ["CE", "Civil"],
  ["CH", "Chemical"],
  ["CS", "Computer Science & IT"],
  ["CY", "Chemistry"],
  ["DA", "Data Science & AI"],
  ["EC", "Electronics & Comm."],
  ["EE", "Electrical"],
  ["ES", "Environmental Science"],
  ["EY", "Ecology & Evolution"],
  ["GE", "Geomatics"],
  ["GG", "Geology & Geophysics"],
  ["IN", "Instrumentation"],
  ["MA", "Mathematics"],
  ["ME", "Mechanical"],
  ["MN", "Mining"],
  ["MT", "Metallurgical"],
  ["NM", "Naval Arch. & Marine"],
  ["PE", "Petroleum"],
  ["PH", "Physics"],
  ["PI", "Production & Industrial"],
  ["ST", "Statistics"],
  ["TF", "Textile & Fibre"],
  ["XE", "Engineering Sciences"],
  ["XH", "Humanities & Social Sci."],
  ["XL", "Life Sciences"],
];

const PHONE_BRANCHES: [string, string][] = [
  ["ME", "Mechanical"],
  ["CE", "Civil"],
  ["CS", "Computer Science"],
  ["EE", "Electrical"],
];

const FEATURES = [
  {
    title: "Full papers, exam order",
    text: "All 65 questions with MCQ, MSQ and NAT types, marks and negative marking shown on each.",
    icon: "M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6",
    tone: "bg-accent-soft text-accent-ink",
  },
  {
    title: "Timed exam mode",
    text: "A 3-hour timer and question palette, so practice feels like the real test.",
    icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
    tone: "bg-[#FDEFD3] text-[#7A4A00]",
  },
  {
    title: "Visual topic lessons",
    text: "Short lessons with grids, charts, formulas and worked examples instead of long notes.",
    icon: "M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6",
    tone: "bg-ok-bg text-ok-ink",
  },
  {
    title: "100 MCQs per topic",
    text: "Graded easy to hard, with an explanation for every answer.",
    icon: "M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9",
    tone: "bg-accent-soft text-accent-ink",
  },
  {
    title: "Know your weak spots",
    text: "Practice summaries show where you lost marks and which lesson to revisit.",
    icon: "M3 12h4l3-8 4 16 3-8h4",
    tone: "bg-bad-bg text-bad-ink",
  },
  {
    title: "Save and resume",
    text: "Bookmark questions and pick up any paper or practice set where you left off.",
    icon: "M6 3h12v18l-6-4-6 4z",
    tone: "bg-[#FDEFD3] text-[#7A4A00]",
  },
];

const PREP_STEPS = [
  ["01", "Visual lesson for every topic"],
  ["02", "PYQs asked on that topic, 2017–2026"],
  ["03", "100 MCQs: easy, medium and hard"],
];

const STATS = [
  { value: "30", label: "GATE papers", sub: "Every branch in one app" },
  { value: "10", label: "Years of PYQs", sub: "2017 to 2026, newest first" },
  { value: "65", label: "Questions per paper", sub: "Full paper, 100 marks" },
  { value: "100", label: "MCQs per topic", sub: "In the GATE 2027 prep" },
];

const FAQS = [
  {
    q: "Which GATE papers are available?",
    a: "All 30 GATE papers, with up to 10 years of previous papers for each. Newer papers such as Data Science & AI have fewer years because the paper itself is newer.",
  },
  {
    q: "Do I get the full paper or only selected questions?",
    a: "The full paper: all 65 questions, General Aptitude and the core section, in the same order as the exam.",
  },
  {
    q: "What is in the GATE 2027 prep section?",
    a: "Branch-wise courses split into subjects and topics. Each topic has a visual lesson, the PYQs asked on it and a 100-question MCQ practice set.",
  },
  {
    q: "How do I log in?",
    a: "With your mobile number. We send a 6-digit OTP; there is no password to remember.",
  },
];

// Placeholder QR pattern from the design, 9 × 9. Replace with the real QR code before going live.
const QR_PATTERN = "111010111100110001101011101000101011100011101110110010110100011101110100111011101";

const chip = "font-mono text-[13px] font-bold text-[#2A1F06] bg-[#FAD48A] rounded-[10px] px-3 py-2";
const card = "flex flex-col rounded-[26px] border border-line bg-surface p-[26px] gap-[18px]";
const demo = "h-[170px] rounded-[18px] bg-bg p-[18px]";
const stepLabel = "font-mono text-[13px] font-bold text-[#9A5B00]";
const stepTitle = "m-0 text-[22px] font-extrabold tracking-[-0.02em]";
const stepText = "m-0 text-[15px] leading-[1.6] text-muted";

export default function HomePage() {
  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <Hero />

      <section className="mx-auto flex max-w-[1200px] flex-col gap-7 px-6 pt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading kicker="ALL 30 GATE PAPERS">Whatever your branch, it&apos;s here</SectionHeading>
          <Link href={SITE_LINKS.papers} className="text-[15px] font-bold text-accent hover:text-accent-ink">
            See all papers →
          </Link>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {PAPERS.map(([code, name]) => (
            <Link
              key={code}
              href={SITE_LINKS.papers}
              className="flex h-12 items-center gap-2.5 rounded-full border-2 border-dotted border-accent bg-surface px-4 text-sm font-semibold transition-colors hover:bg-accent-soft"
            >
              <span className="font-mono font-bold text-accent-ink">{code}</span>
              <span className="text-ink-2">{name}</span>
            </Link>
          ))}
        </div>
      </section>

      <HowItWorks />

      <section className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pt-[100px]">
        <SectionHeading kicker="FEATURES" className="max-w-[640px]">
          Everything you need between now and exam day
        </SectionHeading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col gap-3 rounded-[22px] border border-line bg-surface p-6">
              <span className={`flex size-12 items-center justify-center rounded-[14px] ${f.tone}`}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={f.icon} />
                </svg>
              </span>
              <h3 className="m-0 text-lg font-extrabold">{f.title}</h3>
              <p className="m-0 text-[14.5px] leading-[1.6] text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <PrepBand />

      <section className="mx-auto max-w-[1200px] px-6 pt-[100px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-1.5 rounded-3xl border-2 border-dotted border-accent bg-surface p-[26px]"
            >
              <span className="font-mono text-5xl font-bold tracking-[-0.03em] text-ink">{s.value}</span>
              <span className="text-base font-bold">{s.label}</span>
              <span className="text-sm text-muted">{s.sub}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-[880px] flex-col gap-7 px-6 pt-[100px]">
        <SectionHeading kicker="FAQ" center>
          Questions students ask
        </SectionHeading>
        <div className="flex flex-col gap-3">
          {FAQS.map((f, i) => (
            // `name` makes the group an exclusive accordion: opening one closes the others.
            <details
              key={f.q}
              name="home-faq"
              open={i === 0}
              className="group overflow-hidden rounded-[18px] border border-line bg-surface"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-[22px] py-[18px] text-[17px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xl font-bold text-accent-ink transition-transform duration-200 group-open:rotate-45 group-open:bg-accent group-open:text-white"
                >
                  +
                </span>
              </summary>
              <p className="m-0 px-[22px] pb-5 text-[15px] leading-[1.65] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <DownloadBand />

      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-b-[48px] bg-yellow">
      <Ring className="-top-40 -right-[180px] size-[720px] border-[#D99A2B]" />
      <Ring className="-top-10 -right-[60px] size-[480px] border-[#D99A2B]" />

      <SiteNav />

      <div className="relative mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-6 pt-12 pb-[88px]">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-[26px]">
          <span className="flex items-center gap-2 self-start rounded-full border-2 border-dotted border-accent bg-surface px-3.5 py-2 text-[13px] font-bold text-accent-ink">
            <span className="size-2 shrink-0 rounded-full bg-accent" />
            GATE 2026 papers added · GATE 2027 prep is live
          </span>
          <h1 className="m-0 text-[clamp(40px,5.6vw,70px)] leading-[1.04] font-extrabold tracking-[-0.04em]">
            Every GATE paper.
            <br />
            Last 10 years.
            <br />
            <span className="text-accent">One tap.</span>
          </h1>
          <p className="m-0 max-w-[520px] text-lg leading-[1.6] text-[#3D2E0B]">
            Pick your branch, open any year and solve the full 65-question paper. Then prepare for GATE 2027 with
            topic lessons, visuals and 100 MCQs per topic.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <PlayStoreButton />
            <Link
              href={SITE_LINKS.papers}
              className="inline-flex h-[60px] items-center gap-2 rounded-2xl bg-surface px-[22px] text-base font-bold text-ink hover:text-accent-ink"
            >
              Browse papers
              <ArrowIcon />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <span className={chip}>30 papers</span>
            <span className={chip}>65 Q · 100 marks</span>
            <span className={chip}>MCQ · MSQ · NAT</span>
          </div>
        </div>

        <div className="flex flex-[1_1_380px] justify-center">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}

function PhoneMockup() {
  return (
    <div className="relative h-[620px] w-full max-w-[460px]" aria-hidden="true">
      <div className="absolute top-1/2 left-1/2 -mt-[220px] -ml-[220px] size-[440px] rounded-full border-2 border-dotted border-[#B57A10]" />

      <div className="absolute top-0 left-1/2 -ml-[150px] h-[620px] w-[300px] rounded-[46px] bg-navy p-3 shadow-[0_30px_60px_rgba(16,22,51,0.35)]">
        <div className="flex size-full flex-col overflow-hidden rounded-[36px] bg-bg">
          <div className="flex flex-col gap-2.5 rounded-b-[22px] bg-yellow px-4 pt-[22px] pb-[18px]">
            <div className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/gatex-logo.png" alt="" width={26} height={26} className="size-[26px] rounded-full" />
              <span className="text-sm font-extrabold">GateX</span>
            </div>
            <span className="text-lg leading-[1.15] font-extrabold tracking-[-0.02em]">
              Every GATE paper.
              <br />
              One tap.
            </span>
            <span className="h-8 rounded-[10px] bg-surface" />
          </div>
          <div className="flex flex-col gap-[9px] p-3.5">
            <div className="flex flex-col gap-1.5 rounded-[14px] bg-navy p-3">
              <span className="text-[9px] font-bold tracking-[0.08em] text-yellow">CURRENT EXAM PREP</span>
              <span className="text-xs font-extrabold text-white">Prepare for GATE 2027</span>
              <span className="h-[22px] rounded-[7px] bg-yellow" />
            </div>
            {PHONE_BRANCHES.map(([code, name]) => (
              <div
                key={code}
                className="flex items-center gap-[9px] rounded-xl border-2 border-dotted border-accent bg-surface px-2.5 py-[9px]"
              >
                <span className="flex h-[26px] w-[30px] items-center justify-center rounded-[7px] bg-accent-soft font-mono text-[10px] font-bold text-accent-ink">
                  {code}
                </span>
                <span className="text-[11px] font-bold">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute top-[92px] left-0 flex items-center gap-3 rounded-[18px] bg-surface px-4 py-3.5 shadow-[0_16px_36px_rgba(16,22,51,0.16)]">
        <span className="flex h-10 w-[46px] flex-col items-center justify-center rounded-[10px] bg-accent-soft font-mono leading-[1.1] text-accent-ink">
          <span className="text-[9px] font-bold">ME</span>
          <span className="text-[13px] font-bold">2026</span>
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-extrabold">Mechanical 2026</span>
          <span className="text-xs font-semibold text-muted">65 questions · 3 hrs</span>
        </span>
      </div>

      <div className="absolute top-[300px] right-0 flex items-center gap-3 rounded-[18px] bg-surface p-3.5 shadow-[0_16px_36px_rgba(16,22,51,0.16)]">
        <svg width="54" height="54" viewBox="0 0 54 54">
          <circle cx="27" cy="27" r="21" fill="none" stroke="#E9EBF2" strokeWidth="7" />
          <circle
            cx="27"
            cy="27"
            r="21"
            fill="none"
            stroke="#3B3FD8"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="95 132"
            transform="rotate(-90 27 27)"
          />
        </svg>
        <span className="flex flex-col gap-0.5">
          <span className="font-mono text-lg font-bold">72/100</span>
          <span className="text-xs font-semibold text-muted">Practice score</span>
        </span>
      </div>

      <div className="absolute bottom-[70px] left-3.5 flex items-center gap-2.5 rounded-2xl bg-navy px-3.5 py-3 text-white shadow-[0_16px_36px_rgba(16,22,51,0.25)]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#F5B544"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12l5 5 9-10" />
        </svg>
        <span className="text-[13px] font-bold">Correct · +2 marks</span>
      </div>
    </div>
  );
}

function HowItWorks() {
  const branchTile = "flex h-[52px] items-center justify-center rounded-xl font-mono font-bold";
  return (
    <section className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pt-[100px]">
      <SectionHeading kicker="HOW IT WORKS" className="max-w-[640px]">
        From branch to full paper in three taps
      </SectionHeading>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
        <div className={card}>
          <div className={`${demo} grid grid-cols-2 content-center gap-2.5`} aria-hidden="true">
            {["ME", "CS", "CE", "EE"].map((c) => (
              <span
                key={c}
                className={`${branchTile} ${
                  c === "CS" ? "bg-accent text-white" : "border-2 border-dotted border-accent bg-surface text-accent-ink"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
          <span className={stepLabel}>STEP 01</span>
          <h3 className={stepTitle}>Pick your branch</h3>
          <p className={stepText}>
            All 30 GATE papers on the home screen, from Mechanical and Civil to Computer Science and Chemical.
          </p>
        </div>

        <div className={card}>
          <div className={`${demo} flex flex-col justify-center gap-2`} aria-hidden="true">
            {["2026", "2025", "2024"].map((y, i) => (
              <div
                key={y}
                className={`flex h-10 items-center justify-between rounded-[10px] px-3.5 ${
                  i === 0 ? "bg-accent text-white" : "border border-line bg-surface text-ink"
                }`}
              >
                <span className="font-mono text-sm font-bold">CS {y}</span>
                <span className="text-xs font-semibold">65 Q</span>
              </div>
            ))}
          </div>
          <span className={stepLabel}>STEP 02</span>
          <h3 className={stepTitle}>Open any year</h3>
          <p className={stepText}>
            Up to 10 years of papers per branch, newest first, so the latest pattern is always on top.
          </p>
        </div>

        <div className={card}>
          <div className={`${demo} grid grid-cols-7 content-center gap-1.5`} aria-hidden="true">
            {Array.from({ length: 21 }, (_, i) => (
              <span
                key={i}
                className={`h-[26px] rounded-md ${
                  i < 9 ? "bg-accent" : i === 9 || i === 12 ? "bg-yellow" : "border border-line-2 bg-surface"
                }`}
              />
            ))}
          </div>
          <span className={stepLabel}>STEP 03</span>
          <h3 className={stepTitle}>Solve all 65 questions</h3>
          <p className={stepText}>Practice with instant answers or take it timed, just like the real 3-hour exam.</p>
        </div>
      </div>
    </section>
  );
}

function PrepBand() {
  const option = "flex h-8 items-center rounded-[9px] px-2.5 text-xs";
  return (
    <section className="mx-auto mt-[100px] max-w-[1200px] px-6">
      <div className="relative flex flex-wrap items-center gap-12 overflow-hidden rounded-[40px] bg-navy p-[clamp(28px,5vw,64px)] text-white">
        <Ring className="-bottom-[200px] -left-[120px] size-[460px] border-navy-3" />
        <div className="relative flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
          <span className="font-mono text-[13px] font-bold tracking-[0.06em] text-yellow">
            CURRENT EXAM PREP · GATE 2027
          </span>
          <h2 className="m-0 text-[clamp(30px,3.6vw,46px)] leading-[1.1] font-extrabold tracking-[-0.03em]">
            Learn a topic. See it. Then solve 100 MCQs on it.
          </h2>
          <p className="m-0 text-[17px] leading-[1.6] text-[#B8BEE0]">
            Every subject is broken into topics. Each topic has a short visual lesson, the PYQs asked on it, and a
            100-question practice set from easy to hard.
          </p>
          <div className="flex flex-col gap-3">
            {PREP_STEPS.map(([n, text]) => (
              <div key={n} className="flex items-center gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1F2752] font-mono text-[13px] font-bold text-yellow">
                  {n}
                </span>
                <span className="text-base font-semibold">{text}</span>
              </div>
            ))}
          </div>
          <Link
            href={SITE_LINKS.prep}
            className="flex h-[54px] items-center gap-2 self-start rounded-[14px] bg-yellow px-[22px] text-base font-bold text-navy transition-colors hover:bg-[#F8C468]"
          >
            Explore GATE 2027 prep
            <ArrowIcon />
          </Link>
        </div>

        <div className="relative flex flex-[1_1_380px] flex-wrap justify-center gap-[18px]" aria-hidden="true">
          <div className="flex w-[230px] -rotate-4 flex-col gap-2.5 rounded-[26px] bg-surface p-4 text-ink">
            <span className="font-mono text-[10px] font-bold text-accent-ink">02 · SEE IT</span>
            <span className="text-[13px] font-extrabold">25% of a 10 × 10 grid</span>
            <div className="grid grid-cols-10 gap-[3px]">
              {Array.from({ length: 100 }, (_, i) => (
                <span
                  key={i}
                  className={`h-[15px] rounded-[3px] ${i % 10 < 5 && Math.floor(i / 10) < 5 ? "bg-accent" : "bg-[#E9EBF2]"}`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-muted">25 of 100 = 25% = 1/4</span>
          </div>
          <div className="mt-10 flex w-[230px] rotate-3 flex-col gap-2.5 rounded-[26px] bg-surface p-4 text-ink">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Question 7 of 100</span>
              <span className="font-mono text-[11px] text-muted">7%</span>
            </div>
            <span className="block h-1.5 overflow-hidden rounded-full bg-[#E9EBF2]">
              <span className="block h-full w-[7%] bg-accent" />
            </span>
            <span className="text-[12.5px] leading-[1.4] font-bold">+10% then −10%. Net change?</span>
            <span className={`${option} border border-line font-semibold`}>(A) No change</span>
            <span className={`${option} border-2 border-ok bg-ok-bg font-bold text-ok-ink`}>(B) 1% decrease</span>
            <span className={`${option} border border-line font-semibold`}>(C) 1% increase</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DownloadBand() {
  return (
    <section id="download" className="mx-auto mt-[100px] max-w-[1200px] scroll-mt-6 px-6">
      <div className="relative flex flex-wrap items-center gap-10 overflow-hidden rounded-[40px] bg-yellow p-[clamp(28px,5vw,64px)]">
        <Ring className="-top-[120px] -right-20 size-[420px] border-[#B57A10]" />
        <div className="relative flex min-w-0 flex-[1_1_460px] flex-col gap-5">
          <h2 className="m-0 text-[clamp(32px,4vw,52px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
            Your next GATE paper is one download away
          </h2>
          <p className="m-0 text-[17px] leading-[1.6] text-[#3D2E0B]">
            Login with your mobile number and OTP. No password, and your progress stays synced.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <PlayStoreButton size="lg" />
            <span className="text-sm font-semibold text-[#3D2E0B]">Android · iOS coming later</span>
          </div>
        </div>
        <div className="relative flex flex-[0_1_220px] flex-col items-center gap-3">
          <div
            role="img"
            aria-label="QR code placeholder"
            className="grid size-[180px] grid-cols-9 gap-[3px] rounded-3xl bg-surface p-[18px]"
          >
            {Array.from(QR_PATTERN, (bit, i) => (
              <span key={i} className={`aspect-square rounded-[2px] ${bit === "1" ? "bg-ink" : ""}`} />
            ))}
          </div>
          <span className="text-[13px] font-bold text-[#3D2E0B]">Scan to download · [QR placeholder]</span>
        </div>
      </div>
    </section>
  );
}
