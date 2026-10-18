"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/useMotion";

gsap.registerPlugin(ScrollTrigger);

type SeedPos = {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  delay: number;
  ringX: number;
  ringY: number;
};

export function CardamomExplode() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  const seedPositions = useMemo<SeedPos[]>(() => {
    const seeds: SeedPos[] = [];
    const n = 22;
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(-1 + (2 * i) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      const radius = 180 + Math.random() * 90;
      const ringAngle = (i / n) * Math.PI * 2;
      const ringRadius = 140 + (i % 3) * 30;
      seeds.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        rotX: Math.random() * 720 - 360,
        rotY: Math.random() * 720 - 360,
        rotZ: Math.random() * 360 - 180,
        scale: 0.7 + Math.random() * 0.7,
        delay: (Math.abs(radius - 200) / 200) * 0.15 + Math.random() * 0.08,
        ringX: Math.cos(ringAngle) * ringRadius,
        ringY: Math.sin(ringAngle) * ringRadius * 0.55,
      });
    }
    return seeds;
  }, []);

  const dustPositions = useMemo(() => {
    return Array.from({ length: 42 }, () => ({
      x: (Math.random() - 0.5) * 700,
      y: (Math.random() - 0.5) * 450,
      s: 1 + Math.random() * 3,
      d: 0.1 + Math.random() * 0.5,
      op: 0.2 + Math.random() * 0.4,
    }));
  }, []);

  useEffect(() => {
    if (reduced || !sectionRef.current || !pinRef.current) return;
    const section = sectionRef.current;
    const pin = pinRef.current;
    const ctx = gsap.context(() => {
      const podLeft = pin.querySelector<HTMLElement>("[data-pod-left]");
      const podRight = pin.querySelector<HTMLElement>("[data-pod-right]");
      const podCore = pin.querySelector<HTMLElement>("[data-pod-core]");
      const podSeeds = pin.querySelectorAll<HTMLElement>("[data-seed]");
      const dustParticles = pin.querySelectorAll<HTMLElement>("[data-dust]");
      const headline = pin.querySelector<HTMLElement>("[data-headline]");
      const subline = pin.querySelector<HTMLElement>("[data-subline]");
      const cta = pin.querySelector<HTMLElement>("[data-cta]");
      const ring = pin.querySelector<HTMLElement>("[data-ring-glow]");

      gsap.set(podSeeds, {
        x: 0,
        y: 0,
        z: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        opacity: 0,
        scale: (i) => (seedPositions[i] ? seedPositions[i].scale : 1),
      });
      gsap.set(dustParticles, { opacity: 0, scale: 0 });
      gsap.set([podLeft, podRight], { transformPerspective: 1200 });
      gsap.set(podCore, { opacity: 0, scale: 0.6 });
      gsap.set(headline, { y: 40, opacity: 0, filter: "blur(12px)" });
      gsap.set(subline, { y: 24, opacity: 0 });
      gsap.set(cta, { y: 20, opacity: 0 });
      gsap.set(ring, { opacity: 0, scale: 0.85 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          anticipatePin: 1,
        },
        defaults: { ease: "none" },
      });

      tl.to(podLeft, { rotateY: -72, xPercent: -18, z: -40, duration: 0.35 }, 0.08);
      tl.to(podRight, { rotateY: 72, xPercent: 18, z: -40, duration: 0.35 }, 0.08);
      tl.to(podCore, { opacity: 1, scale: 1, duration: 0.2 }, 0.2);
      tl.to(podCore, { opacity: 0, scale: 1.6, duration: 0.2 }, 0.42);

      podSeeds.forEach((el, i) => {
        const p = seedPositions[i];
        if (!p) return;
        const startAt = 0.35 + p.delay;
        tl.to(
          el,
          {
            opacity: 1,
            duration: 0.08,
          },
          startAt
        );
        tl.to(
          el,
          {
            x: p.x,
            y: p.y,
            z: p.z,
            rotateX: p.rotX,
            rotateY: p.rotY,
            rotateZ: p.rotZ,
            duration: 0.4,
            ease: "power3.out",
          },
          startAt
        );
        tl.to(
          el,
          {
            x: p.ringX,
            y: p.ringY,
            z: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: i * 18,
            duration: 0.35,
            ease: "power2.inOut",
          },
          startAt + 0.5
        );
      });

      dustParticles.forEach((el, i) => {
        const d = dustPositions[i];
        if (!d) return;
        tl.to(
          el,
          {
            opacity: d.op,
            x: d.x,
            y: d.y,
            scale: d.s,
            duration: 0.4,
            ease: "power2.out",
          },
          0.32 + d.d
        );
        tl.to(
          el,
          {
            opacity: 0,
            scale: d.s * 1.6,
            duration: 0.5,
            ease: "power1.out",
          },
          0.72 + d.d
        );
      });

      tl.to(ring, { opacity: 0.65, scale: 1, duration: 0.35 }, 0.9);
      tl.to(headline, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.4, ease: "expo.out" }, 0.95);
      tl.to(subline, { y: 0, opacity: 1, duration: 0.35, ease: "expo.out" }, 1.08);
      tl.to(cta, { y: 0, opacity: 1, duration: 0.3, ease: "expo.out" }, 1.18);

      tl.to(
        [podLeft, podRight],
        { opacity: 0, scale: 0.85, duration: 0.25, ease: "power1.in" },
        0.82
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced, seedPositions, dustPositions]);

  if (reduced) {
    return (
      <section className="section-padding bg-ink text-canvas relative overflow-hidden">
        <div className="container-wide text-center">
          <h2 className="text-fluid-h2 max-w-3xl mx-auto leading-[1.05] tracking-tight">
            Queen of Spices. Hand-sorted in Idukki.
          </h2>
          <p className="mt-6 text-canvas/70 max-w-xl mx-auto">
            Large-bold green cardamom pods, harvested at peak oil content from the
            misty Western Ghats. Cleaned in controlled-environment facilities to
            preserve aroma.
          </p>
          <Link
            href="/products/cardamom-green"
            className="btn-accent mt-10 inline-flex"
          >
            View Cardamom Specs
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[200vh]">
      <div
        ref={pinRef}
        className="relative w-full h-screen overflow-hidden bg-ink text-canvas"
        style={{ perspective: 1400 }}
      >
        <div
          className="absolute inset-0 opacity-60 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 45%, rgba(92,110,79,0.45) 0%, transparent 55%), radial-gradient(ellipse at 15% 80%, rgba(163,52,30,0.35) 0%, transparent 50%), radial-gradient(ellipse at 85% 20%, rgba(217,142,48,0.3) 0%, transparent 48%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #F7F2EA 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.08]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="cv-lines" x="0" y="0" width="220" height="220" patternUnits="userSpaceOnUse">
              <path d="M 0 220 Q 110 180 220 220" fill="none" stroke="#F7F2EA" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cv-lines)" />
        </svg>

        <div
          data-ring-glow
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="relative" style={{ width: 420, height: 240 }}>
            <div className="absolute inset-0 rounded-[50%] bg-cardamom/25 blur-3xl" />
            <div
              className="absolute inset-0 rounded-[50%] border border-cardamom-300/40"
              style={{ transform: "rotateX(62deg)" }}
            />
            <div
              className="absolute inset-4 rounded-[50%] border border-turmeric-300/25"
              style={{ transform: "rotateX(62deg) rotateZ(12deg)" }}
            />
          </div>
        </div>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            data-pod-left
            style={{ transformStyle: "preserve-3d", transformOrigin: "100% 50%" }}
          >
            <PodHalf mirror={false} />
          </div>
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            data-pod-right
            style={{ transformStyle: "preserve-3d", transformOrigin: "0% 50%" }}
          >
            <PodHalf mirror={true} />
          </div>

          <div
            data-pod-core
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-24 rounded-[38%] bg-gradient-to-br from-cardamom-400 via-cardamom-500 to-cardamom-700 shadow-[0_0_80px_20px_rgba(92,110,79,0.55)]"
          >
            <div className="absolute inset-[14%] rounded-[40%] bg-gradient-to-b from-cardamom-200/60 to-transparent" />
          </div>

          {seedPositions.map((_, i) => (
            <div
              key={i}
              data-seed
              className="absolute left-0 top-0 will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Seed variant={i % 5} />
            </div>
          ))}

          {dustPositions.map((d, i) => (
            <div
              key={`dust-${i}`}
              data-dust
              className="absolute left-0 top-0 rounded-full will-change-transform"
              style={{
                width: 6,
                height: 6,
                background: i % 4 === 0 ? "#D98E30" : i % 4 === 1 ? "#F5D29B" : "#DCE5D6",
                transform: `translate(-50%,-50%) translate(${d.x}px,${d.y}px) scale(${d.s})`,
              }}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
          <div
            data-headline
            className="font-display text-fluid-h2 leading-[1.02] tracking-tight text-canvas max-w-4xl mx-auto px-6"
          >
            <span className="italic font-light">Queen of Spices.</span>
            <br />
            <span className="text-turmeric">Hand-sorted in Idukki.</span>
          </div>
          <div
            data-subline
            className="mt-6 text-canvas/70 max-w-xl mx-auto px-6 text-[15px] leading-relaxed"
          >
            Large-bold green cardamom pods, harvested at peak oil content from the
            misty Western Ghats. Cleaned in controlled-environment facilities to
            preserve aroma and prevent discoloration.
          </div>
        </div>

        <div
          data-cta
          className="absolute inset-x-0 bottom-[14%] flex justify-center pointer-events-auto"
        >
          <Link
            href="/products/cardamom-green"
            className="group inline-flex items-center gap-3 font-condensed uppercase tracking-widest text-sm border border-turmeric/60 text-turmeric px-7 py-4 hover:bg-turmeric hover:text-ink transition-all duration-500 ease-out-expo"
          >
            View Cardamom Specs
            <span className="w-8 h-8 rounded-full border border-current/40 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-1">
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>

        <div className="absolute top-8 left-8 md:top-10 md:left-16">
          <div className="font-condensed uppercase text-[0.68rem] tracking-[0.28em] text-turmeric/80">
            Flagship · 01
          </div>
          <div className="mt-2 font-display text-2xl text-canvas/90">
            Green Cardamom
          </div>
        </div>
        <div className="absolute bottom-8 right-8 md:bottom-10 md:right-16 text-right">
          <div className="font-condensed uppercase text-[0.68rem] tracking-[0.28em] text-canvas/40">
            MOQ · 500 KG
          </div>
          <div className="mt-2 font-display text-xl text-canvas/60">
            8mm · 7mm · 6mm
          </div>
        </div>
      </div>
    </section>
  );
}

function PodHalf({ mirror }: { mirror: boolean }) {
  return (
    <div
      className="relative"
      style={{
        width: 96,
        height: 152,
        transform: `translate(-50%, -50%) scaleX(${mirror ? -1 : 1})`,
      }}
    >
      <div
        className="absolute inset-0 rounded-[46%_46%_40%_40%/62%_62%_38%_38%] bg-gradient-to-br from-cardamom-300 via-cardamom-500 to-cardamom-800 shadow-[inset_-14px_-8px_30px_rgba(0,0,0,0.35),inset_8px_4px_18px_rgba(220,229,214,0.25)]"
      />
      <div
        className="absolute left-[26%] right-[24%] top-[10%] bottom-[8%] rounded-[48%] bg-cardamom-600/60 blur-[1px]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(36,48,28,0.55) 0 1px, transparent 1px 16px), repeating-linear-gradient(90deg, rgba(220,229,214,0.08) 0 1px, transparent 1px 14px)",
        }}
      />
      <div className="absolute inset-x-[18%] top-[6%] h-8 rounded-full bg-cardamom-200/30 blur-md" />
      <div className="absolute -right-2 top-[22%] w-1.5 h-10 rounded-full bg-cardamom-700/70" />
      <div className="absolute -right-1.5 top-[46%] w-1.5 h-12 rounded-full bg-cardamom-700/70" />
      <div className="absolute -right-2.5 top-[70%] w-1.5 h-10 rounded-full bg-cardamom-700/70" />
    </div>
  );
}

function Seed({ variant }: { variant: number }) {
  const palettes = [
    { a: "#3C4A33", b: "#7A8A67", c: "#28301F" },
    { a: "#2F3B26", b: "#687A55", c: "#202818" },
    { a: "#44331C", b: "#8D6639", c: "#2A1E10" },
    { a: "#3C4A33", b: "#8EA477", c: "#28301F" },
    { a: "#52391C", b: "#A3753D", c: "#30200E" },
  ];
  const p = palettes[variant] ?? palettes[0];
  const shape = variant % 3;
  return (
    <div
      className="relative"
      style={{
        width: 22,
        height: 22,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className={`absolute inset-0 ${
          shape === 0
            ? "rounded-[48%]"
            : shape === 1
            ? "rounded-[42%_58%_48%_52%/58%_40%_60%_42%]"
            : "rounded-[30%]"
        } shadow-[0_4px_14px_rgba(0,0,0,0.5)]`}
        style={{
          background: `radial-gradient(circle at 30% 26%, ${p.b} 0%, ${p.a} 55%, ${p.c} 100%)`,
        }}
      />
      <div className="absolute left-[18%] top-[16%] w-[28%] h-[20%] rounded-full bg-white/30 blur-[1px]" />
    </div>
  );
}
