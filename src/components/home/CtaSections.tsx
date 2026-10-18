"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Quote, Download, FileCheck2, ShieldCheck, Users, CheckCircle2 } from "lucide-react";
import { Reveal, SplitText } from "@/components/motion/Reveal";
import { certifications, exportMarkets, companyStats, type Certification } from "@/lib/data/site";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMotion";

function CertCard({ c, i }: { c: Certification; i: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: 50, y: 50, op: 0 });

  useEffect(() => {
    if (reduced || !ref.current) return;
    const el = ref.current;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      setPos({
        x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, op: 1 });
    };
    const onLeave = () => setPos((p) => ({ ...p, op: 0 }));
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, i]);

  return (
    <Reveal key={c.id} y={20} delay={i * 0.06}>
      <div
        ref={ref}
        className="group relative h-full overflow-hidden card-hover border border-ink/10 bg-canvas"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
          style={{
            opacity: pos.op,
            background: `radial-gradient(500px circle at ${pos.x}% ${pos.y}%, rgba(217,142,48,0.15), transparent 40%)`,
          }}
        />
        <Link
          href="/certifications"
          className="block h-full p-7"
        >
          <div className="relative">
            <div className="flex items-start justify-between mb-6">
              <div className="relative">
                <div className={cn("w-14 h-14 rounded-md flex items-center justify-center text-sm font-bold tracking-tight", c.accentColor)}>
                  {c.logoLetter}
                </div>
                <div
                  aria-hidden
                  className="absolute -inset-1 rounded-md opacity-40 blur-md -z-10 bg-turmeric/50"
                />
              </div>
              <div className="relative">
                <FileCheck2 size={18} className="text-turmeric" />
                <div aria-hidden className="absolute inset-0 text-turmeric/30 blur-md scale-150" />
              </div>
            </div>
            <h3 className="font-display text-xl text-ink mb-2 leading-tight">
              {c.name}
            </h3>
            <p className="text-xs text-ink-muted font-condensed uppercase tracking-widest mb-4">
              {c.issuer}
            </p>
            <p className="text-sm text-ink-soft leading-relaxed line-clamp-3">
              {c.description}
            </p>
            <div className="mt-6 flex items-center justify-between pt-5 border-t border-ink/5 text-sm">
              <div className="flex items-center gap-2 text-ink-muted">
                <CheckCircle2 size={13} className="text-cardamom-500" />
                <span>Valid · {c.validUntil}</span>
              </div>
              <ArrowUpRight
                size={16}
                className="text-ink-muted transition-all duration-400 group-hover:text-turmeric group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </div>
        </Link>
      </div>
    </Reveal>
  );
}

