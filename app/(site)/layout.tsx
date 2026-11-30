import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "./_components/seo";
import { PLAY_STORE_URL } from "./_components/site";

// Defaults for every public page: social previews, keywords and the site's structured data.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "GateX",
  keywords: [
    "GATE previous year papers",
    "GATE PYQ",
    "GATE 2027 preparation",
    "GATE mock test",
    "GATE question papers with solutions",
    "GATE topic wise questions",
    "GATE practice MCQs",
    "GATE app",
    "GateX",
  ],
  authors: [{ name: "TechByteX Software Solutions", url: "https://techbytex.in" }],
  openGraph: {
    type: "website",
    siteName: "GateX",
    locale: "en_IN",
    images: [{ url: "/gatex-logo.png", width: 512, height: 512, alt: "GateX" }],
  },
  twitter: { card: "summary", images: ["/gatex-logo.png"] },
};

const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GateX",
    legalName: "TechByteX Software Solutions",
    url: SITE_URL,
    logo: `${SITE_URL}/gatex-logo.png`,
    email: "techbytexsoftware@gmail.com",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GateX",
    url: SITE_URL,
    inLanguage: "en-IN",
  },
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "GateX 2027: PYQ & Mock Tests",
    operatingSystem: "ANDROID",
    applicationCategory: "EducationalApplication",
    url: PLAY_STORE_URL,
    description:
      "GATE previous year papers for all 30 papers, topic-wise lessons, 100 MCQs per topic and full mock tests for GATE 2027.",
  },
];

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />
      {children}
    </>
  );
}
