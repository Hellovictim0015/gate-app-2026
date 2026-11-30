import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, CONTACT_EMAIL } from "../_components/legal";
import { InfoPage } from "../_components/info-page";

export const metadata: Metadata = {
  title: { absolute: "Contact — GateX" },
  description: "Write to the GateX team for help, payment problems, refunds or to delete your account.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
};

const link = "font-semibold text-accent underline";

export default function ContactPage() {
  return (
    <InfoPage kicker="CONTACT" title="Contact us">
      <p>
        For help with the app, a payment that did not unlock your course, a refund request or any other question, reach us using the
        details below. Please include your registered mobile number so we can find your account.
      </p>
      <div className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 text-[16px]">
        <span className="font-extrabold text-navy">{BUSINESS.name}</span>
        <span>Operated by {BUSINESS.operator}</span>
        <span>
          Email:{" "}
          <a className={link} href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </span>
        {BUSINESS.phone && (
          <span>
            Phone:{" "}
            <a className={link} href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}>
              {BUSINESS.phone}
            </a>
          </span>
        )}
        {BUSINESS.address && <span>Address: {BUSINESS.address}</span>}
        <span>Support hours: {BUSINESS.hours}</span>
        <span>We reply within 2 working days.</span>
      </div>
      <ul>
        <li>Payment problems: send the Razorpay payment id along with your mobile number.</li>
        <li>
          Refunds and cancellations: see the{" "}
          <Link className={link} href="/refund-policy">
            Cancellation &amp; Refund Policy
          </Link>
          .
        </li>
        <li>
          Account deletion: you can do it yourself in the app, or see{" "}
          <Link className={link} href="/delete-account">
            how to delete your account
          </Link>
          .
        </li>
        <li>
          Policies:{" "}
          <Link className={link} href="/privacy-policy">
            Privacy Policy
          </Link>
          ,{" "}
          <Link className={link} href="/terms">
            Terms of Use
          </Link>{" "}
          and{" "}
          <Link className={link} href="/shipping-policy">
            Shipping &amp; Delivery Policy
          </Link>
          .
        </li>
      </ul>
    </InfoPage>
  );
}
