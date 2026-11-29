import type { Metadata } from "next";
import { InfoPage } from "../_components/info-page";

export const metadata: Metadata = {
  title: { absolute: "About — GateX" },
  description: "GateX is a GATE exam preparation app by TechByteX Software Solutions.",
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
      <p>
        GateX is not affiliated with or endorsed by the organising institutes of GATE. Question papers are used for educational
        preparation.
      </p>
    </InfoPage>
  );
}
