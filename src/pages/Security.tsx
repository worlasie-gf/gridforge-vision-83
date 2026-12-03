import { Link } from "react-router-dom";
import LegalPageLayout from "@/components/LegalPageLayout";

const IN_PLACE_TODAY = [
  "GridForge is read-only and never sends commands to devices.",
  "All traffic to gridforge.energy is encrypted with HTTPS (TLS).",
  "Each meter reading is fingerprinted on arrival and cannot be edited or deleted in our store.",
  "Each day's record is sealed, so any later change is detectable.",
  "Each organization sees only its own drafts and internal data.",
  "Customer authorization codes are encrypted before storage.",
  "Database access is restricted; customer data is readable only by authorized GridForge administrators.",
  "Our PG&E notification endpoint accepts only expected requests and is rate-limited.",
  "Our public demo uses simulated data only.",
  "We don't sell customer data or use it for advertising.",
];

const PLANNED_CONTROLS = [
  "Secure sign-in for all users, including multi-factor authentication",
  "Mutual TLS connection to PG&E with our registered certificate",
  "Independent penetration test; SOC 2 controls",
  "Hardware-backed storage for signing keys",
];

export default function Security() {
  return (
    <LegalPageLayout
      title="Security & Data Protection"
      metaTitle="Security & Data Protection — GridForge Energy"
      subtitle="Plain-language summary of the security controls in place today and what we are building before handling live customer utility data."
      dateLabel="Last updated"
      dateValue="December 3, 2026"
    >
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-foreground">In place today</h2>
        <ul className="list-disc space-y-2.5 pl-5">
          {IN_PLACE_TODAY.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-foreground">
          Planned before we handle live customer data
        </h2>
        <p className="text-muted-foreground">
          These controls are not yet complete and are required before GridForge handles live customer utility data:
        </p>
        <ul className="list-disc space-y-2.5 pl-5">
          {PLANNED_CONTROLS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">Security review</h2>
        <p>
          A summary of our latest internal security review is available on request. Email{" "}
          <a href="mailto:jerry@gridforge.energy" className="text-primary underline underline-offset-4">
            jerry@gridforge.energy
          </a>{" "}
          to request a copy.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">Report a vulnerability</h2>
        <p>
          If you find a security issue on <span className="font-medium">gridforge.energy</span> or any GridForge
          endpoint, please report it to{" "}
          <a href="mailto:jerry@gridforge.energy" className="text-primary underline underline-offset-4">
            jerry@gridforge.energy
          </a>
          . Please include enough detail for us to reproduce and address the issue.
        </p>
        <p className="text-muted-foreground">
          See also our{" "}
          <Link to="/privacy" className="text-primary underline underline-offset-4">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link to="/terms" className="text-primary underline underline-offset-4">
            Terms of Service
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}