"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowUpRight, PackageOpen, Filter, X } from "lucide-react";
import { Reveal, Magnetic, SplitText } from "@/components/motion/Reveal";
import { products, productCategories, type ProductCategory } from "@/lib/data/products";
import { cn } from "@/lib/utils";

function ProductCard({ product, index }: { product: any; index: number }) {
  return (
    <Reveal y={24} delay={Math.min(index, 10) * 0.03}>
      <Magnetic strength={0.07} className="block w-full">
        <Link
          href={`/products/${product.slug}`}
          className="group block relative aspect-[4/5] overflow-hidden bg-ink/5 card-hover"
        >
          <Image
            src={product.heroImage}
            alt={`${product.name} — ${product.category} spice export`}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
            className="object-cover transition-all duration-[1100ms] ease-out-expo scale-100 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-canvas/90 backdrop-blur-sm text-[0.62rem] font-condensed uppercase tracking-[0.2em] text-ink-soft">
              {product.category}
            </span>
            {product.flagship && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-turmeric text-[0.62rem] font-condensed uppercase tracking-[0.2em] text-ink">
                <PackageOpen size={10} />
                Flagship
              </span>
            )}
          </div>

          <div className="absolute bottom-0 inset-x-0 p-5 md:p-6 text-canvas">
            <div className="flex items-center gap-2 mb-2 text-[0.68rem] font-condensed uppercase tracking-widest text-turmeric/90">
              <span>MOQ {product.moq}</span>
              <span className="w-1 h-1 rounded-full bg-current opacity-50" />
              <span>{product.origin.split(",")[0]}</span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl leading-[1.05] tracking-tight mb-2">
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <p className="text-sm text-canvas/80 line-clamp-2 max-w-[75%]">
                {product.description.slice(0, 74)}…
              </p>
              <span className="shrink-0 w-10 h-10 rounded-full bg-canvas/15 border border-canvas/30 flex items-center justify-center transition-all duration-500 group-hover:bg-turmeric group-hover:border-turmeric group-hover:text-ink">
                <ArrowUpRight size={16} />
              </span>
            </div>
          </div>
        </Link>
      </Magnetic>
    </Reveal>
  );
}

export default function ProductsPage() {
  const [active, setActive] = useState<ProductCategory | "all">("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  return (
    <>
      <section className="pt-40 pb-10 md:pt-48 md:pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(ellipse at 20% 0, #A3341E 0%, transparent 50%)",
          }}
        />
        <div className="container-wide relative">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <Reveal y={20}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-10 bg-turmeric" />
                  <span className="eyebrow">{products.length} SKUs · 5 Categories</span>
                </div>
              </Reveal>
              <h1 className="text-fluid-hero leading-[0.98] tracking-[-0.025em] max-w-5xl">
                <span className="block">
                  <SplitText text="Export-grade lines, every lot" triggerOnScroll wordDelay={0.03} />
                </span>
                <span className="block italic font-light mt-2 text-ink-soft">
                  <SplitText text="lab-tested and container-ready." triggerOnScroll wordDelay={0.03} startDelay={0.25} />
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3">
              <Reveal y={20} delay={0.1}>
                <p className="text-ink-soft leading-relaxed max-w-sm">
                  Filter by category. Click any card for origin, HS code, MOQ, grades,
                  packaging, shelf life, and a direct RFQ button pre-filled for that SKU.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10 md:mb-14">
            <div className="flex md:hidden items-center justify-between">
              <button
                onClick={() => setFiltersOpen((v) => !v)}
                className="btn-ghost !py-2.5 !px-4 text-xs"
                aria-expanded={filtersOpen}
                aria-controls="product-filters"
              >
                <Filter size={14} />
                {filtersOpen ? "Close filters" : "Filter by category"}
                {!filtersOpen && (
                  <span className="ml-1 text-turmeric">{active !== "all" && "•"}</span>
                )}
              </button>
              {filtersOpen && (
                <button
                  aria-label="Clear filters"
                  onClick={() => setActive("all")}
                  className="p-2 text-ink-muted hover:text-ink"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div
              id="product-filters"
              className={cn(
                "flex flex-wrap gap-2 md:gap-3",
                filtersOpen ? "block" : "hidden md:flex"
              )}
            >
              {productCategories.map((cat) => {
                const count =
                  cat.id === "all"
                    ? products.length
                    : products.filter((p) => p.category === cat.id).length;
                const isActive = active === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActive(cat.id)}
                    aria-pressed={isActive}
                    className={cn(
                      "inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-condensed uppercase tracking-[0.18em] transition-all duration-400 border",
                      isActive
                        ? "bg-ink text-canvas border-ink"
                        : "bg-canvas text-ink-soft border-ink/10 hover:border-ink/30 hover:text-ink"
                    )}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={cn(
                        "text-[0.68rem] opacity-70",
                        isActive && "text-turmeric"
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <Reveal y={10} delay={0.05} className="hidden md:block">
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                <span className="font-display text-2xl text-ink">{filtered.length}</span>
                <span>
                  product{filtered.length !== 1 && "s"}
                  {active !== "all" && ` in ${active}`}
                </span>
              </div>
            </Reveal>
          </div>

          {filtered.length === 0 ? (
            <div className="py-24 text-center border border-dashed border-ink/15">
              <p className="text-ink-muted">
                No products in this category yet. Try another filter.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filtered.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          )}

          <div className="mt-20 md:mt-28">
            <Reveal y={20}>
              <div className="relative overflow-hidden border border-ink/10 bg-canvas/60 p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 justify-between">
                <div className="max-w-xl">
                  <div className="eyebrow mb-3">OEM Blending</div>
                  <h3 className="font-display text-2xl md:text-3xl leading-tight tracking-tight text-ink mb-3">
                    Custom blends or private-label?
                  </h3>
                  <p className="text-ink-soft leading-relaxed">
                    Send your recipe and target price per kg. We&apos;ll return a blended
                    sample, COA, and quote inside 5 working days.
                  </p>
                </div>
                <Link href="/contact" className="btn-primary shrink-0 w-full md:w-auto">
                  Discuss Custom Blend
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
