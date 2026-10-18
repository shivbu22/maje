"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/motion/Reveal";
import { usePrefersReducedMotion } from "@/hooks/useMotion";
import { companyStats, certifications } from "@/lib/data/site";
import { formatNumber } from "@/lib/utils";
import {
  Leaf,
  Globe2,
  Scale,
  Boxes,
  BadgeCheck,
  Trophy,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function CountUp({ target, suffix = "", start }: { target: number; suffix?: string; start: boolean }) {
  const [val, setVal] = useState(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const duration = 1800;
    const tick = (t: number) => {
      const p = Math.min((t - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [target, start]);

  return (
    <span>
      {formatNumber(val)}
      {suffix}
    </span>
  );
}

export function TrustBar() {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const stats = [
    {
      label: "Years in Export",
      value: companyStats.yearsInExport,
      suffix: "",
      sub: "Since 2011",
      icon: <Trophy size={22} className="text-turmeric" />,
    },
    {
      label: "Countries Served",
      value: companyStats.countriesServed,
      suffix: "+",
      sub: "6 Regions",
      icon: <Globe2 size={22} className="text-paprika" />,
    },
    {
      label: "Total Tonnes Shipped",
      value: companyStats.totalTonnesShipped,
      suffix: "+",
      sub: "Cumulative volume",
      icon: <Boxes size={22} className="text-cardamom" />,
    },
    {
      label: "Active SKUs",
      value: companyStats.skuCount,
      suffix: "",
      sub: "Whole / Ground / Blends",
      icon: <Scale size={22} className="text-cinnamon" />,
    },
  ];

  return (
    <section ref={ref} className="relative border-y border-ink/10 bg-canvas/60 backdrop-blur-sm">
      <div className="container-wide py-12 md:py-16">
        <Reveal y={20} className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center bg-canvas">
                  {s.icon}
                </div>
                <div className="spec-label">In numbers</div>
              </div>
              <div className="font-display text-5xl md:text-6xl tracking-tight text-ink leading-none">
                {reduced ? (
                  <span>{formatNumber(s.value)}{s.suffix}</span>
                ) : (
                  <CountUp target={s.value} suffix={s.suffix} start={inView} />
                )}
              </div>
              <div className="font-display text-lg text-ink-soft">{s.label}</div>
              <div className="text-sm text-ink-muted">{s.sub}</div>
            </div>
          ))}
        </Reveal>

        <div className="mt-16 pt-10 border-t border-ink/10">
          <Reveal y={16}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
              <div>
                <div className="eyebrow mb-2">Compliance</div>
                <h3 className="font-display text-fluid-h3 max-w-xl">
                  Export-grade documentation for every consignment.
                </h3>
              </div>
              <p className="text-ink-soft max-w-md">
                Every 20&apos; FCL leaves our facility with a traceability report,
                lot-level COA, and export documentation set. No exceptions.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.slice(0, 8).map((c, i) => (
              <Reveal
                key={c.id}
                delay={i * 0.05}
                y={12}
                className="group relative h-[88px] md:h-[96px] border border-ink/10 bg-canvas p-3 md:p-4 flex items-center gap-3 md:gap-4 card-hover"
              >
                <div className={`shrink-0 w-11 h-11 md:w-12 md:h-12 rounded-md flex items-center justify-center text-xs md:text-sm font-bold tracking-tight ${c.accentColor}`}>
                  {c.logoLetter}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs md:text-sm leading-tight text-ink truncate">
                    {c.name.replace(/\s*\(.*\)/, "")}
                  </div>
                  <div className="text-[10px] md:text-[11px] text-ink-muted font-medium mt-1 flex items-center gap-1">
                    <BadgeCheck size={12} className="text-turmeric shrink-0" />
                    <span className="truncate">
                      Valid · {c.validUntil || "Active"}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
