import { Link } from "react-router-dom";
import LegalPageLayout from "@/components/LegalPageLayout";

const COLLECTION_TABLE = [
  {
    category: "Identifiers",
    examples: "Name, email address, PG&E account and service agreement numbers",
    source: "Directly from you, and from PG&E Share My Data with your authorization",
    purpose: "Account operation, identity verification, compliance records, and demo/update requests",
    sharedWith: "Your utility (at your direction) and contracted service providers",
    sold: "No",
  },
  {
    category: "Energy usage and billing data",
    examples: "Interval electricity usage, rate schedule, billing details, and service address",
    source: "PG&E Share My Data, only with your authorization",
    purpose: "Check usage against flexible-connection load limits, warn early, and keep a compliance record",
    sharedWith: "Your utility, parties you direct, and contracted service providers",
    sold: "No",
  },
  {
    category: "Internet activity",
    examples: "Pages visited, clicks (if accepted), browser and device type",
    source: "Your browser on gridforge.energy",
    purpose: "Measure visits and accepted clicks to improve the site",
    sharedWith: "Analytics service provider (Lovable)",
    sold: "No",
  },
  {
    category: "Survey responses (anonymous)",
    examples: "ZIP code, electricity provider, respondent category, notes",
    source: "You, on our Demand Flexibility page",
    purpose: "Understand demand flexibility interest",
    sharedWith: "Not shared except hosting providers",
    sold: "No",
  },
];

