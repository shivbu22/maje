"use client";

import { useEffect, useState } from "react";
import { useLenisState } from "@/providers/SmoothScroll";
import { cn } from "@/lib/utils";

export function ScrollProgress() {
  const { progress } = useLenisState();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="fixed top-0 inset-x-0 h-px z-[60] pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-turmeric via-paprika to-cardamom origin-left will-change-transform transition-transform duration-75"
        style={{ transform: `scaleX(${Math.min(progress || 0, 1)})` }}
      />
    </div>
  );
}

export function PageLoader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [p, setP] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 120);
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (t: number) => {
      const elapsed = t - start;
      const prog = Math.min(elapsed / duration, 1);
      setP(1 - Math.pow(1 - prog, 4));
      if (prog < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setPhase(2);
          setTimeout(onDone, 600);
        }, 80);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      clearTimeout(t1);
      cancelAnimationFrame(raf);
    };
  }, [onDone]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] bg-canvas flex items-center justify-center transition-opacity duration-700",
        phase === 2 && "opacity-0 pointer-events-none"
      )}
    >
      <div className="flex flex-col items-center gap-10">
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="currentColor"
              className="text-ink/8"
              strokeWidth="1"
            />
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="currentColor"
              className="text-turmeric"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeDasharray="276.46"
              strokeDashoffset={276.46 * (1 - p)}
              transform="rotate(-90 50 50)"
              style={{ transition: "stroke-dashoffset 20ms linear" }}
            />
            <g transform="translate(50 50)">
              <circle r="3.2" fill="#A3341E" cy="-26" />
              <path
                d="M-18 26 C-16 10 -10 -14 0 -14 C10 -14 16 10 18 26"
                fill="none"
                stroke="#D98E30"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="-13" cy="24" r="2" fill="#5C6E4F" />
              <circle cx="13" cy="24" r="2" fill="#6B4226" />
            </g>
          </svg>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="font-display text-2xl tracking-tight text-ink">
            Majestic <span className="text-turmeric">Essence</span>
          </div>
          <div className="font-condensed text-[0.62rem] tracking-[0.3em] uppercase text-ink-muted">
            Spice Exporters · India · Loading — {Math.round(p * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
}
