"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, PackageOpen } from "lucide-react";
import { Reveal, Magnetic, SplitText } from "@/components/motion/Reveal";
import { getFlagshipProducts, type Product } from "@/lib/data/products";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/useMotion";

function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  useEffect(() => {
    if (reduced || !ref.current) return;
    const el = ref.current;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setPos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
        opacity: 1,
      });
    };
    const onLeave = () => setPos((p) => ({ ...p, opacity: 0 }));
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <div ref={ref} className={cn("group relative", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-none opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          opacity: pos.opacity * 0.9,
          background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, rgba(217,142,48,0.18), transparent 40%)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-none opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          opacity: pos.opacity * 0.35,
          background: `conic-gradient(from 180deg at ${pos.x}% ${pos.y}%, rgba(217,142,48,0) 0deg, rgba(217,142,48,0.35) 60deg, rgba(163,52,30,0.25) 120deg, rgba(217,142,48,0) 200deg)`,
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 p-[1px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ opacity: pos.opacity }}
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(135deg, rgba(217,142,48,0.55), rgba(163,52,30,0.15) 35%, transparent 60%, rgba(92,110,79,0.35) 90%)",
            mask: "linear-gradient(#000, #000) content-box, linear-gradient(#000,#000)",
            WebkitMask:
              "linear-gradient(#000, #000) content-box, linear-gradient(#000,#000)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
            padding: "1px",
          }}
        />
      </div>
      {children}
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const accent =
    product.slug.includes("cardamom")
      ? "cardamom"
      : product.slug.includes("pepper") || product.slug.includes("chilli")
      ? "paprika"
      : product.slug.includes("turmeric")
      ? "turmeric"
      : "cinnamon";

  return (
    <Reveal y={30} delay={index * 0.07}>
      <Magnetic strength={0.06} className="block w-full">
        <SpotlightCard className="aspect-[4/5]">
          <Link
            href={`/products/${product.slug}`}
            className="relative block h-full w-full overflow-hidden bg-ink/5"
          >
            <div
              aria-hidden
              className="absolute -z-10 inset-0 opacity-40"
              style={{
                background:
                  accent === "cardamom"
                    ? "radial-gradient(120% 80% at 100% 0%, rgba(92,110,79,0.28) 0%, transparent 60%)"
                    : accent === "paprika"
                    ? "radial-gradient(120% 80% at 0% 100%, rgba(163,52,30,0.25) 0%, transparent 60%)"
                    : accent === "turmeric"
                    ? "radial-gradient(120% 80% at 100% 100%, rgba(217,142,48,0.28) 0%, transparent 60%)"
                    : "radial-gradient(120% 80% at 50% 0%, rgba(107,66,38,0.28) 0%, transparent 60%)",
              }}
            />

            <Image
              src={product.heroImage}
              alt={`${product.name} — bulk ${product.category} spice export`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-all duration-[1400ms] ease-out-expo scale-[1.02] group-hover:scale-[1.13]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-ink/82 via-ink/15 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-95" />
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 mix-blend-overlay"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.14) 1px, transparent 0)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-canvas/12 backdrop-blur-md border border-canvas/20 text-[0.62rem] font-condensed uppercase tracking-[0.22em] text-canvas/90">
                <span
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    accent === "cardamom" && "bg-cardamom-300",
                    accent === "paprika" && "bg-paprika-300",
                    accent === "turmeric" && "bg-turmeric-300",
                    accent === "cinnamon" && "bg-cinnamon-300"
                  )}
                />
                {product.category}
              </span>
              {product.flagship && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-none bg-turmeric text-[0.62rem] font-condensed uppercase tracking-[0.22em] text-ink shadow-[0_0_24px_rgba(217,142,48,0.4)]">
                  <PackageOpen size={10} /> Flagship
                </span>
              )}
            </div>

            <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-canvas">
              <div
                aria-hidden
                className="absolute left-5 right-5 top-0 h-px bg-gradient-to-r from-transparent via-canvas/25 to-transparent opacity-60"
              />
              <div className="flex items-center gap-2 mb-3 text-[0.68rem] font-condensed uppercase tracking-[0.2em] text-turmeric/95">
                <span>MOQ {product.moq}</span>
                <span className="w-1 h-1 rounded-full bg-current opacity-50" />
                <span>{product.origin.split(",")[0]}</span>
                <span className="w-1 h-1 rounded-full bg-current opacity-50" />
                <span>{product.hsCode}</span>
              </div>
              <h3 className="font-display text-2xl md:text-[1.85rem] leading-[1.03] tracking-[-0.02em] mb-2 transition-transform duration-600 ease-out-expo group-hover:-translate-y-0.5">
                {product.name}
              </h3>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {product.flavorProfile.slice(0, 3).map((f) => (
                  <span
                    key={f}
                    className="inline-flex items-center px-2 py-0.5 rounded-none border border-canvas/15 bg-canvas/8 text-[0.65rem] text-canvas/80 font-condensed uppercase tracking-wider backdrop-blur-sm"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <p className="text-[13px] text-canvas/78 leading-relaxed line-clamp-2 max-w-[76%]">
                  {product.description.slice(0, 88)}…
                </p>
                <span className="shrink-0 w-11 h-11 rounded-full bg-canvas/12 border border-canvas/25 flex items-center justify-center backdrop-blur-sm transition-all duration-600 ease-out-expo group-hover:bg-turmeric group-hover:border-turmeric group-hover:text-ink group-hover:scale-110 group-hover:rotate-[25deg]">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </div>
          </Link>
        </SpotlightCard>
      </Magnetic>
    </Reveal>
  );
}

export function ProductShowcase() {
  const flagship = getFlagshipProducts();

  return (
    <section className="section-padding relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 -right-32 w-[34rem] h-[34rem] opacity-40 pointer-events-none"
      >
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="blobA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D98E30" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#A3341E" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#6B4226" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            fill="url(#blobA)"
            d="M312,240Q300,320,220,354Q140,388,74,320Q8,252,46,164Q84,76,164,54Q244,32,302,90Q360,148,312,240Z"
          />
        </svg>
      </div>
      <div
        aria-hidden
        className="absolute -bottom-40 -left-32 w-[36rem] h-[36rem] opacity-30 pointer-events-none"
      >
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <linearGradient id="blobB" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5C6E4F" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#D98E30" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#F7F2EA" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            fill="url(#blobB)"
            d="M280,304Q220,384,120,368Q20,352,36,240Q52,128,148,80Q244,32,308,116Q372,200,280,304Z"
          />
        </svg>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(0deg, #1C1815 1px, transparent 1px), linear-gradient(90deg, #1C1815 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
      />

      <div className="container-wide relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20 items-end">
          <div className="lg:col-span-7">
            <Reveal y={20}>
              <div className="flex items-center gap-4 mb-4">
                <span className="h-px w-10 bg-gradient-to-r from-transparent via-turmeric to-turmeric" />
                <div className="eyebrow">Flagship Catalogue</div>
              </div>
            </Reveal>
            <h2 className="text-fluid-h2 leading-[1.03] tracking-[-0.02em] max-w-3xl">
              <SplitText
                text="Twelve export-grade lines, graded and lot-tested at origin."
                triggerOnScroll
                wordDelay={0.03}
              />
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col md:flex-row lg:flex-col items-start lg:items-end justify-between md:items-center gap-6">
            <Reveal y={16} delay={0.1}>
              <p className="text-ink-soft max-w-md leading-relaxed">
                From Malabar black pepper to Alleppey turmeric fingers, our flagship
                lines move in container volumes every week. Request a spec sheet and
                sample for exact grading parameters.
              </p>
            </Reveal>
            <Reveal y={16} delay={0.15}>
              <Link
                href="/products"
                className="group inline-flex items-center gap-3 border border-ink/20 text-ink px-7 py-4 hover:border-ink hover:bg-ink hover:text-canvas transition-all duration-600 ease-out-expo"
              >
                <span className="font-condensed uppercase tracking-[0.22em] text-[0.82rem]">
                  Full Catalogue
                </span>
                <span className="w-8 h-8 rounded-full border border-current/30 flex items-center justify-center transition-all duration-500 group-hover:bg-turmeric group-hover:border-turmeric group-hover:text-ink group-hover:translate-x-0.5">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {flagship.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