export default function Privacy() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      metaTitle="Privacy Policy — GridForge Energy"
      subtitle="How GridForge Energy Inc collects, uses, and protects your information, including California privacy rights."
      dateLabel="Effective date"
      dateValue="December 3, 2026"
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">1. Who we are</h2>
        <p>
          This Privacy Policy describes how <strong>GridForge Energy Inc</strong> (&ldquo;GridForge,&rdquo;
          &ldquo;we,&rdquo; or &ldquo;us&rdquo;) handles personal information on{" "}
          <span className="font-medium">gridforge.energy</span> and in our utility verification services.
        </p>
        <p className="text-muted-foreground">
          GridForge Energy Inc
          <br />
          2021 Fillmore St PMB2393, San Francisco, CA 94115
          <br />
          Contact:{" "}
          <a href="mailto:jerry@gridforge.energy" className="text-primary underline underline-offset-4">
            jerry@gridforge.energy
          </a>
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">2. Information we collect</h2>
        <p>We collect only the information needed for the features you choose to use:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>PG&amp;E Share My Data (only with your explicit authorization):</strong> interval electricity usage,
            billing and rate schedule, account and service agreement numbers, and service address.
          </li>
          <li>
            <strong>Account and inquiry details:</strong> your name and email address (plus company and message if you
            submit a demo request or optional Demand Flexibility update signup).
          </li>
          <li>
            <strong>Anonymous survey responses:</strong> ZIP code, electricity provider, respondent category, energy
            resources, and optional notes submitted on our Demand Flexibility page. These responses are stored
            separately and are not linked to your name or email.
          </li>
          <li>
            <strong>Site cookies, browser storage, and analytics:</strong> strictly necessary hosting and session data,
            plus click analytics only if you accept them on our cookie banner (see Section 6).
          </li>
        </ul>
        <div className="pt-3 space-y-2">
          <h3 className="font-display text-base font-semibold text-foreground">
            Personal information we collected in the last 12 months
          </h3>
          <p className="text-xs text-muted-foreground">
            Live PG&amp;E data ingestion is not yet active; PG&amp;E rows describe what we collect once authorized.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-left text-xs leading-relaxed">
              <thead className="border-b border-border bg-muted/40 text-foreground">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Category</th>
                  <th className="px-3 py-2.5 font-semibold">Examples</th>
                  <th className="px-3 py-2.5 font-semibold">Source</th>
                  <th className="px-3 py-2.5 font-semibold">Purpose</th>
                  <th className="px-3 py-2.5 font-semibold">Shared with</th>
                  <th className="px-3 py-2.5 font-semibold">Sold?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COLLECTION_TABLE.map((row) => (
                  <tr key={row.category} className="align-top">
                    <td className="px-3 py-2.5 font-medium text-foreground">{row.category}</td>
                    <td className="px-3 py-2.5 text-muted-foreground">{row.examples}</td>
                    <td className="px-3 py-2.5 text-muted-foreground">{row.source}</td>
                    <td className="px-3 py-2.5 text-muted-foreground">{row.purpose}</td>
                    <td className="px-3 py-2.5 text-muted-foreground">{row.sharedWith}</td>
                    <td className="px-3 py-2.5 font-medium text-foreground">{row.sold}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">3. Why we use your information</h2>
        <p>
          When authorized by a customer, we use utility and account data to check electricity usage against
          flexible-connection load limits, warn customers early when usage approaches a limit, and keep a tamper-evident
          compliance record that the customer and their utility can both check. We also use contact details to operate
          accounts, reply to demo inquiries, and send updates you requested.
        </p>
        <p className="rounded-lg border border-border bg-card p-4 font-medium text-foreground">
          GridForge is read-only: we never send commands to your devices, equipment, or utility systems.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">4. How we share information</h2>
        <p>
          We share authorized utility compliance information only with the customer&apos;s utility and other parties the
          customer explicitly directs, and with service providers under contract that help us host and operate our
          service (such as cloud infrastructure, database, authentication, and form-handling providers).
        </p>
        <p>
          <strong>We do not sell or share personal information</strong> for cross-context behavioral advertising or any
          other advertising purpose. <strong>We honor Global Privacy Control signals as an opt-out.</strong>
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">
          5. Retention, deletion, and revoking PG&amp;E access
        </h2>
        <p>
          We keep account and utility data only as long as needed to provide the verification service, maintain
          agreed compliance records, or meet legal obligations. When data is no longer needed, or after a verified
          deletion request (subject to legal exceptions), we delete or de-identify it.
        </p>
        <p>
          <strong>Revoking PG&amp;E access:</strong> You can revoke GridForge&apos;s access to your PG&amp;E data at any
          time by signing in to your PG&amp;E account, opening Share My Data / Third-Party Authorizations, and removing
          GridForge. Once revoked, we stop receiving new utility data. To request deletion of data we already hold,
          email{" "}
          <a href="mailto:jerry@gridforge.energy" className="text-primary underline underline-offset-4">
            jerry@gridforge.energy
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">
          6. Cookies, browser storage, and visitor analytics
        </h2>
        <p>
          Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same
          version of the site. It holds no information about you and expires within 7 days.
        </p>
        <p>
          This site also uses Lovable&apos;s visitor analytics. It uses no cookies, stores nothing on your device,
          doesn&apos;t keep IP addresses, and doesn&apos;t identify visitors. Lovable collects this data for us.{" "}
          <a
            href="https://lovable.dev/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            Lovable&apos;s privacy policy
          </a>{" "}
          explains how it handles it. It records the pages visited, where visitors came from, their country, browser,
          operating system and device type, how long they stay, how fast pages load, errors, and clicks. Detailed data
          is kept for 90 days and daily summaries for a year.
        </p>
        <p>
          On every page, wherever you are, we record clicks only after you accept. If
          your browser sends a Global Privacy Control signal, we never record them. Your choice is saved in your browser
          for 6 months after you reject and 12 months after you accept. We count basic visit statistics for every
          visitor, whatever you choose on our cookie banner: pages visited, time on page, page speed and errors. This
          uses no cookies and doesn&apos;t identify you.
        </p>
        <p>Other tools and browser storage used on this site:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Consent preference storage:</strong> We save your cookie banner choice in your browser&apos;s local
            storage so we remember it on future visits.
          </li>
          <li>
            <strong>Account sign-in:</strong> If you sign in, our authentication service stores session tokens in
            browser local storage to keep you signed in. If you sign in with Google or Apple, Google or Apple processes
            that sign-in request.
          </li>
          <li>
            <strong>Demo request form:</strong> Submitting &ldquo;Book a demo&rdquo; sends your name, email, company,
            and message to a Google Apps Script endpoint operated by Google so our team can respond.
          </li>
          <li>
            <strong>PG&amp;E sample registration flow:</strong> Temporary entry parameters may be held in browser
            session storage during your tab session; sample authorization codes are sent directly to our backend and
            encrypted server-side.
          </li>
          <li>
            <strong>Fonts:</strong> Our pages load typography stylesheets from Google Fonts.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">
          7. California privacy rights (CCPA / CPRA)
        </h2>
        <p>If you are a California resident, you have the following rights regarding your personal information:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Right to Know:</strong> Request the categories and specific pieces of personal information we have
            collected, the sources, our business purpose, and the categories of recipients.
          </li>
          <li>
            <strong>Right to Delete:</strong> Request deletion of personal information we hold about you, subject to
            legal exceptions.
          </li>
          <li>
            <strong>Right to Correct:</strong> Request correction of inaccurate personal information.
          </li>
          <li>
            <strong>Right to Opt-Out of Sale or Sharing:</strong> We do not sell personal information and do not share
            it for cross-context behavioral advertising.
          </li>
          <li>
            <strong>Sensitive personal information:</strong> Used only to provide the service the customer requested.
            You may still ask us to limit its use at any time.
          </li>
          <li>
            <strong>Right to Non-Discrimination:</strong> We will not deny services, charge different prices, or provide
            a different level of service because you exercised your privacy rights.
          </li>
        </ul>
        <div className="space-y-2 pt-1">
          <h3 className="font-display text-base font-semibold text-foreground">How to make a request</h3>
          <p>
            Email{" "}
            <a
              href="mailto:jerry@gridforge.energy?subject=Privacy%20request"
              className="text-primary underline underline-offset-4"
            >
              jerry@gridforge.energy
            </a>{" "}
            with the subject &ldquo;Privacy request.&rdquo; We verify identity by confirming account details before
            acting. We respond within 45 days, extendable by another 45 days with notice. Requests are free up to twice
            in a 12-month period.
          </p>
        </div>
        <div className="space-y-2 pt-1">
          <h3 className="font-display text-base font-semibold text-foreground">Authorized agents</h3>
          <p>
            An authorized agent may submit privacy requests on your behalf with your signed permission. Before acting on
            an agent&apos;s request, we may ask you to verify your identity directly.
          </p>
        </div>
        <div className="space-y-2 pt-1">
          <h3 className="font-display text-base font-semibold text-foreground">Children</h3>
          <p>
            Our site and services are not directed to anyone under 16, and we do not knowingly collect personal
            information from anyone under 16.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">8. Security</h2>
        <p>
          For details on the safeguards in place today and the controls we are building before handling live customer
          data, read our{" "}
          <Link to="/security" className="text-primary underline underline-offset-4">
            Security &amp; Data Protection
          </Link>{" "}
          page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">9. Planned</h2>
        <p>
          Live PG&amp;E Share My Data ingestion for customer accounts is not yet active. Before we begin collecting live
          customer utility data, we plan to complete PG&amp;E&apos;s production registration, mutual TLS integration, and
          additional security controls listed on our{" "}
          <Link to="/security" className="text-primary underline underline-offset-4">
            Security
          </Link>{" "}
          page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-foreground">10. Changes to this policy</h2>
        <p>
          When we update this Privacy Policy, we will post the revised version here and update the effective date at the
          top of the page. For material changes affecting customer accounts, we will also notify account holders by
          email before the changes take effect.
        </p>
      </section>
    </LegalPageLayout>
  );
}