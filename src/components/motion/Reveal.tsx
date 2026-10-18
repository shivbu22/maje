"use client";

import { ReactNode, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import {
  useIsomorphicLayoutEffect,
  usePrefersReducedMotion,
} from "@/hooks/useMotion";

gsap.registerPlugin(ScrollTrigger);

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  as?: keyof JSX.IntrinsicElements;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  blur = true,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    if (reduced) return;

    const el = ref.current;
    gsap.set(el, { y, opacity: 0, filter: blur ? "blur(12px)" : "blur(0px)" });

    const tween = gsap.to(el, {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1.1,
      ease: "expo.out",
      delay,
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        toggleActions: "play none none reverse",
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [delay, y, blur, reduced]);

  const Tag = as as any;
  return (
    <Tag ref={ref as any} className={cn(className)}>
      {children}
    </Tag>
  );
}

export function SplitText({
  text,
  className,
  wordDelay = 0.035,
  startDelay = 0,
  triggerOnScroll = false,
}: {
  text: string;
  className?: string;
  wordDelay?: number;
  startDelay?: number;
  triggerOnScroll?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const words = text.split(" ").filter(Boolean);

  useIsomorphicLayoutEffect(() => {
    if (!ref.current) return;
    if (reduced) return;

    const spans = ref.current.querySelectorAll<HTMLElement>("[data-word]");
    gsap.set(spans, { yPercent: 110, opacity: 0 });

    const timeline = gsap.timeline({
      defaults: { ease: "expo.out" },
      scrollTrigger: triggerOnScroll
        ? {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        : undefined,
    });

    timeline.to(spans, {
      yPercent: 0,
      opacity: 1,
      duration: 1.1,
      stagger: wordDelay,
      delay: startDelay,
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === ref.current) st.kill();
      });
    };
  }, [wordDelay, startDelay, triggerOnScroll, reduced, words.length]);

  return (
    <div ref={ref} className={cn("reveal-mask inline-block", className)}>
      {words.map((w, i) => (
        <span
          key={i}
          data-word
          className="inline-block align-bottom pr-[0.28em] will-change-transform"
        >
          {w}
        </span>
      ))}
    </div>
  );
}

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: keyof JSX.IntrinsicElements;
};

export function Magnetic({
  children,
  className,
  strength = 0.25,
  as = "div",
}: MagneticProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reduced || typeof window === "undefined") return;
    const el = ref.current;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      gsap.to(el, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: "expo.out",
      });
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "expo.out" });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength, reduced]);

  const Tag = as as any;
  return (
    <Tag ref={ref as any} className={cn("inline-block will-change-transform", className)}>
      {children}
    </Tag>
  );
}
