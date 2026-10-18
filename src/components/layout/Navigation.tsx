"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn, getWhatsAppLink } from "@/lib/utils";
import { companyStats } from "@/lib/data/site";
import { Menu, X, ArrowUpRight, MessageCircle } from "lucide-react";

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Sourcing", href: "/sourcing" },
  { label: "Certifications", href: "/certifications" },
  { label: "Export", href: "/export" },
  { label: "About", href: "/about" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out-expo",
        scrolled
          ? "backdrop-blur-md bg-canvas/85 border-b border-ink/5 py-3"
          : "bg-transparent py-6 md:py-8"
      )}
    >
      <div className="container-wide flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <LogoMark />
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl md:text-2xl tracking-tight text-ink">
              Majestic
            </span>
            <span className="font-condensed text-[0.62rem] tracking-[0.28em] uppercase text-ink-muted">
              Essence · Est. 2011
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "link-underline text-sm font-medium text-ink-soft hover:text-ink",
                pathname.startsWith(link.href) && "text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={getWhatsAppLink(
              companyStats.whatsapp,
              "Hello Majestic Essence — I'm interested in your bulk spice export catalogue."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !py-2.5 !px-4 text-xs"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
          <Link href="/contact" className="btn-primary !py-2.5 !px-5 text-xs">
            Request a Quote
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <button
          className="lg:hidden p-2 -mr-2 text-ink"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}
    </header>
  );
}

function MobileNav({ onClose }: { onClose: () => void }) {
  return (
    <div className="lg:hidden absolute top-full inset-x-0 border-b border-ink/10 bg-canvas/98 backdrop-blur-md">
      <div className="container-wide py-6 flex flex-col gap-1">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="py-3 text-lg font-display border-b border-ink/5 flex justify-between items-center"
          >
            {link.label}
            <ArrowUpRight size={18} className="text-ink-muted" />
          </Link>
        ))}
        <div className="flex flex-col gap-3 pt-5">
          <Link href="/contact" className="btn-primary" onClick={onClose}>
            Request a Quote
            <ArrowUpRight size={16} />
          </Link>
          <a
            href={getWhatsAppLink(companyStats.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            onClick={onClose}
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function LogoMark() {
  return (
    <div className="relative w-10 h-10 flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-10 h-10">
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" className="text-ink" strokeWidth="1" />
        <path
          d="M12 26 C14 22 16 14 20 14 C24 14 26 22 28 26"
          fill="none"
          stroke="currentColor"
          className="text-turmeric"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="20" cy="15" r="2.2" fill="currentColor" className="text-paprika" />
        <circle cx="15" cy="25" r="1.3" fill="currentColor" className="text-cardamom" />
        <circle cx="25" cy="25" r="1.3" fill="currentColor" className="text-cinnamon" />
      </svg>
    </div>
  );
}
