"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Play, Layers, TrendingUp, Award } from "lucide-react";
import { SplitText } from "@/components/motion/Reveal";
import { usePrefersReducedMotion } from "@/hooks/useMotion";
import { companyStats } from "@/lib/data/site";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const parallaxWrap = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const trigger = parallaxWrap.current;
    if (reduced || !trigger) return;
    const img = trigger.querySelector<HTMLElement>("[data-parallax]");
    const overlayGlow = trigger.querySelector<HTMLElement>("[data-glow]");
    if (!img) return;

    const tween = gsap.to(img, {
      yPercent: 22,
      scale: 1.18,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    const glowTween = overlayGlow
      ? gsap.to(overlayGlow, {
          opacity: 0.95,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
      : null;

    return () => {
      tween.kill();
      glowTween?.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === trigger) st.kill();
      });
    };
  }, [reduced]);

  return (
    <section className="relative min-h-[100svh] flex items-end pt-32 pb-16 md:pb-24 overflow-hidden">
      <div ref={parallaxWrap} className="absolute inset-0 -z-0">
        <div data-parallax className="absolute inset-0 scale-110 will-change-transform">
          <Image
            src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cinematic%20wide%20shot%20kerala%20spice%20plantation%20morning%20mist%20over%20cardamom%20plants%20and%20tea%20hills%20warm%20golden%20hour%20light%20documentary%20editorial%20photography%20wide%20angle%20anamorphic&image_size=landscape_16_9"
            alt="Kerala spice plantation at sunrise — Majestic Essence origin farms"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div
          data-glow
          aria-hidden
          className="absolute inset-0 opacity-70 will-change-transform"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 12% 40%, rgba(217,142,48,0.45) 0%, transparent 46%), radial-gradient(ellipse at 88% 75%, rgba(163,52,30,0.38) 0%, transparent 52%), radial-gradient(ellipse at 50% 8%, rgba(92,110,79,0.32) 0%, transparent 55%)",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-canvas/35 via-canvas/25 to-canvas" />
        <div className="absolute inset-0 bg-gradient-to-r from-canvas/88 via-canvas/22 to-transparent md:to-canvas/12" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-canvas via-canvas/80 to-transparent" />

        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        <svg
          aria-hidden
          className="absolute inset-x-0 bottom-0 w-full h-48 opacity-40 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 200"
        >
          <defs>
            <linearGradient id="wv" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#F7F2EA" stopOpacity="0" />
              <stop offset="50%" stopColor="#F7F2EA" stopOpacity="1" />
              <stop offset="100%" stopColor="#F7F2EA" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path fill="none" stroke="url(#wv)" strokeWidth="1" d="M0 140 Q 360 60 720 130 T 1440 110" />
          <path fill="none" stroke="url(#wv)" strokeWidth="1" d="M0 170 Q 360 100 720 160 T 1440 140" opacity="0.5" />
        </svg>
      </div>

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px w-10 bg-gradient-to-r from-turmeric via-turmeric to-transparent" />
              <span className="eyebrow !text-ink-soft">
                EST. {companyStats.establishedYear} · KOCHI, INDIA · EXPORTING TO {companyStats.countriesServed}+ MARKETS
              </span>
            </div>

            <h1 className="font-display text-fluid-hero leading-[0.98] tracking-[-0.03em] text-ink max-w-5xl mb-10">
              <SplitText
                text="Bulk spices, sourced"
                startDelay={0.25}
                wordDelay={0.04}
                className="block"
              />
              <span className="block italic font-light mt-3 md:mt-4">
                <SplitText
                  text="at origin. Delivered with"
                  startDelay={0.6}
                  wordDelay={0.04}
                  className="block"
                />
              </span>
              <span className="relative inline-block">
                <span
                  aria-hidden
                  className="absolute -inset-x-4 -inset-y-2 -z-10 rounded-md opacity-75 blur-[2px]"
                  style={{
                    background:
                      "linear-gradient(110deg, rgba(217,142,48,0) 8%, rgba(217,142,48,0.35) 50%, rgba(217,142,48,0) 92%)",
                  }}
                />
                <SplitText
                  text="traceable proof."
                  startDelay={0.9}
                  wordDelay={0.05}
                  className="block !text-turmeric mt-3 md:mt-4"
                />
              </span>
            </h1>

            <p className="text-fluid-lead text-ink-soft max-w-xl leading-relaxed mb-12">
              Majestic Essence partners with importers, distributors, and food manufacturers
              across 28 countries to deliver <strong className="font-semibold text-ink">traceable,
              certification-backed bulk spices</strong> — direct from 420+ smallholder farms
              in India&apos;s spice-growing belt.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center gap-2 font-condensed uppercase tracking-[0.22em] text-[0.82rem] font-medium bg-ink text-canvas px-8 py-4 overflow-hidden transition-all duration-600 ease-out-expo hover:shadow-[0_20px_60px_-15px_rgba(28,24,21,0.6)]"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-br from-paprika via-turmeric-500 to-turmeric-300 translate-y-full group-hover:translate-y-0 transition-transform duration-600 ease-out-expo"
                />
                <span className="relative flex items-center gap-2">
                  Request a Quote
                  <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
              <Link
                href="/sourcing"
                className="group inline-flex items-center justify-center gap-3 border border-ink/20 text-ink px-7 py-4 hover:border-ink hover:bg-ink/5 transition-all duration-600 ease-out-expo backdrop-blur-sm bg-canvas/30"
              >
                <span className="w-8 h-8 rounded-full bg-turmeric/15 border border-turmeric/30 flex items-center justify-center group-hover:bg-turmeric group-hover:border-turmeric transition-all duration-500">
                  <Play size={13} fill="currentColor" className="text-turmeric group-hover:text-ink ml-0.5" />
                </span>
                <span className="font-condensed uppercase tracking-[0.22em] text-[0.82rem]">
                  See the Sourcing Journey
                </span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-8 mt-16 pt-8 border-t border-ink/10 max-w-2xl">
              {[
                { a: "FSSAI / Spices Board", b: "Registered Exporter", icon: Award },
                { a: "MOQ", b: "From 500 KG", icon: Layers },
                { a: "Response", b: "Under 12 hours", icon: TrendingUp },
              ].map(({ a, b, icon: Icon }) => (
                <div key={a} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full border border-ink/10 bg-canvas/60 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-turmeric" />
                  </div>
                  <div>
                    <div className="spec-label">{a}</div>
                    <div className="font-display text-lg text-ink mt-0.5">{b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 hidden lg:flex flex-col gap-4 items-end justify-end">
            <button
              aria-label="Scroll to explore"
              onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
              className="group flex flex-col items-end gap-2 text-ink-muted hover:text-ink transition-colors"
            >
              <span className="font-condensed uppercase text-[0.68rem] tracking-[0.28em]">
                Scroll
              </span>
              <span className="relative w-px h-16 bg-ink/20 overflow-hidden">
                <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-turmeric to-paprika animate-[scroll_2s_ease-in-out_infinite]" />
              </span>
              <ArrowDown size={16} className="animate-bounce" />
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
      `}</style>
    </section>
  );
}
