import Link from "next/link";
import type { ReactNode } from "react";

// Shared parts of the public marketing site (website-design/README.md "Shared parts").

// The app on Google Play. Every download button and the QR code point here.
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.techbytex.gatex";

export const SITE_LINKS = {
  home: "/",
  papers: "/papers",
  prep: "/gate-2027-prep",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy-policy",
  terms: "/terms",
  refund: "/refund-policy",
  shipping: "/shipping-policy",
  deleteAccount: "/delete-account",
  download: PLAY_STORE_URL,
} as const;

export function PlayIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F5B544"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4l13 8-13 8z" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/gatex-logo.png" alt="" width={42} height={42} className="size-[42px] rounded-full" />
      <span className="text-[22px] font-extrabold tracking-[-0.02em]">GateX</span>
    </span>
  );
}

export function PlayStoreButton({ size = "md" }: { size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-3 rounded-2xl bg-ink text-white transition-colors hover:bg-navy-2 ${
        lg ? "h-16 pr-6 pl-5" : "h-[60px] pr-[22px] pl-[18px]"
      }`}
    >
      <PlayIcon size={lg ? 30 : 28} />
      <span className="flex flex-col leading-[1.1]">
        <span className="text-[11px] font-semibold tracking-[0.06em] text-[#C9CDF2]">DOWNLOAD ON</span>
        <span className={`font-extrabold ${lg ? "text-xl" : "text-[19px]"}`}>Play Store</span>
      </span>
    </a>
  );
}

/** Dotted circle used as background decoration. Position and size come from className. */
export function Ring({ className }: { className: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute rounded-full border-2 border-dotted ${className}`} />;
}

export function SectionHeading({
  kicker,
  children,
  center = false,
  className = "",
}: {
  kicker: string;
  children: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2.5 ${center ? "items-center text-center" : ""} ${className}`}>
      <span className="font-mono text-[13px] font-bold tracking-[0.06em] text-accent-ink">{kicker}</span>
      <h2 className="m-0 text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-extrabold tracking-[-0.03em]">{children}</h2>
    </div>
  );
}

const NAV = [
  { href: SITE_LINKS.papers, label: "PYQ Papers" },
  { href: SITE_LINKS.prep, label: "GATE 2027 Prep" },
  { href: SITE_LINKS.about, label: "About" },
  { href: SITE_LINKS.contact, label: "Contact" },
];

/** Main nav for pages with a yellow hero (Home, Papers): it sits inside the hero. Links collapse into a menu on phones. */
export function SiteNav() {
  const playButton = (
    <a
      href={SITE_LINKS.download}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-[46px] items-center gap-2 rounded-xl bg-ink px-[18px] text-sm font-bold whitespace-nowrap text-white transition-colors hover:bg-navy-2"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5B544" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 4l13 8-13 8z" />
      </svg>
      Get the app
    </a>
  );
  return (
    <nav aria-label="Main" className="relative z-20 mx-auto max-w-[1200px] px-6 py-5">
      <div className="flex items-center justify-between gap-4">
        <Link href={SITE_LINKS.home} className="text-ink">
          <Logo />
        </Link>
        <div className="hidden items-center gap-x-7 text-[15px] font-semibold md:flex">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="text-[#2A1F06] hover:text-accent-ink">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="hidden md:block">{playButton}</div>

        <details className="group relative md:hidden">
          <summary
            aria-label="Menu"
            className="flex size-[46px] cursor-pointer list-none items-center justify-center rounded-xl bg-ink text-white [&::-webkit-details-marker]:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
              <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <div className="absolute top-[58px] right-0 flex w-[min(327px,calc(100vw-48px))] flex-col gap-1 rounded-2xl bg-surface p-3 shadow-[0_20px_40px_rgba(16,22,51,0.2)]">
            {NAV.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl px-4 py-3 text-base font-semibold text-ink hover:bg-accent-soft">
                {l.label}
              </Link>
            ))}
            <div className="p-1 pt-2">{playButton}</div>
          </div>
        </details>
      </div>
    </nav>
  );
}

const FOOTER_COLUMNS = [
  {
    title: "PRODUCT",
    links: [
      { href: SITE_LINKS.papers, label: "PYQ Papers" },
      { href: SITE_LINKS.prep, label: "GATE 2027 Prep" },
      { href: SITE_LINKS.download, label: "Download app" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { href: SITE_LINKS.about, label: "About" },
      { href: SITE_LINKS.contact, label: "Contact" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { href: SITE_LINKS.privacy, label: "Privacy Policy" },
      { href: SITE_LINKS.terms, label: "Terms of Use" },
      { href: SITE_LINKS.refund, label: "Cancellation & Refund" },
      { href: SITE_LINKS.shipping, label: "Shipping & Delivery" },
      { href: SITE_LINKS.deleteAccount, label: "Delete account" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-[100px] rounded-t-[48px] bg-navy text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 pt-16 pb-8">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[360px] flex-[1_1_280px] flex-col gap-3.5">
            <Logo tone="dark" />
            <p className="m-0 text-[14.5px] leading-[1.6] text-[#B8BEE0]">
              GATE previous year papers and topic-wise preparation for all 30 papers.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-12 gap-y-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="flex flex-col gap-3 text-[14.5px]">
                <span className="text-xs font-bold tracking-[0.08em] text-yellow">{col.title}</span>
                {col.links.map((l) =>
                  l.href.startsWith("http") ? (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-[#DDE0F5] hover:text-white">
                      {l.label}
                    </a>
                  ) : (
                    <Link key={l.href} href={l.href} className="text-[#DDE0F5] hover:text-white">
                      {l.label}
                    </Link>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="h-px bg-[#232B5C]" />
        <div className="flex flex-wrap justify-between gap-3 text-[13px] text-[#9AA0C8]">
          <span>© 2026 GateX. All rights reserved.</span>
          <span>Not affiliated with IISc, the IITs or the GATE organising institute.</span>
          <span>
            Designed &amp; developed by{" "}
            <a href="https://techbytex.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#DDE0F5] hover:text-white">
              TechByteX
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
