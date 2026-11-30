import type { Metadata } from "next";
import { CONTACT_EMAIL, LegalPage } from "../_components/legal";

export const metadata: Metadata = {
  title: { absolute: "Shipping & Delivery Policy — GateX" },
  description: "How GateX courses are delivered: instantly, inside the app, with nothing shipped.",
  alternates: { canonical: "/shipping-policy" },
  robots: { index: true, follow: true },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPage title="Shipping & Delivery Policy">
      <p>
        GateX sells digital courses only. No physical product is made or shipped, so there are no shipping charges and no delivery address
        is needed.
      </p>

      <h2>How a course is delivered</h2>
      <ul>
        <li>The course is delivered electronically, inside the GateX app, to the account (mobile number) that bought it.</li>
        <li>Access is unlocked automatically right after Razorpay confirms the payment, usually within a few seconds.</li>
        <li>You can open it on any phone where you sign in with the same mobile number.</li>
      </ul>

      <h2>If the course does not unlock</h2>
      <ul>
        <li>Close and reopen the app, or pull down to refresh the course screen.</li>
        <li>
          If it is still locked, write to{" "}
          <a className="font-semibold text-accent underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>{" "}
          with your mobile number and the Razorpay payment id. We unlock it or refund you as described in the Cancellation &amp; Refund
          Policy.
        </li>
      </ul>

      <h2>Validity</h2>
      <p>A purchased course stays in your account for as long as the account exists and GateX is offered.</p>
    </LegalPage>
  );
}
