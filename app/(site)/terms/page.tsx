import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage } from "../_components/legal";

export const metadata: Metadata = {
  title: { absolute: "Terms of Use — GateX" },
  description: "The rules for using the GateX app and buying its courses.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>
        These terms apply when you use GateX, a GATE exam preparation app by TechByteX Software Solutions. By using the app you agree to
        them. If you do not agree, please do not use the app.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You sign in with your mobile number and a one-time code. Keep your phone and codes to yourself.</li>
        <li>You are responsible for what happens under your account. Give us true information.</li>
        <li>We may suspend an account that is misused, shared widely, or used to copy the content.</li>
      </ul>

      <h2>What the app offers</h2>
      <p>
        GateX offers GATE previous year papers, mock tests, topic-wise practice and lessons. Some content is part of a paid course for your
        branch. We try to keep every question, answer key and solution correct, but errors can happen. The app is a study aid; it does not
        guarantee any exam result or rank.
      </p>

      <h2>Courses and payments</h2>
      <ul>
        <li>A course is bought once for the price shown in the app, in Indian rupees, and gives access to that branch&apos;s content.</li>
        <li>Payments are processed by Razorpay. Prices may change; the price shown at checkout is the price you pay.</li>
        <li>
          Access starts after the payment succeeds. If you were charged and the course did not unlock, write to us with your payment id
          and we will sort it out.
        </li>
        <li>
          Because course content is digital and available immediately, purchases are generally not refundable, except in the cases
          listed in our{" "}
          <Link className="font-semibold text-accent underline" href="/refund-policy">
            Cancellation &amp; Refund Policy
          </Link>
          . How a course is delivered is described in the{" "}
          <Link className="font-semibold text-accent underline" href="/shipping-policy">
            Shipping &amp; Delivery Policy
          </Link>
          .
        </li>
      </ul>

      <h2>Payments outside Google Play</h2>
      <p>
        Courses in GateX are paid for through Razorpay, our own payment provider. They are not purchased through Google Play Billing, and
        Google is not a party to the sale. Your payment, receipt and any payment problem are handled between you, Razorpay and us. If
        Google Play&apos;s rules about in-app payments change or apply to the app, we may change how courses are sold; any course you
        already bought stays yours.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Do not copy, resell, share or publish the app&apos;s content, or build another product from it.</li>
        <li>Do not try to break, scrape or overload the app, or get around the payment or access checks.</li>
      </ul>

      <h2>Our content</h2>
      <p>
        The app, its lessons, solutions and design belong to TechByteX Software Solutions. GATE question papers are conducted by the GATE
        organising institutes and are used here for educational preparation. GateX is not affiliated with or endorsed by the GATE
        organising institutes.
      </p>

      <h2>Availability and changes</h2>
      <p>
        We may update, pause or change features. We may also change these terms; the date above shows the latest version, and continued
        use means you accept it.
      </p>

      <h2>Liability</h2>
      <p>
        The app is provided &quot;as is&quot;. To the extent the law allows, we are not liable for indirect losses, and our total liability
        for any claim is limited to the amount you paid us in the last 12 months.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a className="font-semibold text-accent underline" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </LegalPage>
  );
}