export function CertificationsStrip() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
          "repeating-linear-gradient(0deg, transparent 0, transparent 79px, #1C1815 79px, #1C1815 80px), repeating-linear-gradient(90deg, transparent 0, transparent 79px, #1C1815 79px, #1C1815 80px)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[60rem] h-[30rem] opacity-40 pointer-events-none"
      >
        <svg viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <radialGradient id="ccG" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#D98E30" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#D98E30" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="400" cy="200" rx="380" ry="180" fill="url(#ccG)" />
        </svg>
      </div>

      <div className="container-wide relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 items-end">
          <div className="lg:col-span-7">
            <Reveal y={20}>
              <div className="flex items-center gap-4 mb-4">
                <span className="h-px w-10 bg-gradient-to-r from-transparent via-turmeric to-turmeric" />
                <div className="eyebrow">Quality & Compliance</div>
              </div>
            </Reveal>
            <h2 className="text-fluid-h2 leading-[1.03] tracking-[-0.02em] max-w-3xl">
              <SplitText
                text="Every certificate a buyer asks for — verified, downloadable, and lot-attached."
                triggerOnScroll
                wordDelay={0.03}
              />
            </h2>
          </div>
          <div className="lg:col-span-5 flex lg:justify-end">
            <Reveal y={16} delay={0.1}>
              <Link
                href="/certifications"
                className="group inline-flex items-center gap-3 border border-ink/20 text-ink px-7 py-4 hover:border-ink hover:bg-ink hover:text-canvas transition-all duration-600 ease-out-expo"
              >
                <span className="font-condensed uppercase tracking-[0.22em] text-[0.82rem]">View & Download Certificates</span>
                <span className="w-8 h-8 rounded-full border border-current/30 flex items-center justify-center transition-all duration-500 group-hover:bg-turmeric group-hover:border-turmeric group-hover:text-ink group-hover:translate-x-0.5">
                  <Download size={15} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {certifications.slice(0, 4).map((c, i) => (
          <CertCard key={c.id} c={c} i={i} />
        ))}
        </div>

        <div className="mt-28 grid lg:grid-cols-12 gap-10 items-center">
          <Reveal y={20} className="lg:col-span-5">
            <div className="eyebrow mb-4">Export Reach</div>
            <h3 className="text-fluid-h3 leading-tight tracking-[-0.015em] max-w-xl mb-5">
              {companyStats?.countriesServed ?? 28}+ markets across 6 regions — booked and shipped weekly.
            </h3>
            <p className="text-ink-soft leading-relaxed max-w-md">
              FOB Kochi, Mundra, and Nhava Sheva. FCL / LCL / air freight supported.
              Pre-shipment inspection by SGS or Bureau Veritas at buyer request.
            </p>
          </Reveal>

          <Reveal y={20} delay={0.08} className="lg:col-span-7">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {exportMarkets.map((m, i) => (
                <div
                  key={m.region}
                  className="group relative p-4 md:p-5 border border-ink/10 bg-canvas hover:border-turmeric/40 hover:bg-turmeric/[0.04] transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(217,142,48,0.5)] overflow-hidden"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      backgroundImage:
                        "radial-gradient(400px circle at 100% 0%, rgba(217,142,48,0.14), transparent 50%)",
                    }}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[0.68rem] font-condensed uppercase tracking-widest px-2 py-0.5 border border-ink/10 text-ink-muted rounded-sm">
                        {m.flag}
                      </span>
                      <ShieldCheck size={15} className="text-turmeric/70" />
                    </div>
                    <div className="font-display text-base md:text-lg text-ink leading-tight mb-1">
                      {m.region}
                    </div>
                    <div className="text-[0.72rem] text-ink-muted leading-tight mb-3">
                      {m.countries.slice(0, 3).join(", ")}
                      {m.countries.length > 3 && ` +${m.countries.length - 3}`}
                    </div>
                    <div className="text-[0.68rem] font-condensed uppercase tracking-widest text-cardamom-600">
                      {m.leadTime}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="section-padding pt-0">
      <div className="container-wide">
        <Reveal y={30}>
          <div className="relative overflow-hidden rounded-sm px-6 py-16 md:px-14 md:py-24 bg-gradient-to-br from-turmeric-500 via-turmeric-400 to-turmeric-600">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                mixBlendMode: "overlay",
              }}
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 10% 20%, rgba(28,24,21,0.22) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(163,52,30,0.45) 0%, transparent 48%)",
              }}
            />
            <svg
              aria-hidden
              className="absolute -right-20 -top-20 w-80 h-80 opacity-60"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="ringG" x1="0" x2="1">
                  <stop offset="0%" stopColor="#1C1815" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#1C1815" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle cx="100" cy="100" r="98" fill="none" stroke="url(#ringG)" strokeWidth="1" />
              <circle cx="100" cy="100" r="72" fill="none" stroke="url(#ringG)" strokeWidth="1" />
              <circle cx="100" cy="100" r="46" fill="none" stroke="url(#ringG)" strokeWidth="1" />
            </svg>
            <svg
              aria-hidden
              className="absolute -left-32 -bottom-40 w-[28rem] h-[28rem] opacity-50"
              viewBox="0 0 400 400"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="200" cy="200" r="196" fill="none" stroke="#1C1815" strokeOpacity="0.12" strokeWidth="1" />
              <circle cx="200" cy="200" r="140" fill="none" stroke="#1C1815" strokeOpacity="0.08" strokeWidth="1" />
            </svg>

            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <div className="eyebrow mb-4 !text-ink-soft">
                  Ready to buy · RFQ Response under 12 hours
                </div>
                <h2 className="font-display text-fluid-h2 leading-[1.02] tracking-[-0.02em] text-ink max-w-4xl">
                  Tell us your spice, grade, volume, and destination port — we&apos;ll reply
                  <span className="italic font-light"> with a landed quote today.</span>
                </h2>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-4 lg:items-end">
                <Link
                  href="/contact"
                  className="group relative w-full lg:w-auto inline-flex items-center justify-center gap-3 overflow-hidden !bg-ink !text-canvas px-8 py-4 font-condensed uppercase tracking-[0.22em] text-[0.82rem] transition-all duration-600 ease-out-expo hover:shadow-[0_25px_65px_-20px_rgba(28,24,21,0.7)]"
                >
                  <span
                    aria-hidden className="absolute inset-0 bg-gradient-to-br from-paprika via-paprika-400 to-turmeric-300 translate-y-full group-hover:translate-y-0 transition-transform duration-600 ease-out-expo" />
                  <span className="relative flex items-center gap-3">
                    Submit RFQ
                    <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
                <div className="flex flex-col gap-2 text-sm text-ink/80 lg:items-end">
                  <div className="flex items-center gap-2 lg:justify-end">
                    <Users size={15} className="text-paprika-700" />
                    <span>Dedicated export manager</span>
                  </div>
                  <div className="flex items-center gap-2 lg:justify-end">
                    <FileCheck2 size={15} className="text-cardamom-700" />
                    <span>Spec sheet + sample on request</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const testimonials = [
    {
      quote:
        "We've been sourcing cardamom and pepper from Majestic Essence for 3 seasons. Their traceability and lot-level documentation make EU import compliance straightforward.",
      name: "Lena M.",
      role: "Procurement Director · Food Wholesaler, Hamburg",
      region: "EU · Germany",
    },
    {
      quote:
        "Teja chilli quality has been consistent across 9 containers. Steam-sterilisation spec is always met and the COAs match. One of our top 3 India suppliers.",
      name: "Faisal Al-H.",
      role: "Operations · Spice Blender, Riyadh",
      region: "GCC · Saudi Arabia",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-canvas/60 border-y border-ink/5 relative overflow-hidden">
      <div
        aria-hidden className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #1C1815 0.7px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container-wide relative">
        <div className="flex items-end justify-between mb-14 md:mb-20">
          <div className="max-w-2xl">
            <Reveal y={20}>
              <div className="flex items-center gap-4 mb-4">
                <span className="h-px w-10 bg-gradient-to-r from-transparent via-turmeric to-turmeric" />
                <div className="eyebrow">Buyer Testimonials</div>
              </div>
            </Reveal>
            <Reveal y={24} delay={0.05}>
              <h2 className="text-fluid-h3 leading-tight tracking-[-0.015em]">
                Long-term relationships, not one-off shipments.
              </h2>
            </Reveal>
          </div>
          <Reveal y={16} delay={0.08}>
            <div className="hidden md:flex items-center gap-6 text-sm font-condensed uppercase tracking-widest text-ink-muted">
              <div>
                <span className="block font-display text-3xl text-ink mb-1">
                  {companyStats?.repeatBuyerRate ?? 82}%
                </span>
                Repeat
              </div>
              <div className="w-px h-10 bg-ink/10" />
              <div>
                <span className="block font-display text-3xl text-ink mb-1">
                  4.9<span className="text-turmeric">/</span>5
                </span>
                Rated
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-7">
          {testimonials.map((t, i) => (
            <Reveal key={i} y={20} delay={i * 0.08}>
              <figure className="h-full relative p-8 md:p-10 bg-canvas border border-ink/10 overflow-hidden card-hover">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-0 transition-opacity duration-600 hover:opacity-100"
                  style={{
                    backgroundImage:
                    "radial-gradient(600px circle at 0% 0%, rgba(217,142,48,0.1), transparent 45%)",
                  }}
                />
                <Quote size={36} className="text-turmeric/60 absolute top-6 right-7" />
                <div aria-hidden className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-turmeric/30" />
                <div aria-hidden className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-turmeric/20" />
                <blockquote className="relative font-display text-xl md:text-2xl leading-[1.35] tracking-tight text-ink mb-8 max-w-xl">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center justify-between pt-5 border-t border-ink/10">
                  <div>
                    <div className="font-semibold text-ink">{t.name}</div>
                    <div className="text-sm text-ink-soft">{t.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-condensed text-[0.7rem] uppercase tracking-widest text-turmeric">
                      {t.region}
                    </div>
                    <div className="mt-1 flex gap-0.5 text-turmeric">
                      {"★★★★★".split("").map((s, idx) => (
                        <span key={idx}>{s}</span>
                      ))}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
