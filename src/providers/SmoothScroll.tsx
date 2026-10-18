"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { ReactLenis, useLenis } from "@studio-freight/react-lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/useMotion";

gsap.registerPlugin(ScrollTrigger);

type LenisContextType = {
  isReady: boolean;
  progress: number;
};

const LenisContext = createContext<LenisContextType>({
  isReady: false,
  progress: 0,
});

export function useLenisState() {
  return useContext(LenisContext);
}

function LenisBridge() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(() => {});
    };
  }, [lenis]);
  return null;
}

function ProgressListener({ onUpdate }: { onUpdate: (n: number) => void }) {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    const handler = ({ progress }: { progress: number }) => onUpdate(progress);
    lenis.on("scroll", handler);
    return () => lenis.off("scroll", handler);
  }, [lenis, onUpdate]);
  return null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  if (reduced) {
    return (
      <LenisContext.Provider value={{ isReady, progress }}>
        <ScrollRefresh>{children}</ScrollRefresh>
      </LenisContext.Provider>
    );
  }

  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2,
        lerp: 0.08,
      }}
      className="relative"
    >
      <LenisContext.Provider value={{ isReady, progress }}>
        <LenisBridge />
        <ProgressListener onUpdate={setProgress} />
        <ScrollRefresh>{children}</ScrollRefresh>
      </LenisContext.Provider>
    </ReactLenis>
  );
}

function ScrollRefresh({ children }: { children: ReactNode }) {
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, []);
  return <>{children}</>;
}
