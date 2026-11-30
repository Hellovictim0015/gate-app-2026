import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InfoPage } from "../../_components/info-page";
import { PAPERS } from "../../_components/papers";
import { SITE_URL } from "../../_components/seo";

type Params = { code: string };

const find = (code: string) => PAPERS.find(([c]) => c.toLowerCase() === code.toLowerCase());

export function generateStaticParams(): Params[] {
  return PAPERS.map(([code]) => ({ code: code.toLowerCase() }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const paper = find((await params).code);
  if (!paper) return {};
  const [code, name] = paper;
  const title = `GATE ${name} (${code}) Previous Year Papers & Mock Tests — GateX`;
  const description = `Solve GATE ${name} (${code}) previous year papers in full exam order, practise topic-wise MCQs and prepare for GATE 2027 with the GateX app.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/papers/${code.toLowerCase()}` },
    openGraph: { title, description, url: `/papers/${code.toLowerCase()}` },
    robots: { index: true, follow: true },
  };
}

export default async function BranchPage({ params }: { params: Promise<Params> }) {
  const paper = find((await params).code);
  if (!paper) notFound();
  const [code, name] = paper;
  const url = `${SITE_URL}/papers/${code.toLowerCase()}`;
  const others = PAPERS.filter(([c]) => c !== code).slice(0, 8);

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "GateX", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "GATE papers", item: `${SITE_URL}/papers` },
      { "@type": "ListItem", position: 3, name: `GATE ${name} (${code})`, item: url },
    ],
  };

  return (
    <InfoPage kicker={`GATE ${code}`} title={`GATE ${name} (${code}) previous year papers`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <p>
        GateX has previous year papers for GATE {name} ({code}). Open a year in the app, solve the full 65-question paper in the same order
        as the exam, and check the answer key, marks and negative marking. Newer papers have fewer years because the paper itself is newer.
      </p>

      <h2>What you get for GATE {code}</h2>
      <ul>
        <li>Full {code} previous year papers, newest first, with MCQ, MSQ and NAT questions.</li>
        <li>A timed exam mode with a 3-hour timer and a question palette.</li>
        <li>Full-length mock tests built from the pattern of past papers.</li>
        <li>GATE 2027 prep: visual lessons, the PYQs asked on each topic and 100 MCQs per topic.</li>
        <li>Results that show where you lost marks, so you know which topic to revise.</li>
      </ul>

      <h2>How to start</h2>
      <ul>
        <li>Download GateX from Google Play and sign in with your mobile number.</li>
        <li>Choose {name} ({code}) as your branch.</li>
        <li>Browse the papers and course for free; buy the {code} course once to open and attempt them.</li>
      </ul>

      <h2>Other GATE papers</h2>
      <div className="flex flex-wrap gap-2.5">
        {others.map(([c, n]) => (
          <Link
            key={c}
            href={`/papers/${c.toLowerCase()}`}
            className="flex h-11 items-center gap-2 rounded-full border-2 border-dotted border-accent bg-surface px-4 text-sm font-semibold hover:bg-accent-soft"
          >
            <span className="font-mono font-bold text-accent-ink">{c}</span>
            <span className="text-ink-2">{n}</span>
          </Link>
        ))}
        <Link href="/papers" className="flex h-11 items-center px-2 text-sm font-bold text-accent hover:text-accent-ink">
          All 30 papers →
        </Link>
      </div>
    </InfoPage>
  );
}
