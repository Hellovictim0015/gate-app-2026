import type { Metadata } from "next";
import { InfoPage } from "../_components/info-page";

export const metadata: Metadata = {
  title: { absolute: "GATE 2027 prep course — GateX" },
  description: "Topic-wise GATE 2027 preparation: lessons, practice MCQs, previous year questions and mock tests for every branch.",
  alternates: { canonical: "/gate-2027-prep" },
  robots: { index: true, follow: true },
};

export default function PrepPage() {
  return (
    <InfoPage kicker="GATE 2027" title="Prepare for GATE 2027, one topic at a time">
      <p>
        Every branch in GateX has a GATE 2027 prep course organised by section and subject. Each topic comes with a short lesson, practice
        MCQs, and the previous year questions that were asked on it.
      </p>
      <h2>What is inside a course</h2>
      <ul>
        <li>Subject-wise lessons with concepts, tables, tips and common traps.</li>
        <li>Practice MCQs for every topic, with the answer and solution after each question.</li>
        <li>The previous year questions of that topic, so you see how GATE asks it.</li>
        <li>Full 65-question mock tests built from the pattern of past papers.</li>
        <li>Your results and how you improve from test to test.</li>
      </ul>
      <h2>How it works</h2>
      <p>
        You can browse every branch&apos;s papers, mock tests and course for free. To open and attempt them, buy the course of your branch
        once in the app. Sign in with your mobile number and a one-time code on WhatsApp.
      </p>
    </InfoPage>
  );
}
