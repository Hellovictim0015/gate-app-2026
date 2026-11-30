import type { Metadata } from "next";
import { InfoPage } from "../_components/info-page";

export const metadata: Metadata = {
  title: { absolute: "About — GateX" },
  description: "GateX is a GATE exam preparation app by TechByteX Software Solutions.",
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <InfoPage kicker="ABOUT" title="About GateX">
      <p>
        GateX is a GATE exam preparation app made by TechByteX Software Solutions. Our idea is simple: learn the concepts, solve the
        previous year questions, ace the mock tests, and crack GATE.
      </p>
      <p>
        The app brings previous year papers for all 30 GATE papers, topic-wise lessons and practice, full-length mock tests and a results
        screen that shows how you are improving, all in one place and for your own branch.
      </p>
      <h2>What we sell</h2>
      <p>
        GateX courses are one-time digital purchases for a branch: previous year papers, mock tests, topic lessons and practice, unlocked
        inside the app after payment. Browsing papers and the course outline is free. The price of a course is shown in the app before you
        pay, in Indian rupees, and payments are handled by Razorpay.
      </p>
      <h2>Who we are</h2>
      <p>GateX is run by TechByteX Software Solutions, India. Write to us any time from the Contact page.</p>
      <p>
        GateX is not affiliated with or endorsed by the organising institutes of GATE. Question papers are used for educational
        preparation.
      </p>
    </InfoPage>
  );
}
