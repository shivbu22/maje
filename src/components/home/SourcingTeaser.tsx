"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sprout, Factory, Ship, Leaf, Package } from "lucide-react";
import { Reveal, SplitText } from "@/components/motion/Reveal";
import { sourcingStages } from "@/lib/data/site";
import { usePrefersReducedMotion } from "@/hooks/useMotion";

gsap.registerPlugin(ScrollTrigger);

const stageIcons = [Sprout, Leaf, Factory, Package, Ship];

export function SourcingTeaser() {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !lineRef.current) return;
    const line = lineRef.current;

    const tween = gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: line.parentElement,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true,
        },
      }
    );

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === line.parentElement) st.kill();
      });
    };
  }, [reduced]);

  return (
    <section className="relative bg-ink text-canvas overflow-hidden section-padding">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 10%, rgba(217,142,48,0.25) 0%, transparent 45%), radial-gradient(circle at 10% 90%, rgba(163,52,30,0.25) 0%, transparent 50%)",
        }}
      />
      <div className="container-wide relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 md:mb-24">
          <div className="lg:col-span-8">
            <Reveal y={20}>
              <div className="eyebrow !text-turmeric mb-4">Farm-to-Vessel · 5 Stages</div>
            </Reveal>
            <h2 className="text-fluid-h2 leading-[1.05] tracking-tight text-canvas max-w-4xl">
              <SplitText
                text="From Western Ghats soil to your warehouse door, in five controlled steps."
                triggerOnScroll
                wordDelay={0.03}
                className="text-canvas"
              />
            </h2>
          </div>
          <div className="lg:col-span-4 flex items-end">
            <Reveal y={20} delay={0.1}>
              <Link href="/sourcing" className="group inline-flex items-center gap-3 text-canvas">
                <span className="font-condensed uppercase tracking-[0.22em] text-sm">
                  Walk the sourcing line
                </span>
                <span className="w-10 h-10 rounded-full border border-canvas/30 flex items-center justify-center group-hover:bg-turmeric group-hover:border-turmeric group-hover:text-ink transition-all duration-500">
                  <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="relative">
          <div
            ref={lineRef}
            aria-hidden
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-turmeric via-paprika to-cardamom md:-translate-x-1/2 origin-top"
          />

          <div className="space-y-16 md:space-y-28">
            {sourcingStages.map((stage, i) => {
              const Icon = stageIcons[i];
              const leftSide = i % 2 === 0;
              return (
                <div
                  key={stage.id}
                  className={`relative grid md:grid-cols-2 md:gap-16 items-center`}
                >
                  <div
                    className={`pl-16 md:pl-0 ${
                      leftSide ? "md:order-1" : "md:order-2 md:col-start-2"
                    }`}
                  >
                    <div className="absolute left-0 md:left-1/2 top-2 md:top-8 -translate-x-0 md:-translate-x-1/2">
                      <div className="relative">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-ink border border-canvas/20 flex items-center justify-center">
                          <Icon size={18} className="text-turmeric" />
                        </div>
                        <div className="absolute inset-0 rounded-full bg-turmeric/20 blur-md -z-10" />
                      </div>
                    </div>
                    <Reveal y={24} delay={0.05 * i}>
                      <div className="eyebrow !text-turmeric/80 mb-3">{stage.eyebrow}</div>
                      <h3 className="font-display text-2xl md:text-3xl text-canvas mb-4 tracking-tight">
                        {stage.title}
                      </h3>
                      <p className="text-canvas/70 leading-relaxed max-w-md mb-6">
                        {stage.description}
                      </p>
                      <ul className="space-y-2">
                        {stage.bullets.slice(0, 2).map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-3 text-sm text-canvas/60"
                          >
                            <span className="mt-1.5 w-1 h-1 rounded-full bg-turmeric shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>

                  <div className={`pl-16 md:pl-0 mt-6 md:mt-0 ${leftSide ? "md:order-2" : "md:order-1 md:col-start-1 md:row-start-1"}`}>
                    <Reveal y={20} delay={0.1 + i * 0.05}>
                      <Link
                        href="/sourcing"
                        className="group relative block aspect-[4/3] overflow-hidden rounded-sm"
                      >
                        <Image
                          src={stage.image}
                          alt={`${stage.title} — Majestic Essence sourcing stage ${stage.stage}`}
                          fill
                          sizes="(min-width: 1024px) 40vw, 100vw"
                          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                        <div className="absolute top-4 left-4 font-display text-xl text-canvas/90">
                          0{stage.stage}
                        </div>
                      </Link>
                    </Reveal>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
