import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage } from "../_components/legal";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy — GateX" },
  description: "What GateX collects, why, how long it is kept, and how to delete your account.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        GateX (&quot;we&quot;, &quot;the app&quot;) is a GATE exam preparation app by TechByteX Software Solutions. This page explains what
        information the app collects, why, and the choices you have.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <b>Phone number and name.</b> You sign in with your mobile number. We send a one-time code (OTP) to it on WhatsApp. Your name is
          optional.
        </li>
        <li>
          <b>Your branch.</b> The GATE paper (for example ME or CS) you choose, so we can show the right papers and course.
        </li>
        <li>
          <b>Your test activity.</b> Answers, scores, time taken and results of the papers and mock tests you attempt, and your practice
          progress and bookmarks. This is what powers your Results and improvement screens.
        </li>
        <li>
          <b>Purchases.</b> Which courses you bought and when. Payments are handled by Razorpay. We never see or store your card, UPI or
          bank details; we only receive the payment status and an order/payment id.
        </li>
        <li>
          <b>Technical data.</b> Basic server logs (such as time of request and IP address) used to keep the service secure and working.
        </li>
      </ul>

      <h2>What we do not collect</h2>
      <ul>
        <li>No location, contacts, photos, microphone or camera data.</li>
        <li>No advertising. The app shows no ads and does not use an advertising ID.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To sign you in and keep your account secure.</li>
        <li>To show your branch content, your results and your progress.</li>
        <li>To unlock the courses you bought and to handle payment problems.</li>
        <li>To fix bugs and prevent misuse.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>We do not sell your data. We share the minimum needed with service providers who run the app for us:</p>
      <ul>
        <li>
          <b>Fast2SMS</b> (WhatsApp message delivery): your phone number and the OTP.
        </li>
        <li>
          <b>Razorpay</b> (payments): the payment details you enter on its checkout, and the order amount.
        </li>
        <li>
          <b>Our hosting provider</b>: stores the app&apos;s database and servers.
        </li>
      </ul>
      <p>We may disclose information if the law requires it.</p>

      <h2>Security</h2>
      <p>
        Data is sent over encrypted connections (HTTPS). Your sign-in token is stored in the device&apos;s secure storage. OTP codes are
        stored only as hashes and expire after 10 minutes.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your account and test history while your account is active. When you delete your account, we delete your profile, results,
        activity and course purchases. Payment records held by Razorpay are kept by Razorpay for as long as the law requires.
      </p>

      <h2>Your choices: access and deletion</h2>
      <p>
        You can delete your account yourself in the app (Profile, then Delete account) or follow the steps on our{" "}
        <a className="font-semibold text-accent underline" href="/delete-account">
          delete account page
        </a>
        . To see or correct your data, or if you cannot open the app, email{" "}
        <a className="font-semibold text-accent underline" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>{" "}
        and include your registered mobile number. We act on email requests within 30 days.
      </p>

      <h2>Children</h2>
      <p>GateX is meant for students preparing for GATE and is not directed at children under 13. We do not knowingly collect their data.</p>

      <h2>Changes</h2>
      <p>If we change this policy, we will update the date above. Continuing to use the app after a change means you accept the update.</p>

      <h2>Contact</h2>
      <p>
        TechByteX Software Solutions ·{" "}
        <a className="font-semibold text-accent underline" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </LegalPage>
  );
}
