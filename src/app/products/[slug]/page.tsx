import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClientPage from "./ClientPage";
import { products, getProductBySlug } from "@/lib/data/products";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  const canonical = `/products/${product.slug}`;
  const title = `${product.name} Exporter India — ${product.moq} MOQ · ${product.origin} | Majestic Essence`;
  const description = `Bulk ${product.name} exporter. ${product.category} spice from ${product.origin}. HS Code ${product.hsCode}. MOQ ${product.moq}, ${product.shelfLife} shelf life, ${product.leadTime} lead. FSSAI, Spices Board & ISO certified. RFQ for FOB/CIF price.`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      images: [{ url: product.heroImage, width: 1600, height: 1200, alt: product.name }],
    },
    twitter: { title, description, images: [product.heroImage] },
  };
}

export default function ProductPage({ params }: Params) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  return <ClientPage product={product} />;
}
