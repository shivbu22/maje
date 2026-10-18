"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, CheckCircle2, Sprout, Leaf, Factory, Package, Ship, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { sourcingStages, companyStats } from "@/lib/data/site";
import { usePrefersReducedMotion } from "@/hooks/useMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const icons = [Sprout, Leaf, Factory, Package, Ship];
const accents: Record<string, string> = {
  cardamom: "bg-cardamom text-canvas",
  turmeric: "bg-turmeric text-ink",
  paprika: "bg-paprika text-canvas",
  cinnamon: "bg-cinnamon text-canvas",
};

export default function SourcingPage() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced || !scrollerRef.current) return;
    const ctx = gsap.context(() => {
      const panels = scrollerRef.current!.querySelectorAll<HTMLElement>("[data-panel]");
      const track = scrollerRef.current!.querySelector<HTMLElement>("[data-track]");
      const media = scrollerRef.current!.querySelectorAll<HTMLElement>("[data-media]");
      const dots = scrollerRef.current!.querySelectorAll<HTMLElement>("[data-dot]");
      const progress = scrollerRef.current!.querySelector<HTMLElement>("[data-progress]");

      const panelCount = panels.length;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scrollerRef.current!,
          start: "top top",
          end: () => `+=${panelCount * window.innerHeight}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      panels.forEach((panel, i) => {
        const isLast = i === panelCount - 1;
        if (i > 0) {
          tl.to(panel, { opacity: 1, duration: 0.4, ease: "none" }, i - 0.15);
        }
        tl.fromTo(
          media[i],
          { scale: 1.12, yPercent: -6 },
          { scale: 1, yPercent: 6, ease: "none", duration: 1 },
          i
        );
        tl.fromTo(
          panel.querySelector<HTMLElement>("[data-panel-inner]")!,
          { yPercent: 12, opacity: 0.6 },
          { yPercent: 0, opacity: 1, ease: "none", duration: 0.8 },
          i + 0.02
        );
        if (!isLast) {
          tl.to(panel, { opacity: 0, duration: 0.35, ease: "none" }, i + 0.9);
        }
        if (progress) {
          tl.to(
            progress,
            {
              scaleX: (i + 1) / panelCount,
              ease: "none",
              duration: 0.001,
            },
            i + 0.01
          );
        }
      });

      ScrollTrigger.create({
        trigger: scrollerRef.current!,
        start: "top top",
        end: () => `+=${panelCount * window.innerHeight}`,
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(panelCount - 1, Math.floor(self.progress * panelCount));
          setActive(idx);
          dots.forEach((d, i) => {
            d.classList.toggle("!w-10", i === idx);
            d.classList.toggle("!bg-turmeric", i === idx);
            d.classList.toggle("!bg-ink/15", i !== idx);
          });
        },
      });
    }, scrollerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <>
      <section className="pt-40 pb-20 md:pt-48 md:pb-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at top, #D98E30 0%, transparent 55%)",
          }}
        />
        <div className="container-wide relative">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <Reveal y={20}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-10 bg-turmeric" />
                  <span className="eyebrow">End-to-End · 5 Stages</span>
                </div>
              </Reveal>
              <h1 className="text-fluid-hero leading-[0.98] tracking-[-0.025em] max-w-5xl">
                <Reveal y={20} delay={0.05} as="span">
                  <span className="block">
                    The five steps between a
                  </span>
                </Reveal>
                <Reveal y={20} delay={0.15} as="span">
                  <span className="block italic font-light mt-2">
                    smallholder&apos;s field and
                  </span>
                </Reveal>
                <Reveal y={20} delay={0.25} as="span">
                  <span className="block text-turmeric mt-2">
                    your loading dock.
                  </span>
                </Reveal>
              </h1>
            </div>
            <div className="lg:col-span-3">
              <Reveal y={20} delay={0.1}>
                <p className="text-ink-soft leading-relaxed max-w-sm">
                  Scroll through the pinned sequence below. Each panel zooms into one
                  stage with field-level detail and the verifications we run at it.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={scrollerRef}
        id="sourcing-pin"
        aria-label="Sourcing process stages"
        className="relative bg-ink text-canvas"
        style={{ height: reduced ? "auto" : `${sourcingStages.length * 100}svh`, minHeight: reduced ? "auto" : "400svh" }}
      >
        <div
          data-progress
          className="fixed top-0 left-0 right-0 h-px z-40 bg-turmeric origin-left scale-x-0 pointer-events-none"
          style={{ display: reduced ? "none" : undefined }}
        />

        <div
          data-track
          className={cn(
            "sticky top-0 h-screen w-full overflow-hidden",
            reduced && "static h-auto flex flex-col"
          )}
        >
          <div
            className={cn(
              "absolute inset-0",
              reduced && "static"
            )}
          >
            {sourcingStages.map((stage, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={stage.id}
                  data-panel
                  className={cn(
                    "absolute inset-0 h-full w-full flex items-center justify-center",
                    reduced && "relative static h-[90vh] first:h-[80vh] last:min-h-[70vh]",
                    i > 0 && !reduced && "opacity-0 pointer-events-none"
                  )}
                >
                  <div className="absolute inset-0">
                    <div data-media className="absolute inset-0 will-change-transform">
                      <Image
                        src={stage.image}
                        alt={`Stage ${stage.stage}: ${stage.title}`}
                        fill
                        sizes="100vw"
                        priority={i === 0}
                        className="object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-ink/70" />
                    <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
                  </div>

                  <div
                    data-panel-inner
                    className="relative container-wide grid lg:grid-cols-12 gap-10 items-center"
                  >
                    <div className="lg:col-span-6 pl-0 md:pl-4">
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className={cn(
                            "w-12 h-12 rounded-md flex items-center justify-center",
                            accents[stage.accent]
                          )}
                        >
                          <Icon size={22} />
                        </div>
                        <div className="font-condensed uppercase text-[0.7rem] tracking-[0.28em] text-turmeric/90">
                          {stage.eyebrow}
                        </div>
                      </div>

                      <div className="font-condensed text-[0.68rem] uppercase tracking-[0.3em] text-canvas/40 mb-4">
                        Stage {String(stage.stage).padStart(2, "0")} / 05
                      </div>

                      <h2 className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tight leading-[1.02] text-canvas mb-7 max-w-2xl">
                        {stage.title}
                      </h2>

                      <p className="text-lg md:text-xl leading-relaxed text-canvas/75 max-w-xl mb-8">
                        {stage.description}
                      </p>

                      <ul className="space-y-3 mb-10 max-w-xl">
                        {stage.bullets.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-3 text-canvas/85"
                          >
                            <CheckCircle2 size={18} className="text-turmeric mt-0.5 shrink-0" />
                            <span className="leading-relaxed">{b}</span>
                          </li>
                        ))}
                      </ul>

                      {i === sourcingStages.length - 1 && (
                        <Link
                          href="/contact"
                          className="btn-accent inline-flex"
                        >
                          Get a Shipping Quote
                          <ArrowUpRight size={16} />
                        </Link>
                      )}
                    </div>

                    <div className="lg:col-span-6 hidden lg:block">
                      <div className="relative aspect-[4/5] rounded-sm overflow-hidden border border-canvas/10">
                        <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-ink/60 backdrop-blur-sm border border-canvas/15">
                          <MapPin size={12} className="text-turmeric" />
                          <span className="font-condensed uppercase text-[0.65rem] tracking-widest text-canvas/90">
                            {stage.stage === 5 ? "Cochin / Mundra Port" : "Kerala Belt · India"}
                          </span>
                        </div>
                        <Image
                          src={stage.image}
                          alt={`Close-up — ${stage.title}`}
                          fill
                          sizes="40vw"
                          className="object-cover"
                        />
                        <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-ink/90 to-transparent">
                          <div className="text-[0.68rem] font-condensed uppercase tracking-widest text-turmeric mb-2">
                            Verification · Stage 0{stage.stage}
                          </div>
                          <div className="text-sm text-canvas/80 leading-relaxed">
                            {i === 0 && "GPS-mapped MoU blocks · Pre-harvest GAP audits"}
                            {i === 1 && "12h post-harvest cure · Lot-tagged 50kg sacks"}
                            {i === 2 && "Bühler color sort · Steam sterilisation · 1.2mm metal detect"}
                            {i === 3 && "Food-grade liners · 2D batch QR · OEM printing above 500 MOQ"}
                            {i === 4 && "BL + COO + Phytosanitary + COA · 72h digital handover"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className={cn(
              "absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3",
              reduced && "relative static translate-x-0 justify-center py-10 bg-ink"
            )}
          >
            {sourcingStages.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!scrollerRef.current) return;
                  const pinHeight = scrollerRef.current.getBoundingClientRect().top + window.scrollY;
                  const seg = (sourcingStages.length * window.innerHeight) / sourcingStages.length;
                  window.scrollTo({ top: pinHeight + seg * i + 20, behavior: "smooth" });
                }}
                aria-label={`Go to stage ${i + 1}`}
                data-dot
                className={cn(
                  "h-1 rounded-full transition-all duration-500 w-3",
                  i === 0 ? "w-10 bg-turmeric" : "bg-canvas/15"
                )}
              />
            ))}
          </div>

          <div
            className={cn(
              "hidden md:flex absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-30 flex-col gap-5",
              reduced && "relative static translate-y-0 flex-row justify-center py-6 bg-ink/95"
            )}
          >
            {sourcingStages.map((s, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={s.id}
                  className={cn(
                    "flex items-center gap-3 transition-all duration-500",
                    i === active
                      ? "text-turmeric"
                      : "text-canvas/40"
                  )}
                >
                  <Icon size={16} />
                  <span className="font-condensed uppercase text-[0.65rem] tracking-[0.25em] max-w-[8rem] truncate">
                    {s.title.split(" ")[0]} {s.title.split(" ")[1] || ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-10 items-start">
          <Reveal y={20} className="lg:col-span-5">
            <div className="eyebrow mb-4">Volume & Capacity</div>
            <h3 className="text-fluid-h3 leading-tight tracking-tight max-w-md mb-5">
              Numbers to ground the story.
            </h3>
            <p className="text-ink-soft leading-relaxed">
              Our operating capabilities for the 2026/27 crop season, across all 12 export-grade lines.
            </p>
          </Reveal>

          <Reveal y={20} delay={0.06} className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {[
              ["Committed Procurement Volume", "14,200 MT", "MoU + spot buy combined"],
              ["Peak Monthly Despatch", "8 x 20' FCL", "Across 3 ports"],
              ["Associated Farmers", "420+", "4 districts, 6 states"],
              ["QC Checks Per Lot", "12-Point", "From intake to despatch"],
              ["Avg. Container Turnaround", "17 days", "RFQ → Vessel sail"],
              ["Partner Collection Centres", "18", "Village-level operations"],
            ].map(([k, v, s]) => (
              <div
                key={k}
                className="p-6 md:p-7 border border-ink/10 bg-canvas card-hover"
              >
                <div className="font-display text-4xl md:text-5xl tracking-tight text-ink mb-2 leading-none">
                  {v}
                </div>
                <div className="font-display text-lg text-ink-soft mb-1">{k}</div>
                <div className="text-xs text-ink-muted">{s}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
