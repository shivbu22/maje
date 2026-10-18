"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Ship, Globe2, Container, FileCheck2, Clock, Warehouse, Shield, Truck } from "lucide-react";
import { Reveal, SplitText } from "@/components/motion/Reveal";
import { exportMarkets, companyStats } from "@/lib/data/site";
import { cn, getWhatsAppLink } from "@/lib/utils";

const featureIcons = [Ship, Container, Clock, Warehouse, FileCheck2, Shield];
const features = [
  {
    title: "FOB / CIF / CFR / EXW",
    desc: "All four standard Incoterms® supported. Letter of Credit, CAD against documents, and telegraphic transfer payment terms accepted.",
  },
  {
    title: "FCL + LCL + Air Freight",
    desc: "20' and 40' FCL via Cochin / Mundra / Nhava Sheva. LCL consolidation every Wednesday. Air freight options for urgent small orders above 25 KG.",
  },
  {
    title: "15–21 Day Lead Times",
    desc: "From confirmed PO to vessel sailing. Peak monsoon season (Jun–Sep) may add 3–5 days for turmeric and cardamom grades.",
  },
  {
    title: "Free Warehouse Storage",
    desc: "Up to 21 days of free warehousing in our Cochin facility for buyers staggering shipments or combining multiple SKUs into one container.",
  },
  {
    title: "Buyer-Requested Inspection",
    desc: "SGS, Bureau Veritas, or GeoChem pre-shipment quality/weight inspection at our cost on orders above 5 containers.",
  },
  {
    title: "Courier Sample Program",
    desc: "200g–1kg samples shipped DHL/FedEx within 48 hours of confirmed interest. Sample cost refundable against first PO above 1 MT.",
  },
];

