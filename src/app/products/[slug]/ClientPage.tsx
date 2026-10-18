"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Suspense, useState } from "react";
import {
  ArrowUpRight,
  FileDown,
  BadgeCheck,
  Package,
  Factory,
  Truck,
  Calendar,
  Shield,
  Leaf,
  ChevronLeft,
} from "lucide-react";
import { Reveal, SplitText, Magnetic } from "@/components/motion/Reveal";
import { products, type Product } from "@/lib/data/products";
import { getWhatsAppLink, cn } from "@/lib/utils";
import { companyStats, certifications } from "@/lib/data/site";

const SpiceTurntable = dynamic(
  () =>
    import("@/components/product/SpiceTurntable").then((m) => m.SpiceTurntable),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-square w-full bg-canvas border border-ink/10 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-turmeric border-t-transparent animate-spin" />
          <div className="eyebrow">Loading 3D view</div>
        </div>
      </div>
    ),
  }
);

const spiceAccents: Record<string, { color: string; accent: string }> = {
  "black-pepper": { color: "#1C1815", accent: "#3A332E" },
  "cardamom-green": { color: "#5C6E4F", accent: "#769167" },
  turmeric: { color: "#D98E30", accent: "#B8701F" },
  "red-chilli": { color: "#A3341E", accent: "#802717" },
  "cumin-seeds": { color: "#6B4226", accent: "#9D6338" },
  "coriander-seeds": { color: "#B9CBAE", accent: "#96B085" },
  "fennel-seeds": { color: "#769167", accent: "#5C6E4F" },
  cinnamon: { color: "#8D5318", accent: "#B8701F" },
  cloves: { color: "#3F240D", accent: "#633A13" },
  "nutmeg-mace": { color: "#633A13", accent: "#8D5318" },
  "bay-leaves": { color: "#48563D", accent: "#5C6E4F" },
  "garam-masala": { color: "#A3341E", accent: "#D98E30" },
};

