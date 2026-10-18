"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users, Building2, Award, HeartHandshake, Globe2, BadgeCheck } from "lucide-react";
import { Reveal, SplitText, Magnetic } from "@/components/motion/Reveal";
import { companyStats } from "@/lib/data/site";
import { getWhatsAppLink } from "@/lib/utils";

const values = [
  {
    icon: Building2,
    title: "Direct at Origin",
    desc: "No auctions, no broker markups. 420+ pre-season MoU farmers across 4 districts, extension officers on every block.",
  },
  {
    icon: Award,
    title: "Lot-Level Traceability",
    desc: "Every 50kg sack carries a QR code linking to farm block, curing date, and processing lot. Buyer audits welcomed.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Over Due Terms",
    desc: "Most of our EU and GCC buyers have been with us for 7+ seasons. Repeat rate speaks louder than the pitch.",
  },
  {
    icon: Users,
    title: "People First",
    desc: "Farmers paid within 7 days of grading. 22% of our team are women in supervisory roles. Living wage audited annually.",
  },
];

const timeline = [
  ["2011", "Founded as a family spice trading concern in Kochi, Kerala."],
  ["2014", "First container export of Malabar black pepper to Hamburg, Germany."],
  ["2017", "In-house 12,000 sq. ft. processing facility commissioned with color-sort lines."],
  ["2019", "Spices Board registered exporter; attained ISO 22000 & FSSAI central licence."],
  ["2022", "Crossed 10,000 MT cumulative shipped; entered GCC, LATAM and North African markets."],
  ["2025", "NPOP organic certification secured for 3 partner smallholder cooperatives."],
];

