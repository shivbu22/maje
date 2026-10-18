import { Reveal } from "@/components/motion/Reveal";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { companyStats } from "@/lib/data/site";

const lastUpdated = "September 2026";

export const metadata = {
  title: "Privacy Policy | Majestic Essence Spices Export",
  description: `Privacy policy for ${companyStats.legalName}. How we collect, process, and protect the personal information of buyers and site visitors in compliance with GDPR and India's DPDP Act 2023.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="pt-40 pb-28 md:pt-48 md:pb-36">
      <div className="container-prose">
        <Reveal y={20}>
          <div className="eyebrow mb-4">Legal · Updated {lastUpdated}</div>
        </Reveal>
        <Reveal y={20} delay={0.05}>
          <h1 className="text-fluid-h1 leading-[1.02] tracking-tight mb-10">
            Privacy Policy
          </h1>
        </Reveal>
        <div className="prose prose-ink max-w-none text-ink-soft leading-relaxed space-y-6">
          <Reveal y={14} delay={0.08}>
            <p>
              This Privacy Policy describes how <strong className="text-ink">{companyStats.legalName}</strong>
              {` ("we", "us", or "our") `}collects, uses, and discloses personal information
              when you visit this website or submit an RFQ, sample request, or other
              inquiry. It applies to visitors from all jurisdictions, with specific
              disclosures for the European Union (GDPR) and India (DPDP Act, 2023).
            </p>
          </Reveal>

          <Section title="1. Controller & Contact">
            <p>
              Data controller: {companyStats.legalName} · {companyStats.address}.
              Reach our data protection point of contact at{" "}
              <a className="link-underline text-ink" href={`mailto:${companyStats.email}`}>
                {companyStats.email}
              </a>{" "}
              with the subject {`"Privacy"`}.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-ink">RFQ form data.</strong> Name, company,
                email address, phone, country, product interest, quantity, packaging
                preference, and free-text message you submit voluntarily.
              </li>
              <li>
                <strong className="text-ink">Automated analytics.</strong> Anonymised
                page-view, referral, and device data via Google Analytics 4, configured
                with IP anonymisation and a default consent mode of {`"denied"`} for ad and
                analytics storage.
              </li>
              <li>
                <strong className="text-ink">Technical logs.</strong> IP address,
                user-agent string, and timestamp for server security and abuse prevention.
                Retained for 30 days.
              </li>
            </ul>
          </Section>

          <Section title="3. How We Use Information">
            <p>
              We use personal data only to respond to your inquiry, prepare and route
              quotations, comply with export-documentation requirements, deliver
              samples you requested, and — only with explicit consent — send very
              occasional market updates. We never sell, rent, or trade buyer data.
            </p>
          </Section>

          <Section title="4. International Transfers">
            <p>
              Submitted data is processed on servers in India and, for analytics, in
              the USA via {`Google's`} Data Processing Amendment and Standard Contractual
              Clauses. Buyers from the EU may request a copy of the applicable transfer
              mechanism by email.
            </p>
          </Section>

          <Section title="5. Retention">
            <p>
              Inquiry records are retained for 3 years after last correspondence for
              audit and repeat-buyer reference, then securely deleted. Export
              documentation records are retained per Indian customs and tax law for a
              minimum of 7 years.
            </p>
          </Section>

          <Section title="6. Your Rights">
            <p>
              You may request access, correction, deletion, portability, or objection
              to processing of your personal data at any time by writing to{" "}
              <a className="link-underline text-ink" href={`mailto:${companyStats.email}`}>
                {companyStats.email}
              </a>
              . We respond within 15 business days. EU and Indian residents may lodge a
              complaint with their respective supervisory authority.
            </p>
          </Section>

          <Section title="7. Cookies">
            <p>
              This site uses only essential first-party cookies for session state and
              CSRF protection. No advertising, tracking, or third-party cookies are
              deployed without prior, explicit opt-in.
            </p>
          </Section>

          <Section title="8. Children">
            <p>
              The website is not directed to or intended for individuals under 18, and
              we do not knowingly collect data from minors.
            </p>
          </Section>

          <Section title="9. Changes to This Policy">
            <p>
              Material changes will be posted to this page with an updated effective
              date. Ongoing inquiries will be notified by email where practicable.
            </p>
          </Section>

          <Reveal y={14}>
            <div className="mt-14 p-6 md:p-7 border border-ink/10 bg-canvas/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="eyebrow mb-2">Questions?</div>
                <p className="text-ink-soft max-w-md">
                  Email our privacy contact and {`we'll`} respond within one business day.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0 w-full sm:w-auto">
                Contact Privacy Desk
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal y={12}>
      <section className="scroll-mt-36">
        <h2 className="font-display text-2xl md:text-3xl text-ink leading-tight mt-12 mb-4 tracking-tight">
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}
