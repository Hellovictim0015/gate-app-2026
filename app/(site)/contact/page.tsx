import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "../_components/legal";
import { InfoPage } from "../_components/info-page";

export const metadata: Metadata = {
  title: { absolute: "Contact — GateX" },
  description: "Write to the GateX team for help, payment problems or to delete your account.",
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <InfoPage kicker="CONTACT" title="Contact us">
      <p>
        For help with the app, a payment that did not unlock your course, or any question, write to{" "}
        <a className="font-semibold text-accent underline" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        . Please include your registered mobile number so we can find your account.
      </p>
      <ul>
        <li>
          Payment problems: send the Razorpay payment id along with your mobile number.
        </li>
        <li>
          Account deletion: you can do it yourself in the app, or see{" "}
          <Link className="font-semibold text-accent underline" href="/delete-account">
            how to delete your account
          </Link>
          .
        </li>
        <li>
          Policies:{" "}
          <Link className="font-semibold text-accent underline" href="/privacy-policy">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link className="font-semibold text-accent underline" href="/terms">
            Terms of Use
          </Link>
          .
        </li>
      </ul>
      <p>TechByteX Software Solutions</p>
    </InfoPage>
  );
}
