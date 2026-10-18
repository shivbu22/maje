import { Reveal } from "@/components/motion/Reveal";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { companyStats } from "@/lib/data/site";

const lastUpdated = "September 2026";

export const metadata = {
  title: "Terms of Service | Majestic Essence Spices Export",
  description: `Website terms and standard conditions of sale for ${companyStats.legalName}. Governing law, disclaimers, liability, IP rights, and RFQ acceptance process.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="pt-40 pb-28 md:pt-48 md:pb-36">
      <div className="container-prose">
        <Reveal y={20}>
          <div className="eyebrow mb-4">Legal · Updated {lastUpdated}</div>
        </Reveal>
        <Reveal y={20} delay={0.05}>
          <h1 className="text-fluid-h1 leading-[1.02] tracking-tight mb-10">
            Terms of Service
          </h1>
        </Reveal>
        <div className="prose prose-ink max-w-none text-ink-soft leading-relaxed space-y-6">
          <Reveal y={14} delay={0.08}>
            <p>
              These Terms govern the use of this website and the provision of
              quotations and services by <strong className="text-ink">{companyStats.legalName}</strong>,
              a company incorporated under the Companies Act, 2013 with registered
              office at {companyStats.address}. By submitting an RFQ, sample request,
              or other inquiry, you acknowledge that you have read, understood, and
              agree to these Terms.
            </p>
          </Reveal>

          <Section title="1. Services">
            <p>
              The website is a non-transactional digital storefront providing
              product, sourcing, certification, and contact information to prospective
              bulk buyers of spices. No sale, contract, or binding obligation arises
              solely from browsing this site or from our auto-reply acknowledgement of
              your RFQ.
            </p>
          </Section>

          <Section title="2. Formation of Contract">
            <p>
              A binding contract for the supply of goods is created only upon (a) our
              countersigned Proforma Invoice, (b) {`buyer's`} signed acceptance, and
              (c) receipt of the agreed advance or Letter of Credit advise. Spec sheets,
              sample reports, and oral quotations are indicative only.
            </p>
          </Section>

          <Section title="3. RFQ & Sample Program">
            <ul className="list-disc pl-6 space-y-2">
              <li>All quotations are valid for 14 days from the date of the Proforma Invoice.</li>
              <li>
                200 g – 1 kg samples are provided at cost, refundable against the first
                confirmed PO at or above the stated MOQ.
              </li>
              <li>
                Prices are subject to raw-material fluctuation prior to PO confirmation,
                in particular for cardamom and chilli grades traded at daily auctions.
              </li>
            </ul>
          </Section>

          <Section title="4. Standard Conditions of Sale">
            <p>
              Unless otherwise agreed in writing, Incoterms® 2020 definitions apply for
              FOB (Kochi/Mundra/Nhava Sheva), CFR, and CIF quotations. Payment terms
              are 30% TT in advance / 70% against scan of original documents, or
              100% confirmed irrevocable Sight L/C from a Class A international bank.
              Force majeure (including auction shortages, port strikes, and acts of
              government) excuses delayed performance and neither party shall be liable
              for consequential damages.
            </p>
          </Section>

          <Section title="5. Certifications & Compliance">
            <p>
              All food-safety claims are valid only for lots issued a matching
              Certificate of Analysis. Certificates named on this site are maintained
              at our facility; scanned copies are provided on request and may be
              validated by contacting the respective issuing authority. Buyers are
              responsible for verifying destination-market import requirements prior to
              PO placement.
            </p>
          </Section>

          <Section title="6. Intellectual Property">
            <p>
              All site content, photography, the Majestic Essence logo, and the
              sourcing-process narrative sequence are © {companyStats.legalName}.
              Scraping, reuse in competing marketing materials, or extraction of
              catalog data for resale is prohibited. All trademarks are acknowledged.
            </p>
          </Section>

          <Section title="7. Disclaimers & Limitation of Liability">
            <p>
              The website is provided on an {`"as is"`} basis without warranties of any
              kind. To the maximum extent permitted by law, our aggregate liability in
              contract, tort, or otherwise for claims arising from this website shall
              not exceed the total fees paid by you to us during the 12 months prior
              to the claim.
            </p>
          </Section>

          <Section title="8. Governing Law & Disputes">
            <p>
              These Terms are governed by the laws of India, with the courts of
              Ernakulam, Kerala having exclusive jurisdiction. Disputes exceeding
              ₹25,00,000 (approximately USD 30,000) shall be referred to a single
              arbitrator under the Arbitration and Conciliation Act, 1996, with the
              seat in Kochi and language English.
            </p>
          </Section>

          <Section title="9. Severability & Updates">
            <p>
              If a clause is found unenforceable, the remainder shall continue in full
              force. We may revise these Terms without prior notice; the latest
              version posted applies.
            </p>
          </Section>

          <Reveal y={14}>
            <div className="mt-14 p-6 md:p-7 border border-ink/10 bg-canvas/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <div className="eyebrow mb-2">Need a formal copy?</div>
                <p className="text-ink-soft max-w-md">
                  Request a countersigned PDF version on letterhead for your compliance or procurement records.
                </p>
              </div>
              <Link href="/contact" className="btn-primary shrink-0 w-full sm:w-auto">
                Request Signed Terms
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