export default function ExportPage() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: "radial-gradient(ellipse at 0% 100%, #6B4226 0%, transparent 50%)",
          }}
        />
        <div className="container-wide relative">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <Reveal y={20}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-10 bg-turmeric" />
                  <span className="eyebrow">
                    {exportMarkets.length} Regions · 6 Ports · Weekly Sailings
                  </span>
                </div>
              </Reveal>
              <h1 className="text-fluid-hero leading-[0.98] tracking-[-0.025em] max-w-5xl">
                <span className="block">
                  <SplitText text="Ship to 28 countries — with" triggerOnScroll wordDelay={0.03} />
                </span>
                <span className="block italic font-light mt-2 text-ink-soft">
                  <SplitText text="the port logistics we run every week." triggerOnScroll wordDelay={0.03} startDelay={0.22} />
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3">
              <Reveal y={20} delay={0.1}>
                <p className="text-ink-soft leading-relaxed max-w-sm">
                  Standard export terms, logistics coverage, and market documentation
                  breakdowns per region.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-wide">
          <div className="relative aspect-[16/7] md:aspect-[21/9] w-full overflow-hidden border border-ink/10">
            <Image
              src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=aerial%20wide%20shot%20container%20cranes%20loading%20cargo%20ship%20at%20cochin%20port%20india%20golden%20hour%20warm%20light%20stacked%20shipping%20containers%20editorial%20documentary%20photography&image_size=landscape_16_9"
              alt="Container port operations — Majestic Essence despatch facility coverage"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-canvas/70 via-transparent to-canvas/30" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 grid md:grid-cols-4 gap-5 md:gap-8">
              {[
                ["28+", "Countries served"],
                ["6", "Indian load ports"],
                ["12,500+", "Cumulative MT shipped"],
                ["48h", "Sample courier dispatch"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="font-display text-4xl md:text-5xl tracking-tight text-ink leading-none mb-1">
                    {v}
                  </div>
                  <div className="font-condensed uppercase text-[0.68rem] tracking-widest text-ink-muted">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20 items-end">
            <div className="lg:col-span-7">
              <Reveal y={20}>
                <div className="eyebrow mb-4">Shipping & Logistics</div>
              </Reveal>
              <h2 className="text-fluid-h2 leading-[1.05] tracking-tight max-w-3xl">
                <SplitText
                  text="Every export term you'll ever need — all native to our operation."
                  triggerOnScroll
                  wordDelay={0.03}
                />
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {features.map((f, i) => {
              const Icon = featureIcons[i];
              return (
                <Reveal key={f.title} y={20} delay={i * 0.05}>
                  <div className="h-full p-7 border border-ink/10 bg-canvas card-hover">
                    <div className="w-11 h-11 rounded-md border border-ink/10 flex items-center justify-center text-turmeric mb-5 bg-canvas">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display text-xl text-ink leading-tight tracking-tight mb-2">
                      {f.title}
                    </h3>
                    <p className="text-sm text-ink-soft leading-relaxed">{f.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative pb-28 md:pb-36 bg-canvas/60 border-y border-ink/5 pt-20 md:pt-24">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
            <div className="lg:col-span-7">
              <Reveal y={20}>
                <div className="eyebrow mb-4">Market Coverage</div>
              </Reveal>
              <h2 className="text-fluid-h2 leading-[1.05] tracking-tight max-w-3xl">
                <SplitText
                  text="Six priority regions, with documented compliance for each."
                  triggerOnScroll
                  wordDelay={0.03}
                />
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Reveal y={18} delay={0.08}>
                <p className="text-ink-soft max-w-md lg:ml-auto">
                  Don&apos;t see your market on the list? We ship to most WTO member nations.
                  Ask for the country-specific import checklist.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="space-y-3 md:space-y-4">
            {exportMarkets.map((m, i) => (
              <Reveal key={m.region} y={18} delay={i * 0.05}>
                <details
                  className={cn(
                    "group border border-ink/10 bg-canvas transition-all duration-300 open:border-turmeric/40"
                  )}
                >
                  <summary className="flex items-center justify-between p-5 md:p-7 list-none cursor-pointer">
                    <div className="flex items-center gap-5 md:gap-7 min-w-0 flex-1">
                      <div className="shrink-0 font-condensed uppercase text-[0.68rem] tracking-[0.28em] px-3 py-1.5 border border-ink/15 text-ink-muted">
                        {m.flag}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col md:flex-row md:items-baseline md:gap-4">
                          <h3 className="font-display text-2xl md:text-3xl leading-tight tracking-tight text-ink">
                            {m.region}
                          </h3>
                          <div className="text-xs text-ink-muted font-condensed uppercase tracking-widest mt-1 md:mt-0">
                            {m.leadTime} transit from Kochi
                          </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-xs text-ink-soft">
                          {m.countries.slice(0, 5).map((c) => (
                            <span key={c}>{c}</span>
                          ))}
                          {m.countries.length > 5 && (
                            <span className="text-ink-muted">
                              +{m.countries.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="shrink-0 pl-5 md:pl-10 flex items-center gap-4">
                      <Globe2 size={20} className="hidden md:block text-ink-muted group-open:text-turmeric transition-colors" />
                      <span className="font-condensed uppercase text-[0.68rem] tracking-widest text-ink-muted group-open:text-turmeric transition-colors">
                        Open
                      </span>
                    </div>
                  </summary>

                  <div className="p-0 md:px-7 md:pb-7 md:pt-2 border-t border-ink/10 pt-5 px-5 md:px-7 md:border-t md:border-ink/10">
                    <div className="grid md:grid-cols-3 gap-6">
                      <div>
                        <div className="spec-label mb-3">Countries</div>
                        <ul className="space-y-1.5 text-sm text-ink-soft">
                          {m.countries.map((c) => (
                            <li key={c} className="flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-turmeric" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="spec-label mb-3">Gateway Ports</div>
                        <ul className="space-y-1.5 text-sm text-ink-soft">
                          {m.ports.map((p) => (
                            <li key={p} className="flex items-center gap-2">
                              <Truck size={12} className="text-turmeric shrink-0" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="spec-label mb-3">Docs Checklist</div>
                        <ul className="space-y-1.5 text-sm text-ink-soft">
                          {[
                            ...(m.region === "Middle East & GCC"
                              ? [
                                  "Consular invoice legalisation",
                                  "Halal Certificate",
                                  "SASO / ESMA COC on request",
                                ]
                              : []),
                            ...(m.region === "European Union"
                              ? [
                                  "EUR.1 movement / RCEP",
                                  "Aflatoxin B1 report",
                                  "Import notification prior notice",
                                ]
                              : []),
                            ...(m.region === "North America"
                              ? [
                                  "FDA Prior Notice filing",
                                  "FSVP importer verification",
                                  "USDA-AMS grade request",
                                ]
                              : []),
                            ...(m.region === "Southeast Asia"
                              ? [
                                  "Form D / Form AK / Form ATIGA",
                                  "ASEAN harmonised FSSC 22000",
                                  "VACIS / COC as required",
                                ]
                              : []),
                            ...(
                              ![
                                "Middle East & GCC",
                                "European Union",
                                "North America",
                                "Southeast Asia",
                              ].includes(m.region)
                                ? [
                                    "Certificate of Origin",
                                    "Consular legalisation",
                                    "Local market labelling support",
                                  ]
                                : []
                            ),
                          ].map((c) => (
                            <li key={c} className="flex items-center gap-2">
                              <FileCheck2 size={12} className="text-cardamom shrink-0" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="container-wide">
          <Reveal y={24}>
            <div className="relative overflow-hidden border border-ink/10 bg-turmeric/10 p-8 md:p-14">
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 100% 0%, rgba(163,52,30,0.2) 0%, transparent 50%)",
                }}
              />
              <div className="relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-8">
                  <div className="eyebrow mb-3">Quote Request</div>
                  <h3 className="font-display text-3xl md:text-5xl leading-[1.05] tracking-tight text-ink max-w-4xl mb-4">
                    Got a destination port and a volume? Let&apos;s land a quote in under 12 hours.
                  </h3>
                  <p className="text-ink-soft max-w-xl">
                    Tell us the spice, grade, quantity, and destination seaport.
                    We&apos;ll confirm availability, sailing date, and FOB / CIF pricing the same day.
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <Link href="/contact" className="btn-primary">
                    Get a landed quote
                    <ArrowUpRight size={16} />
                  </Link>
                  <a
                    href={getWhatsAppLink(
                      companyStats.whatsapp,
                      "Hi — I'd like an FOB/CIF quote for [spice], [qty] MT, to [port]."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    Chat on WhatsApp instead
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
