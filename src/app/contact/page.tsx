"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Send,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  FileText,
  BadgeCheck,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { Reveal, SplitText, Magnetic } from "@/components/motion/Reveal";
import { getProductBySlug, products } from "@/lib/data/products";
import { companyStats, certifications } from "@/lib/data/site";
import { cn, getWhatsAppLink } from "@/lib/utils";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  product: string;
  quantity: string;
  packaging: string;
  grade: string;
  destinationPort: string;
  incoterm: string;
  certificationsReq: string[];
  message: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  product: "",
  quantity: "",
  packaging: "",
  grade: "",
  destinationPort: "",
  incoterm: "",
  certificationsReq: [],
  message: "",
};

export default function ContactPage() {
  const router = useRouter();
  const pathname = usePathname();
  const query = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();

  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    const product = query.get("product");
    const qty = query.get("qty");
    const cert = query.get("cert");
    setForm((s) => ({
      ...s,
      product: product || s.product,
      quantity: qty || s.quantity,
      certificationsReq: cert ? [cert] : s.certificationsReq,
    }));
  }, [pathname]);

  const selectedProduct = form.product ? getProductBySlug(form.product) : null;

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as any;
    const checked = (e.target as HTMLInputElement).checked;
    if (type === "checkbox") {
      setForm((s) => {
        const arr = new Set(s.certificationsReq);
        if (checked) arr.add(value);
        else arr.delete(value);
        return { ...s, certificationsReq: Array.from(arr) };
      });
    } else {
      setForm((s) => ({ ...s, [name]: value }));
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 6000);
      setForm(initialState);
    }, 1600);
  };

  const waLink = getWhatsAppLink(
    companyStats.whatsapp,
    `*New RFQ for Majestic Essence%0A%0AName: ${form.name || "[Your name]"}%0ACompany: ${form.company || "[Company]"}%0ACountry: ${form.country || "[Country]"}%0AProduct: ${form.product || "[SKU]"}%0AQuantity: ${form.quantity || "[Qty]"}%0ADestination: ${form.destinationPort || "[Port / Country]"}%0AMessage: ${form.message || "[Additional info]"}`
  );

  return (
    <>
      <section className="pt-40 pb-12 md:pt-48 md:pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: "radial-gradient(ellipse at 0% 0%, rgba(217,142,48,0.7) 0%, transparent 55%)",
          }}
        />
        <div className="container-wide relative">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <Reveal y={20}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-10 bg-turmeric" />
                  <span className="eyebrow">
                    RFQ Form · 12-hour Response SLA
                  </span>
                </div>
              </Reveal>
              <h1 className="text-fluid-hero leading-[0.98] tracking-[-0.025em] max-w-5xl">
                <span className="block">
                  <SplitText
                    text="Tell us what you need — we'll come"
                    triggerOnScroll
                    wordDelay={0.03}
                  />
                </span>
                <span className="block italic font-light mt-2 text-ink-soft">
                  <SplitText
                    text="back with a landed quote today."
                    triggerOnScroll
                    wordDelay={0.03}
                    startDelay={0.22}
                  />
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3">
              <Reveal y={20} delay={0.1}>
                <p className="text-ink-soft leading-relaxed max-w-sm">
                  No login, no account required. We route every inquiry to a dedicated
                  export manager within 2 hours.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
            <Reveal y={20} delay={0.05} className="lg:col-span-7 order-2 lg:order-1">
              <form
                onSubmit={onSubmit}
                className="p-6 md:p-8 lg:p-10 border border-ink/10 bg-canvas/60"
                noValidate
              >
                <div className="flex items-center gap-2 text-xs font-condensed uppercase tracking-widest text-turmeric mb-8">
                  <FileText size={14} />
                  Request for Quotation
                </div>

                <div className="grid md:grid-cols-2 gap-5 mb-6">
                  <Field
                    label="Your Name"
                    required
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="e.g. Lena Mueller"
                  />
                  <Field
                    label="Company / Legal Entity"
                    required
                    name="company"
                    value={form.company}
                    onChange={onChange}
                    placeholder="e.g. Nord Gewürze GmbH"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5 mb-6">
                  <Field
                    label="Business Email"
                    type="email"
                    required
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@company.com"
                  />
                  <Field
                    label="Phone / WhatsApp"
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    placeholder="+49 40 0000 0000"
                  />
                </div>

                <Field
                  label="Destination Country"
                  required
                  name="country"
                  value={form.country}
                  onChange={onChange}
                  placeholder="Germany"
                  className="mb-6"
                />

                <div className="grid md:grid-cols-2 gap-5 mb-8 pt-6 border-t border-ink/10">
                  <div>
                    <Label>Product of Interest *</Label>
                    <select
                      required
                      name="product"
                      value={form.product}
                      onChange={onChange}
                      className="w-full mt-2 bg-canvas border border-ink/15 px-4 py-3 text-base text-ink focus:border-turmeric outline-none transition-colors appearance-none"
                    >
                      <option value="">Select a spice SKU…</option>
                      {products.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name} · MOQ {p.moq}
                        </option>
                      ))}
                    </select>
                    {selectedProduct && (
                      <div className="mt-2 p-3 border border-turmeric/25 bg-turmeric/5 text-xs text-ink-soft leading-relaxed">
                        <BadgeCheck size={12} className="inline-block mr-1.5 -mt-0.5 text-turmeric" />
                        {selectedProduct.origin} · HS {selectedProduct.hsCode} · {selectedProduct.leadTime}
                      </div>
                    )}
                  </div>
                  <Field
                    label="Quantity Required"
                    required
                    name="quantity"
                    value={form.quantity}
                    onChange={onChange}
                    placeholder="e.g. 5 MT (5,000 kg)"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-5 mb-8 pt-6 border-t border-ink/10">
                  <Field
                    label="Preferred Grade"
                    name="grade"
                    value={form.grade}
                    onChange={onChange}
                    placeholder="e.g. Bold 550g/L"
                  />
                  <Field
                    label="Packaging Preference"
                    name="packaging"
                    value={form.packaging}
                    onChange={onChange}
                    placeholder="e.g. 25kg Jute"
                  />
                  <div>
                    <Label>Incoterm</Label>
                    <select
                      name="incoterm"
                      value={form.incoterm}
                      onChange={onChange}
                      className="w-full mt-2 bg-canvas border border-ink/15 px-4 py-3 text-base text-ink outline-none focus:border-turmeric transition-colors appearance-none"
                    >
                      <option value="">Select…</option>
                      <option value="FOB">FOB (Indian Port)</option>
                      <option value="CIF">CIF (Destination)</option>
                      <option value="CFR">CFR (Destination)</option>
                      <option value="EXW">EXW (Facility)</option>
                    </select>
                  </div>
                </div>

                <div className="mb-8 pt-6 border-t border-ink/10">
                  <Label>Destination Seaport / Airport</Label>
                  <div className="mt-2">
                    <input
                      type="text"
                      name="destinationPort"
                      value={form.destinationPort}
                      onChange={onChange}
                      placeholder="e.g. Hamburg / Jebel Ali / Los Angeles"
                      className="w-full bg-canvas border border-ink/15 px-4 py-3 text-base text-ink outline-none focus:border-turmeric transition-colors"
                    />
                  </div>
                </div>

                <div className="mb-8 pt-6 border-t border-ink/10">
                  <Label>Certifications Required (tick as applicable)</Label>
                  <div className="mt-3 grid sm:grid-cols-2 gap-2.5">
                    {certifications.map((c) => {
                      const checked = form.certificationsReq.includes(c.id);
                      return (
                        <label
                          key={c.id}
                          className={cn(
                            "flex items-center gap-3 p-3 border cursor-pointer transition-all duration-200",
                            checked
                              ? "border-turmeric/50 bg-turmeric/10 text-ink"
                              : "border-ink/10 bg-canvas text-ink-soft hover:border-ink/20"
                          )}
                        >
                          <input
                            type="checkbox"
                            className="accent-turmeric w-4 h-4 shrink-0"
                            name="certificationsReq"
                            value={c.id}
                            checked={checked}
                            onChange={onChange}
                          />
                          <span className="text-sm leading-tight">
                            <span className="font-display text-ink-soft">
                              {c.name.replace(/Certified|Licensed/g, "").trim()}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="mb-8 pt-6 border-t border-ink/10">
                  <Label>Message or Additional Requirements</Label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={onChange}
                    rows={5}
                    placeholder="E.g. target landed price, lab test parameters, sample request, OEM packaging, shipment date…"
                    className="mt-2 w-full bg-canvas border border-ink/15 px-4 py-3 text-base text-ink outline-none focus:border-turmeric transition-colors resize-y min-h-[120px]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-ink/10">
                  <Magnetic strength={0.09}>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="btn-primary w-full sm:w-auto disabled:opacity-80"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Sending RFQ…
                        </>
                      ) : status === "success" ? (
                        <>
                          <CheckCircle2 size={16} />
                          RFQ Received — Thank You
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Submit RFQ
                        </>
                      )}
                    </button>
                  </Magnetic>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost w-full sm:w-auto"
                  >
                    <MessageCircle size={16} />
                    Same RFQ via WhatsApp
                  </a>
                </div>

                {status === "success" && (
                  <div className="mt-6 p-4 bg-cardamom/10 border border-cardamom/25 flex items-start gap-3 text-sm text-ink-soft">
                    <CheckCircle2 size={18} className="text-cardamom shrink-0 mt-0.5" />
                    <div>
                      Your RFQ has been routed to the export desk. A manager will reply to
                      <span className="text-ink font-semibold"> {form.email || "your email"} </span>
                      within 12 working hours. Meanwhile, feel free to reach us via WhatsApp
                      for an even faster response.
                    </div>
                  </div>
                )}
              </form>
            </Reveal>

            <Reveal y={20} className="lg:col-span-5 order-1 lg:order-2">
              <div className="lg:sticky lg:top-32 space-y-6">
                <div className="grid grid-cols-3 gap-3">
                  <ContactStat v="12h" l="Reply SLA" />
                  <ContactStat v="5d" l="Sample Dispatch" />
                  <ContactStat v="17d" l="Avg. Lead Time" />
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/10">
                  <Image
                    src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=interior%20of%20a%20professional%20indian%20spice%20export%20office%20in%20kochi%20with%20team%20members%20reviewing%20export%20documents%20on%20desk%20large%20window%20natural%20light%20editorial%20documentary%20photography&image_size=landscape_4_3"
                    alt="Majestic Essence export desk — Kochi, India"
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 md:p-7 border border-ink/10 bg-canvas space-y-5">
                  <div className="eyebrow mb-1">Head Office & Processing Facility</div>
                  <div className="flex items-start gap-3">
                    <MapPin size={17} className="text-turmeric mt-0.5 shrink-0" />
                    <div>
                      <div className="text-base text-ink leading-snug">
                        {companyStats.address}
                      </div>
                      <div className="text-xs text-ink-muted mt-1">
                        Mon–Sat · 08:30 – 18:30 IST
                      </div>
                    </div>
                  </div>
                  <div className="h-px bg-ink/10" />
                  <div className="grid grid-cols-2 gap-5">
                    <a
                      href={`mailto:${companyStats.email}`}
                      className="group"
                    >
                      <div className="flex items-center gap-3 mb-1">
                        <Mail size={16} className="text-turmeric shrink-0" />
                        <span className="spec-label">Email Export Desk</span>
                      </div>
                      <div className="text-sm text-ink group-hover:text-turmeric transition-colors break-all">
                        {companyStats.email}
                      </div>
                    </a>
                    <a href={`tel:${companyStats.phone}`} className="group">
                      <div className="flex items-center gap-3 mb-1">
                        <Phone size={16} className="text-turmeric shrink-0" />
                        <span className="spec-label">Direct Line</span>
                      </div>
                      <div className="text-sm text-ink group-hover:text-turmeric transition-colors">
                        {companyStats.phone}
                      </div>
                    </a>
                  </div>
                  <div className="h-px bg-ink/10" />
                  <a
                    href={getWhatsAppLink(companyStats.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between p-4 border border-ink/10 bg-canvas/60 hover:border-turmeric/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <MessageCircle size={18} className="text-cardamom shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-ink">
                          WhatsApp Business
                        </div>
                        <div className="text-xs text-ink-muted">
                          Replies during business hours
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-ink-muted group-hover:text-turmeric transition-colors"
                    />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  required,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; className?: string }) {
  return (
    <div className={className}>
      <Label>
        {label}
        {required && <span className="text-turmeric ml-1">*</span>}
      </Label>
      <input
        required={required}
        {...rest}
        className="w-full mt-2 bg-canvas border border-ink/15 px-4 py-3 text-base text-ink outline-none focus:border-turmeric transition-colors placeholder:text-ink-muted/60"
      />
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block spec-label">{children}</label>
  );
}

function ContactStat({ v, l }: { v: string; l: string }) {
  return (
    <div className="p-4 md:p-5 border border-ink/10 bg-canvas">
      <div className="font-display text-2xl md:text-3xl tracking-tight text-ink leading-none mb-1.5">
        {v}
      </div>
      <div className="font-condensed uppercase text-[0.62rem] tracking-widest text-ink-muted leading-tight">
        {l}
      </div>
    </div>
  );
}
