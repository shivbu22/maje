import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { CardamomExplode } from "@/components/home/CardamomExplode";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { SourcingTeaser } from "@/components/home/SourcingTeaser";
import { CertificationsStrip, CtaBanner, Testimonials } from "@/components/home/CtaSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CardamomExplode />
      <ProductShowcase />
      <SourcingTeaser />
      <CertificationsStrip />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