const team = [
  {
    name: "Anil Varghese",
    role: "Managing Director & Founder",
    bio: "Former Spices Board auction valuer. 22 years in Kerala's pepper and cardamom trade.",
    accent: "bg-cardamom text-canvas",
    letter: "A",
  },
  {
    name: "Priya Menon",
    role: "Head of Quality & Compliance",
    bio: "MSc Food Technology, CFTRI Mysore. Runs our ISO 22000 HACCP plan and buyer audit program.",
    accent: "bg-turmeric text-ink",
    letter: "P",
  },
  {
    name: "Rohit Iyer",
    role: "Head of International Sales",
    bio: "10 years in agri-commodity trade covering EU and GCC accounts. Speaks English, Hindi, Malayalam.",
    accent: "bg-paprika text-canvas",
    letter: "R",
  },
  {
    name: "Mary Kurien",
    role: "Head of Farmer Procurement",
    bio: "Field operations lead across 18 village collection centres. On the road 22+ days/month during harvest.",
    accent: "bg-cinnamon text-canvas",
    letter: "M",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-16 md:pt-48 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 100% 100%, rgba(92,110,79,0.6) 0%, transparent 55%)",
          }}
        />
        <div className="container-wide relative">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-9">
              <Reveal y={20}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-10 bg-turmeric" />
                  <span className="eyebrow">
                    Est. {companyStats.establishedYear} · {companyStats.legalName}
                  </span>
                </div>
              </Reveal>
              <h1 className="text-fluid-hero leading-[0.98] tracking-[-0.025em] max-w-5xl">
                <span className="block">
                  <SplitText text="A family exporter built on" triggerOnScroll wordDelay={0.03} />
                </span>
                <span className="block italic font-light mt-2 text-ink-soft">
                  <SplitText
                    text="fourteen harvests of trust."
                    triggerOnScroll
                    wordDelay={0.03}
                    startDelay={0.2}
                  />
                </span>
              </h1>
            </div>
            <div className="lg:col-span-3">
              <Reveal y={20} delay={0.1}>
                <p className="text-ink-soft leading-relaxed max-w-sm">
                  We&apos;re a Kochi-based spice export house working exclusively with
                  bulk buyers: importers, blenders, food manufacturers, and wholesale
                  distributors. No retail, no e-commerce, no consumer packs.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="container-wide">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <Reveal y={20} className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="eyebrow mb-3">Our Story</div>
              <h2 className="text-fluid-h3 leading-tight tracking-tight max-w-md mb-6">
                Founded on a cardamom auction floor, scaled on container manifests.
              </h2>
              <p className="text-ink-soft leading-relaxed mb-5">
                Majestic Essence began in 2011 as a family trading concern with one
                promise to the farmers we worked with: a fair price within 7 days of
                grading, every harvest, no exceptions.
              </p>
              <p className="text-ink-soft leading-relaxed">
                Fourteen harvests later, that same promise sits behind every container
                we ship — from the first 20&apos; FCL of Malabar pepper we sent to
                Hamburg in 2014, to the 28-country, 12,500+ MT operation we run today.
              </p>
            </Reveal>

            <Reveal y={20} delay={0.08} className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-ink/10 mb-10">
                <Image
                  src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=portrait%20of%20two%20indian%20business%20owners%20in%20their%20spice%20warehouse%20in%20kochi%20surrounded%20by%20jute%20bags%20of%20pepper%20and%20cardamom%20warm%20afternoon%20light%20editorial%20documentary%20photography&image_size=landscape_4_3"
                  alt="The Majestic Essence founding team at our Kochi processing facility"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  priority
                  className="object-cover"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
                {values.map((v, i) => {
                  const Icon = v.icon;
                  return (
                    <Reveal key={v.title} y={16} delay={i * 0.05}>
                      <div className="h-full p-6 md:p-7 border border-ink/10 bg-canvas card-hover">
                        <div className="w-11 h-11 rounded-md border border-ink/10 flex items-center justify-center text-turmeric mb-5">
                          <Icon size={19} />
                        </div>
                        <h3 className="font-display text-xl text-ink leading-tight mb-2 tracking-tight">
                          {v.title}
                        </h3>
                        <p className="text-sm text-ink-soft leading-relaxed">{v.desc}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36 relative bg-ink text-canvas overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 20%, rgba(217,142,48,0.25) 0%, transparent 45%), radial-gradient(circle at 90% 90%, rgba(163,52,30,0.2) 0%, transparent 50%)",
          }}
        />
        <div className="container-wide relative">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20 items-end">
            <div className="lg:col-span-7">
              <Reveal y={20}>
                <div className="eyebrow !text-turmeric mb-4">Our Journey</div>
              </Reveal>
              <h2 className="text-fluid-h2 leading-[1.05] tracking-tight max-w-3xl">
                <SplitText
                  text="Fourteen harvests, one consistent promise."
                  triggerOnScroll
                  wordDelay={0.03}
                  className="text-canvas"
                />
              </h2>
            </div>
          </div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-canvas/15 md:-translate-x-1/2" />
            <div className="space-y-10 md:space-y-14">
              {timeline.map(([y, t], i) => {
                const left = i % 2 === 0;
                return (
                  <div
                    key={y}
                    className="relative grid md:grid-cols-2 md:gap-14 items-center"
                  >
                    <div
                      className={`pl-14 md:pl-0 ${
                        left ? "md:order-1 md:text-right md:pr-14" : "md:order-2 md:col-start-2 md:pl-14"
                      }`}
                    >
                      <Reveal y={20} delay={i * 0.04}>
                        <div className="eyebrow !text-turmeric/90 mb-2">{y}</div>
                        <p className="text-lg md:text-xl font-display text-canvas leading-snug tracking-tight">
                          {t}
                        </p>
                      </Reveal>
                    </div>
                    <div className={`pl-14 md:pl-0 ${left ? "md:order-2 hidden md:block" : "md:order-1 md:col-start-1 md:row-start-1 hidden md:block"}`} />
                    <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 md:-translate-x-1/2">
                      <div className="w-4 h-4 rounded-full bg-turmeric shadow-[0_0_0_4px_rgba(217,142,48,0.15)]" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
            <div className="max-w-2xl">
              <Reveal y={20}>
                <div className="eyebrow mb-4">The Team</div>
              </Reveal>
              <Reveal y={22} delay={0.05}>
                <h2 className="text-fluid-h3 leading-tight tracking-tight">
                  Four leads, forty-two staff, one export desk.
                </h2>
              </Reveal>
            </div>
            <Reveal y={18} delay={0.08}>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-condensed uppercase tracking-widest text-turmeric hover:text-paprika transition-colors"
              >
                Write to the team
                <ArrowUpRight size={14} />
              </Link>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {team.map((m, i) => (
              <Reveal key={m.name} y={20} delay={i * 0.05}>
                <div className="group h-full border border-ink/10 bg-canvas card-hover">
                  <div className="aspect-[4/5] relative overflow-hidden border-b border-ink/10 bg-canvas/60">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className={`w-32 h-32 md:w-40 md:h-40 rounded-full flex items-center justify-center text-5xl md:text-6xl font-display tracking-tight shadow-2xl ${m.accent}`}
                      >
                        {m.letter}
                      </div>
                    </div>
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        background:
                          m.accent.includes("bg-turmeric")
                            ? "radial-gradient(circle at 30% 30%, rgba(217,142,48,0.35), transparent 60%)"
                            : m.accent.includes("bg-cardamom")
                            ? "radial-gradient(circle at 70% 30%, rgba(92,110,79,0.3), transparent 60%)"
                            : m.accent.includes("bg-paprika")
                            ? "radial-gradient(circle at 30% 70%, rgba(163,52,30,0.3), transparent 60%)"
                            : "radial-gradient(circle at 70% 70%, rgba(107,66,38,0.3), transparent 60%)",
                      }}
                    />
                  </div>
                  <div className="p-5 md:p-6">
                    <div className="eyebrow mb-2">{m.role}</div>
                    <h3 className="font-display text-xl text-ink leading-tight tracking-tight mb-2">
                      {m.name}
                    </h3>
                    <p className="text-sm text-ink-soft leading-relaxed">{m.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="container-wide">
          <Reveal y={24}>
            <div className="relative overflow-hidden border border-ink/10 bg-turmeric p-8 md:p-14">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 100% 0%, #1C1815 0%, transparent 50%)",
                }}
              />
              <div className="relative grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-8">
                  <div className="eyebrow !text-ink-soft mb-3">Say Hello</div>
                  <h3 className="font-display text-3xl md:text-5xl leading-[1.05] tracking-tight text-ink max-w-4xl">
                    The export desk reads every RFQ personally. Expect a reply within 12 working hours.
                  </h3>
                </div>
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <Magnetic strength={0.1}>
                    <Link href="/contact" className="btn-primary w-full">
                      Start an RFQ
                      <ArrowUpRight size={16} />
                    </Link>
                  </Magnetic>
                  <a
                    href={getWhatsAppLink(companyStats.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost w-full"
                  >
                    <Globe2 size={16} />
                    WhatsApp export desk
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
