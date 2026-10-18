"use client";

import Link from "next/link";
import { companyStats, certifications } from "@/lib/data/site";
import {
  getWhatsAppLink,
} from "@/lib/utils";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function Footer() {
  return (
    <footer className="relative bg-ink text-canvas pt-28 pb-10 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(circle_at_30%_0%,_#D98E30_0%,_transparent_50%)]" />
      <div className="container-wide relative">
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 pb-20 border-b border-canvas/10">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 border border-canvas/20 rounded-full flex items-center justify-center">
                  <span className="font-display text-xl tracking-tight">M</span>
                </div>
                <div>
                  <div className="font-display text-2xl leading-none">Majestic Essence</div>
                  <div className="font-condensed text-[0.6rem] tracking-[0.28em] uppercase text-canvas/50">
                    Spices · Est. 2011
                  </div>
                </div>
              </div>
              <p className="text-canvas/60 max-w-md leading-relaxed mb-8">
                {companyStats.legalName}. A spices export house partnering with
                importers, distributors, and food manufacturers across {companyStats.countriesServed} countries.
                Kochi, India.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-condensed uppercase tracking-widest text-turmeric hover:text-canvas transition-colors">
                Start Your RFQ
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-condensed text-[0.7rem] uppercase tracking-[0.24em] text-canvas/40 mb-6">
                Explore
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  ["Products", "/products"],
                  ["Sourcing", "/sourcing"],
                  ["Certifications", "/certifications"],
                  ["Export Markets", "/export"],
                  ["About", "/about"],
                ].map(([l, h]) => (
                  <li key={h}>
                    <Link href={h} className="text-canvas/70 hover:text-canvas transition-colors">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-condensed text-[0.7rem] uppercase tracking-[0.24em] text-canvas/40 mb-6">
                Compliance
              </h4>
              <ul className="space-y-3 text-sm">
                {certifications.slice(0, 5).map((c) => (
                  <li key={c.id}>
                    <a href="/certifications" className="text-canvas/70 hover:text-canvas transition-colors">
                      {c.name.replace("Certified", "").replace("Licensed", "").trim()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-condensed text-[0.7rem] uppercase tracking-[0.24em] text-canvas/40 mb-6">
                Contact
              </h4>
              <ul className="space-y-4 text-sm text-canvas/70">
                <li className="flex items-start gap-3">
                  <Mail size={16} className="mt-0.5 text-turmeric shrink-0" />
                  <a href={`mailto:${companyStats.email}`} className="hover:text-canvas break-all">
                    {companyStats.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={16} className="mt-0.5 text-turmeric shrink-0" />
                  <a href={`tel:${companyStats.phone}`} className="hover:text-canvas">
                    {companyStats.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle size={16} className="mt-0.5 text-turmeric shrink-0" />
                  <a
                    href={getWhatsAppLink(companyStats.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-canvas"
                  >
                    WhatsApp Business
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="mt-0.5 text-turmeric shrink-0" />
                  <span>{companyStats.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col md:flex-row gap-5 md:items-center md:justify-between pt-10 text-xs text-canvas/40">
          <div>
            © {new Date().getFullYear()} {companyStats.legalName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-canvas/70">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-canvas/70">
              Terms of Service
            </Link>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="LinkedIn" className="hover:text-canvas/70">
                <Linkedin size={16} />
              </a>
              <a href="#" aria-label="Instagram" className="hover:text-canvas/70">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
