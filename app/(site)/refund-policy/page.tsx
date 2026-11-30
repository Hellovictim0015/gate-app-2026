import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, LegalPage } from "../_components/legal";

export const metadata: Metadata = {
  title: { absolute: "Cancellation & Refund Policy — GateX" },
  description: "When a GateX course purchase can be cancelled or refunded, and how to ask for it.",
  alternates: { canonical: "/refund-policy" },
  robots: { index: true, follow: true },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage title="Cancellation & Refund Policy">
      <p>
        GateX courses are digital. Access to the course you buy is unlocked in your account as soon as the payment succeeds. This policy
        explains cancellations and refunds for purchases made in the GateX app and paid through Razorpay.
      </p>

      <h2>Cancellation</h2>
      <ul>
        <li>A course is a one-time purchase. There is no subscription and nothing renews automatically, so there is nothing to cancel later.</li>
        <li>Because the course opens immediately after payment, an order cannot be cancelled once the payment has succeeded.</li>
        <li>If you leave the payment screen without paying, no money is taken and no course is unlocked.</li>
      </ul>

      <h2>When we refund</h2>
      <p>We refund the amount you paid in these cases:</p>
      <ul>
        <li>You were charged, but the course did not unlock and we could not fix it within 3 working days.</li>
        <li>You were charged more than once for the same course (the extra payment is refunded).</li>
        <li>The course cannot be opened or used because of a fault on our side that we could not resolve.</li>
        <li>A refund is required by law.</li>
      </ul>

      <h2>When we do not refund</h2>
      <ul>
        <li>You changed your mind, or bought the wrong branch, after the course was unlocked and opened.</li>
        <li>You could not use the content because of your own device, internet connection, or an account that was shared or misused.</li>
        <li>Your result in GATE or in a mock test is not what you expected. The app is a study aid and does not promise a rank.</li>
      </ul>

      <h2>How to ask for a refund</h2>
      <ul>
        <li>
          Write to{" "}
          <a className="font-semibold text-accent underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>{" "}
          within 7 days of the payment.
        </li>
        <li>Include your registered mobile number, the Razorpay payment id and a short description of the problem.</li>
        <li>We reply within 2 working days after checking the payment and your account.</li>
      </ul>

      <h2>How the refund is paid</h2>
      <p>
        An approved refund goes back to the original payment method (card, UPI, net banking or wallet) through Razorpay. It usually
        reaches you in 5 to 7 working days; your bank may take a little longer. After a refund, access to that course is removed from your
        account.
      </p>

      <p>
        See also the{" "}
        <Link className="font-semibold text-accent underline" href="/terms">
          Terms of Use
        </Link>{" "}
        and{" "}
        <Link className="font-semibold text-accent underline" href="/shipping-policy">
          Shipping &amp; Delivery Policy
        </Link>
        .
      </p>
    </LegalPage>
  );
}
