"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  Download,
  BadgeCheck,
  FileCheck2,
  ExternalLink,
  ShieldCheck,
  X,
} from "lucide-react";
import { Reveal, SplitText } from "@/components/motion/Reveal";
import { certifications, companyStats } from "@/lib/data/site";
import { cn } from "@/lib/utils";

export default function CertificationsPage() {
  const [selected, setSelected] = useState<(typeof certifications)[number] | null>(null);

  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: "radial-gradient(ellipse at 80% 0%, #5C6E4F 0%, transparent 50%)",
          }}
        />
        <div className="container-wide relative">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <Reveal y={20}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-10 bg-turmeric" />
                  <span className="eyebrow">
                    {certifications.length} Certifications · Downloadable
                  </span>
                </div>
              </Reveal>
              <h1 className="text-fluid-hero leading-[0.98] tracking-[-0.025em] max-w-5xl">
                <span className="block">
                  <SplitText
                    text="Export compliance made"
                    triggerOnScroll
                    wordDelay={0.03}
                  />
                </span>
                <span className="block italic font-light mt-2 text-ink-soft">
                  <SplitText
                    text="documented, downloadable, undeniable."
                    triggerOnScroll
                    wordDelay={0.03}
                    startDelay={0.2}
                  />
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3">
              <Reveal y={20} delay={0.1}>
                <p className="text-ink-soft leading-relaxed max-w-sm">
                  Click any certificate card to open the full detail view.
                  High-resolution copies available on request via RFQ or email.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
            {certifications.map((c, i) => (
              <Reveal key={c.id} y={20} delay={i * 0.05}>
                <button
                  onClick={() => setSelected(c)}
                  className="group relative text-left block h-full border border-ink/10 bg-canvas card-hover"
                  aria-expanded={selected?.id === c.id}
                >
                  <div className="relative aspect-[4/3] border-b border-ink/10 bg-canvas overflow-hidden">
                    <div
                      className={cn(
                        "absolute inset-0 flex flex-col items-center justify-center gap-5 transition-transform duration-700 group-hover:scale-105"
                      )}
                      style={{
                        background:
                          c.accentColor.includes("bg-turmeric") ||
                          c.accentColor.includes("bg-cinnamon")
                            ? "linear-gradient(135deg, #fdf6ec 0%, #f5d29b 100%)"
                            : c.accentColor.includes("bg-cardamom")
                            ? "linear-gradient(135deg, #f2f5ef 0%, #b9cbae 100%)"
                            : c.accentColor.includes("bg-paprika")
                            ? "linear-gradient(135deg, #fbf0ec 0%, #e9a699 100%)"
                            : "linear-gradient(135deg, #161311 0%, #3A332E 100%)",
                      }}
                    >
                      <div
                        className={cn(
                          "w-24 h-24 rounded-lg flex items-center justify-center text-2xl md:text-3xl font-bold tracking-tight shadow-2xl",
                          c.accentColor
                        )}
                      >
                        {c.logoLetter}
                      </div>
                      <div
                        className={cn(
                          "font-condensed uppercase text-[0.68rem] tracking-[0.28em]",
                          c.accentColor.includes("bg-ink")
                            ? "text-canvas/70"
                            : "text-ink-muted"
                        )}
                      >
                        Official Certification
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-canvas/90 backdrop-blur-sm text-[0.62rem] font-condensed uppercase tracking-widest text-turmeric border border-ink/10">
                      <BadgeCheck size={11} />
                      Valid · {c.validUntil || "Active"}
                    </div>
                  </div>

                  <div className="p-6 md:p-7">
                    <div className="eyebrow mb-2">Issuer</div>
                    <div className="text-sm text-ink-muted mb-3">{c.issuer}</div>
                    <h3 className="font-display text-xl md:text-2xl leading-tight tracking-tight text-ink mb-3">
                      {c.name}
                    </h3>
                    <p className="text-sm text-ink-soft leading-relaxed line-clamp-3 mb-5">
                      {c.description}
                    </p>
                    <div className="flex items-center justify-between pt-5 border-t border-ink/5">
                      <span className="inline-flex items-center gap-2 text-sm text-ink-muted group-hover:text-turmeric transition-colors">
                        <Download size={14} />
                        View details
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-ink-muted transition-all duration-400 group-hover:text-turmeric group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <div className="mt-28 grid lg:grid-cols-12 gap-10 items-start p-8 md:p-12 border border-ink/10 bg-canvas/60">
            <Reveal y={20} className="lg:col-span-5">
              <div className="eyebrow mb-3">Additional Documentation</div>
              <h3 className="text-fluid-h3 leading-tight tracking-tight max-w-md mb-5">
                Docs we supply with every export consignment.
              </h3>
              <p className="text-ink-soft leading-relaxed max-w-md">
                Shipped digitally within 72 hours of vessel sailing. Hard copies couriered
                on request.
              </p>
            </Reveal>
            <Reveal y={20} delay={0.08} className="lg:col-span-7 grid sm:grid-cols-2 gap-3 md:gap-4">
              {[
                ["Bill of Lading", "Original / Telex / Sea Waybill"],
                ["Certificate of Origin", "Chamber-attested + India-Israel / SAFTA preferential on request"],
                ["Phytosanitary Certificate", "Issued by Plant Quarantine, MoA"],
                ["Fumigation Certificate", "Methyl bromide or heat treatment as per ISPM 15"],
                ["Certificate of Analysis", "Per-lot lab report · Moisture / Ash / Aflatoxin / Microbiological"],
                ["Insurance Certificate", "ICC A clause, 110% CIF value"],
                ["Customs Declaration", "Shipping Bill + ARE-1 for deemed exports"],
                ["Packing List & Invoice", "Consular legalisation available (UAE / KSA / Qatar / Kuwait)"],
              ].map(([t, d], i) => (
                <div
                  key={t}
                  className="p-4 md:p-5 border border-ink/10 bg-canvas hover:border-turmeric/40 transition-colors duration-300"
                >
                  <div className="flex items-start gap-3">
                    <FileCheck2 size={16} className="text-turmeric mt-0.5 shrink-0" />
                    <div>
                      <div className="font-display text-base text-ink leading-tight mb-1">
                        {t}
                      </div>
                      <div className="text-xs text-ink-muted leading-relaxed">{d}</div>
                    </div>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-end md:items-center justify-center bg-ink/60 backdrop-blur-sm animate-[fadeIn_250ms_ease]"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-canvas max-h-[95vh] overflow-y-auto md:rounded-sm shadow-2xl animate-[slideUp_350ms_cubic-bezier(0.16,1,0.3,1)]"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-5 p-6 md:p-8 border-b border-ink/10 bg-canvas/95 backdrop-blur-sm">
              <div>
                <div className="eyebrow mb-2">Certification Detail</div>
                <h2
                  id="cert-modal-title"
                  className="font-display text-2xl md:text-3xl leading-tight tracking-tight text-ink"
                >
                  {selected.name}
                </h2>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="p-2 -mr-2 -mt-2 text-ink-muted hover:text-ink transition-colors"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-6 md:p-8 space-y-8">
              <div
                className="aspect-[3/2] w-full border border-ink/10 flex items-center justify-center relative overflow-hidden"
                style={{
                  background:
                    selected.accentColor.includes("bg-turmeric") ||
                    selected.accentColor.includes("bg-cinnamon")
                      ? "linear-gradient(135deg, #fdf6ec 0%, #f5d29b 55%, #E4A549 100%)"
                      : selected.accentColor.includes("bg-cardamom")
                      ? "linear-gradient(135deg, #f2f5ef 0%, #b9cbae 60%, #769167 100%)"
                      : selected.accentColor.includes("bg-paprika")
                      ? "linear-gradient(135deg, #fbf0ec 0%, #e9a699 60%, #D04E39 100%)"
                      : "linear-gradient(135deg, #161311 0%, #3A332E 50%, #1C1815 100%)",
                }}
              >
                <div
                  className={cn(
                    "flex flex-col items-center gap-6 p-10",
                    selected.accentColor.includes("bg-ink") ? "text-canvas" : "text-ink"
                  )}
                >
                  <div
                    className={cn(
                      "w-32 h-32 md:w-40 md:h-40 rounded-xl flex items-center justify-center text-5xl md:text-6xl font-bold tracking-tight shadow-2xl",
                      selected.accentColor
                    )}
                  >
                    {selected.logoLetter}
                  </div>
                  <div className="text-center space-y-2">
                    <div className="font-display text-2xl md:text-3xl">{selected.name}</div>
                    <div className="font-condensed uppercase text-[0.7rem] tracking-[0.3em] opacity-80">
                      {selected.issuer}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="eyebrow mb-3">What this covers</div>
                <p className="text-base md:text-lg leading-relaxed text-ink-soft">
                  {selected.description}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <MiniSpec label="Status" value={selected.validUntil ? `Valid to ${selected.validUntil}` : "Active"} />
                <MiniSpec label="Coverage" value="All export lines" />
                <MiniSpec label="Audit cycle" value="Annual / Biennial" />
                <MiniSpec label="Batch attach" value="Per RFQ — COA" />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <a
                  href={`mailto:${companyStats.email}?subject=${encodeURIComponent(`Request: ${selected.name} certificate copy`)}`}
                  className="btn-primary"
                >
                  <Download size={16} />
                  Request Certificate
                </a>
                <Link
                  href={`/contact?cert=${selected.id}`}
                  className="btn-ghost"
                  onClick={() => setSelected(null)}
                >
                  Ask about this certification
                  <ExternalLink size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}

function MiniSpec({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-4 border border-ink/10 bg-canvas">
      <div className="spec-label mb-1.5">{label}</div>
      <div className="font-display text-sm md:text-base text-ink leading-tight">{value}</div>
    </div>
  );
}