export default function ClientPage({ product }: { product: Product }) {
  return <ProductView product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const [tab, setTab] = useState<"photo" | "3d">("photo");
  const accent = spiceAccents[product.slug] ?? spiceAccents.turmeric;
  const productCerts = certifications.filter((c) =>
    product.certifications?.some((pc) => c.name.toLowerCase().includes(pc.toLowerCase()))
  );

  return (
    <>
      <section className="pt-32 md:pt-36 pb-10 md:pb-14">
        <div className="container-wide">
          <Reveal y={16}>
            <div className="flex items-center justify-between mb-8">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors"
              >
                <ChevronLeft
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-x-0.5"
                />
                Back to catalogue
              </Link>
              <div className="hidden md:flex items-center gap-2">
                <Link href="/products" className="text-sm text-ink-muted hover:text-ink">
                  Products
                </Link>
                <span className="text-ink-muted/40">/</span>
                <span className="text-sm text-ink truncate max-w-[12rem]">
                  {product.name}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal y={24} delay={0.05} className="lg:col-span-7">
              <div className="sticky top-28">
                <div className="flex items-center gap-2 mb-4">
                  <button
                    onClick={() => setTab("photo")}
                    aria-pressed={tab === "photo"}
                    className={cn(
                      "btn !py-2 !px-4 text-[0.7rem] border transition-all duration-300",
                      tab === "photo"
                        ? "bg-ink text-canvas border-ink"
                        : "bg-canvas text-ink-soft border-ink/10 hover:border-ink/25"
                    )}
                  >
                    Photo
                  </button>
                  <button
                    onClick={() => setTab("3d")}
                    aria-pressed={tab === "3d"}
                    className={cn(
                      "btn !py-2 !px-4 text-[0.7rem] border transition-all duration-300",
                      tab === "3d"
                        ? "bg-ink text-canvas border-ink"
                        : "bg-canvas text-ink-soft border-ink/10 hover:border-ink/25"
                    )}
                  >
                    3D Turntable
                  </button>
                  <div className="ml-2 px-3 py-1.5 text-[0.7rem] font-condensed uppercase tracking-widest text-turmeric bg-turmeric/10 rounded-sm">
                    {product.flagship ? "Flagship Line" : product.category}
                  </div>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink/5 border border-ink/10">
                  {tab === "photo" && (
                    <Image
                      src={product.heroImage}
                      alt={`${product.name} — bulk export spice`}
                      fill
                      priority
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover"
                    />
                  )}
                  {tab === "3d" && (
                    <div className="w-full h-full">
                      <Suspense fallback={<div className="w-full h-full shimmer" />}>
                        <SpiceTurntable
                          color={accent.color}
                          accent={accent.accent}
                          label={product.name}
                        />
                      </Suspense>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3 mt-3">
                  <div className="relative aspect-square overflow-hidden bg-ink/5 border border-ink/10">
                    <Image
                      src={product.macroImage}
                      alt={`Macro close-up — ${product.name}`}
                      fill
                      sizes="30vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-square overflow-hidden bg-ink/5 border border-ink/10">
                    <Image
                      src={product.heroImage}
                      alt={`${product.name} context shot`}
                      fill
                      sizes="30vw"
                      className="object-cover scale-x-[-1]"
                    />
                  </div>
                  <div
                    className="relative aspect-square overflow-hidden border border-ink/10 flex items-center justify-center"
                    style={{ backgroundColor: `${accent.color}15` }}
                  >
                    <div className="flex flex-col items-center gap-2 text-center px-4">
                      <div
                        className="w-16 h-16 rounded-full"
                        style={{ backgroundColor: accent.color }}
                      />
                      <div className="font-condensed uppercase text-[0.62rem] tracking-widest text-ink-muted">
                        Product Signature Colour
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-5 lg:pl-6">
              <Reveal y={20}>
                <div className="eyebrow mb-3">SKU — {product.slug.toUpperCase()}</div>
              </Reveal>
              <Reveal y={20} delay={0.05}>
                <h1 className="text-fluid-h1 leading-[1.02] tracking-[-0.02em] mb-6">
                  <SplitText text={product.name} triggerOnScroll wordDelay={0.04} />
                </h1>
              </Reveal>
              <Reveal y={18} delay={0.1}>
                <p className="text-fluid-lead text-ink-soft leading-relaxed mb-10 max-w-lg">
                  {product.description}
                </p>
              </Reveal>

              <Reveal y={18} delay={0.13}>
                <div className="grid grid-cols-2 gap-4 md:gap-5 mb-10 p-6 md:p-7 border border-ink/10 bg-canvas/60">
                  <Spec icon={<Factory size={16} />} label="Origin" value={product.origin} />
                  <Spec icon={<FileDown size={16} />} label="HS Code" value={product.hsCode} />
                  <Spec icon={<Package size={16} />} label="MOQ" value={product.moq} />
                  <Spec icon={<Truck size={16} />} label="Lead Time" value={product.leadTime} />
                  <Spec icon={<Calendar size={16} />} label="Shelf Life" value={product.shelfLife} />
                  <Spec icon={<Leaf size={16} />} label="Category" value={product.category} />
                </div>
              </Reveal>

              {product.grades && product.grades.length > 0 && (
                <Reveal y={18} delay={0.15}>
                  <DetailBlock title="Available Grades" icon={<Shield size={16} />}>
                    <ul className="space-y-2.5">
                      {product.grades.map((g) => (
                        <li
                          key={g}
                          className="flex items-center gap-3 text-sm text-ink-soft"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-turmeric shrink-0" />
                          {g}
                        </li>
                      ))}
                    </ul>
                  </DetailBlock>
                </Reveal>
              )}

              <Reveal y={18} delay={0.17}>
                <DetailBlock title="Packaging Options" icon={<Package size={16} />}>
                  <div className="flex flex-wrap gap-2">
                    {product.packaging.map((p) => (
                      <span
                        key={p}
                        className="inline-flex px-3 py-1.5 text-xs border border-ink/15 bg-canvas text-ink-soft"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </DetailBlock>
              </Reveal>

              {productCerts.length > 0 && (
                <Reveal y={18} delay={0.19}>
                  <DetailBlock title="Certifications for this Line" icon={<BadgeCheck size={16} />}>
                    <div className="flex flex-wrap gap-2">
                      {productCerts.map((c) => (
                        <span
                          key={c.id}
                          className="inline-flex items-center gap-2 px-3 py-1.5 text-xs border border-ink/15 bg-canvas text-ink-soft"
                        >
                          <span
                            className={`w-6 h-6 rounded text-[0.6rem] flex items-center justify-center ${c.accentColor}`}
                          >
                            {c.logoLetter[0]}
                          </span>
                          {c.name.replace(/\s*\(.*\)/, "")}
                        </span>
                      ))}
                    </div>
                  </DetailBlock>
                </Reveal>
              )}

              <Reveal y={18} delay={0.2}>
                <div className="flex flex-col sm:flex-row gap-3 mt-10">
                  <Magnetic strength={0.1} className="w-full sm:w-auto">
                    <Link
                      href={`/contact?product=${encodeURIComponent(product.slug)}&qty=${encodeURIComponent(product.moq)}`}
                      className="btn-primary w-full sm:w-auto"
                    >
                      RFQ for {product.name.split(" ")[0]}
                      <ArrowUpRight size={16} />
                    </Link>
                  </Magnetic>
                  <a
                    href={getWhatsAppLink(
                      companyStats.whatsapp,
                      `Hi Majestic Essence — I'd like pricing for ${product.name} (${product.moq}) to [port/country].`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost w-full sm:w-auto"
                  >
                    WhatsApp Sales
                  </a>
                </div>
                <div className="flex items-center gap-3 mt-4 text-xs text-ink-muted">
                  <BadgeCheck size={14} className="text-turmeric" />
                  Response under 12 hours · Spec sheet + sample on request
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-32 border-t border-ink/10">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-10 pt-20 md:pt-24">
            <Reveal y={20} className="lg:col-span-5">
              <div className="eyebrow mb-3">Flavor & Use</div>
              <h2 className="text-fluid-h3 leading-tight tracking-tight max-w-md">
                Profile and common applications.
              </h2>
              <p className="text-ink-soft leading-relaxed max-w-sm mt-4">
                Send us your application (sauce blend, meat rub, seasoning line,
                nutraceutical extract) and we&apos;ll recommend the correct grade and cut
                size for your process.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-condensed uppercase tracking-widest text-turmeric mt-6 hover:text-paprika transition-colors"
              >
                Discuss application
                <ArrowUpRight size={14} />
              </Link>
            </Reveal>

            <Reveal y={20} delay={0.08} className="lg:col-span-7 grid md:grid-cols-2 gap-5">
              <div className="p-7 border border-ink/10 bg-canvas">
                <div className="eyebrow mb-4">Flavor Profile</div>
                <div className="flex flex-wrap gap-2">
                  {product.flavorProfile.map((f) => (
                    <span
                      key={f}
                      className="inline-flex px-3 py-1.5 text-sm font-display text-ink border bg-canvas"
                      style={{ borderColor: `${accent.color}40` }}
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-7 border border-ink/10 bg-canvas">
                <div className="eyebrow mb-4">Typical Use Cases</div>
                <ul className="space-y-2.5">
                  {product.useCases.map((u) => (
                    <li key={u} className="flex items-center gap-3 text-sm text-ink-soft">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: accent.color }}
                      />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-20 pt-16 border-t border-ink/10">
            <Reveal y={20}>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
                <div>
                  <div className="eyebrow mb-3">More from the catalogue</div>
                  <h3 className="text-fluid-h3 leading-tight tracking-tight max-w-xl">
                    Explore related lines.
                  </h3>
                </div>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-sm font-condensed uppercase tracking-widest text-ink-soft hover:text-ink"
                >
                  View all products
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {products
                .filter((p) => p.slug !== product.slug)
                .slice(0, 4)
                .map((p, i) => (
                  <Reveal key={p.slug} y={18} delay={i * 0.05}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="group block relative aspect-[4/5] overflow-hidden bg-ink/5 card-hover"
                    >
                      <Image
                        src={p.heroImage}
                        alt={p.name}
                        fill
                        sizes="(min-width: 1024px) 22vw, 50vw"
                        className="object-cover transition-transform duration-[1100ms] ease-out-expo group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
                      <div className="absolute bottom-0 inset-x-0 p-5 text-canvas">
                        <div className="eyebrow !text-turmeric/90 mb-1">
                          {p.category} · MOQ {p.moq}
                        </div>
                        <h4 className="font-display text-xl leading-tight">{p.name}</h4>
                      </div>
                    </Link>
                  </Reveal>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Spec({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 text-ink-muted mb-1.5">
        <span className="text-turmeric">{icon}</span>
        <span className="spec-label">{label}</span>
      </div>
      <div className="spec-value">{value}</div>
    </div>
  );
}

function DetailBlock({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-turmeric">{icon}</span>
        <h3 className="font-display text-lg md:text-xl text-ink tracking-tight">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}
