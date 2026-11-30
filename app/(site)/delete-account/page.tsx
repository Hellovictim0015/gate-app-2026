import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage } from "../_components/legal";

export const metadata: Metadata = {
  title: { absolute: "Delete your account — GateX" },
  description: "How to delete your GateX account and what happens to your data.",
  alternates: { canonical: "/delete-account" },
  robots: { index: true, follow: true },
};

export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your GateX account">
      <p>You can delete your GateX account and the data linked to it at any time. There are two ways.</p>

      <h2>1. Inside the app (instant)</h2>
      <ul>
        <li>Open GateX and sign in.</li>
        <li>Tap the profile icon on the Home screen.</li>
        <li>Scroll down and tap <b>Delete account</b>, then confirm.</li>
      </ul>
      <p>The account is deleted immediately and you are signed out.</p>

      <h2>2. By email</h2>
      <p>
        If you cannot open the app, write to{" "}
        <a className="font-semibold text-accent underline" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>{" "}
        from the email you use with us, with the subject &quot;Delete my account&quot; and your registered mobile number. We delete the
        account within 30 days.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your profile (mobile number, name and selected branch).</li>
        <li>Your test attempts, answers, scores and results, practice progress and bookmarks.</li>
        <li>Your course purchases. Deleting the account removes access to courses you bought, and it cannot be undone.</li>
      </ul>

      <h2>What we may keep</h2>
      <p>
        Payment records held by Razorpay, our payment provider, stay with Razorpay as the law requires. We do not keep your card or UPI
        details at all.
      </p>
    </LegalPage>
  );
}
