import Link from "next/link";
import { SiteFooter, SiteNav } from "./(site)/_components/site";

export default function NotFound() {
  return (
    <div className="bg-bg text-ink">
      <SiteNav />
      <main className="mx-auto flex max-w-[900px] flex-col items-start gap-4 px-6 pt-16 pb-8">
        <span className="font-mono text-[13px] font-bold tracking-[0.06em] text-accent-ink">404</span>
        <h1 className="m-0 text-[clamp(32px,4vw,46px)] leading-[1.1] font-extrabold tracking-tight text-navy">Page not found</h1>
        <p className="m-0 text-[17px] leading-7 text-ink-2">The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="mt-2 flex h-[54px] items-center rounded-[14px] bg-ink px-[22px] text-base font-bold text-white hover:bg-navy-2">
          Back to home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
