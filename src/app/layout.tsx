import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/providers/SmoothScroll";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/PageProgress";
import { companyStats } from "@/lib/data/site";
import ClientOnly from "@/components/ClientOnly";
import AppShell from "@/components/AppShell";

const siteUrl = "https://majesticessence.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Majestic Essence — Bulk Spice Exporter India | FSSAI & Spices Board Certified",
    template: "%s | Majestic Essence Spices Export",
  },
  description:
    "Majestic Essence exports bulk whole spices, ground spices, seeds, herbs, and blends from India to 28+ countries. FSSAI, Spices Board, ISO 22000, and NPOP organic certified. MOQ from 500 KG. Request a quote.",
  keywords: [
    "spice exporter India",
    "bulk spice supplier",
    "black pepper exporter",
    "cardamom exporter",
    "turmeric exporter",
    "red chilli exporter",
    "FSSAI certified spice company",
    "spice export wholesale price",
    "Indian spice supplier for EU USA GCC",
  ],
  authors: [{ name: companyStats.legalName }],
  creator: companyStats.legalName,
  publisher: companyStats.legalName,
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Majestic Essence",
    title: "Majestic Essence — Bulk Spice Exporter India",
    description:
      "Kerala-based spice export house. 14 years in export, 28 countries served, 12,500+ MT shipped. FSSAI, ISO 22000, Spices Board, and organic certified.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Majestic Essence — Bulk Spice Exporter India",
    description:
      "Bulk whole spices, ground spices, seeds, herbs & blends exporter. MOQ from 500 KG.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F2EA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyStats.legalName,
    alternateName: "Majestic Essence Spices",
    url: siteUrl,
    logo: `${siteUrl}/logo.svg`,
    description:
      "A bulk spice export company from Kochi, India exporting whole spices, ground spices, seeds, herbs, and blends to 28+ countries.",
    address: {
      "@type": "PostalAddress",
      streetAddress: companyStats.address.split(",")[0],
      addressLocality: "Kochi",
      addressRegion: "Kerala",
      postalCode: "682037",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: companyStats.phone,
      email: companyStats.email,
      contactType: "Sales & Export Inquiry",
      availableLanguage: ["English", "Hindi", "Malayalam"],
      areaServed: [
        "AE", "SA", "OM", "BH", "KW", "QA",
        "DE", "NL", "PL", "ES", "GB", "FR", "IT",
        "US", "CA", "MX",
        "SG", "MY", "ID", "TH", "VN", "PH",
      ],
    },
    sameAs: [
      "https://www.linkedin.com/",
      "https://www.instagram.com/",
    ],
  };

  return (
    <html lang="en">
      <body className="relative min-h-screen selection:bg-turmeric/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <AppShell>
            <ScrollProgress />
            <Navigation />
            <main id="main" className="relative">
              {children}
            </main>
            <Footer />
          </AppShell>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
