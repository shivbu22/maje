export type Certification = {
  id: string;
  name: string;
  issuer: string;
  description: string;
  year?: string;
  validUntil?: string;
  logoLetter: string;
  accentColor: string;
  downloadUrl?: string;
};

export const certifications: Certification[] = [
  {
    id: "fssai",
    name: "FSSAI Licensed",
    issuer: "Food Safety and Standards Authority of India",
    description:
      "Central FSSAI licence for manufacture, processing, and export of spices and spice products. Validated for food hygiene, labelling, and HACCP compliance.",
    validUntil: "2028",
    logoLetter: "F",
    accentColor: "bg-paprika text-canvas",
  },
  {
    id: "spices-board",
    name: "Spices Board India Registered",
    issuer: "Spices Board, Ministry of Commerce",
    description:
      "Registered exporter of cardamom, pepper, chilli, turmeric, and secondary spices under the Spices Board (CPCRI). Annual quota holder for premium auction grades.",
    validUntil: "Active",
    logoLetter: "S",
    accentColor: "bg-turmeric text-ink",
  },
  {
    id: "iso-22000",
    name: "ISO 22000:2018",
    issuer: "Food Safety Management System",
    description:
      "End-to-end food safety management system covering raw-material intake, storage, processing, packaging, and despatch. Audited annually by an EU-recognised certification body.",
    validUntil: "2027",
    logoLetter: "ISO",
    accentColor: "bg-cardamom text-canvas",
  },
  {
    id: "apeda",
    name: "APEDA Registered Exporter",
    issuer: "Agricultural and Processed Food Products Export Development Authority",
    description:
      "Registered with APEDA for export of scheduled agricultural products including spices, oilseeds, and processed foods. Entitled to MEA and quality-inspection subsidies.",
    validUntil: "Active",
    logoLetter: "A",
    accentColor: "bg-cinnamon text-canvas",
  },
  {
    id: "organic-npop",
    name: "NPOP Organic Certified",
    issuer: "National Programme for Organic Production",
    description:
      "USDA-equivalent Indian organic certification for cardamom, pepper, and turmeric from partner smallholder cooperatives. Traceability chain audited per batch.",
    validUntil: "2027",
    logoLetter: "N",
    accentColor: "bg-cardamom text-canvas",
  },
  {
    id: "halal",
    name: "Halal Certified",
    issuer: "Halal India Private Limited",
    description:
      "Halal-compliant manufacturing for all whole and ground spices. Suitable for GCC, Southeast Asian, and West African markets requiring Halal declarations.",
    validUntil: "2028",
    logoLetter: "H",
    accentColor: "bg-ink text-canvas",
  },
  {
    id: "haccp",
    name: "HACCP Implemented",
    issuer: "Hazard Analysis and Critical Control Points",
    description:
      "Seven-principle HACCP plan maintained for every processing line, documented and verifiable at buyer audit. Critical-control-point logs retained for 36 months.",
    validUntil: "Ongoing",
    logoLetter: "HAC",
    accentColor: "bg-turmeric text-ink",
  },
  {
    id: "us-fda",
    name: "U.S. FDA Food Facility Registration",
    issuer: "U.S. Food and Drug Administration",
    description:
      "FSVP-compliant food facility registered with the FDA for direct export to the United States. Prior Notice filings managed on behalf of U.S. importers.",
    validUntil: "Biennial",
    logoLetter: "FDA",
    accentColor: "bg-ink text-canvas",
  },
];

export type ProcessStage = {
  id: string;
  stage: number;
  title: string;
  eyebrow: string;
  description: string;
  bullets: string[];
  image: string;
  accent: string;
};

export const sourcingStages: ProcessStage[] = [
  {
    id: "farm",
    stage: 1,
    eyebrow: "Stage 01 — Field",
    title: "Contract Sourcing at Origin",
    description:
      "We buy directly from 420+ smallholder farmers across Kerala, Tamil Nadu, Andhra Pradesh, Gujarat, and Rajasthan. No auctions, no middlemen — prices and grades are committed at pre-harvest MoU signing.",
    bullets: [
      "Pre-season MoU with 1,200+ MT combined committed volume",
      "GPS-mapped farm blocks and harvest-date forecasts",
      "On-field extension officers for GAP guidance",
    ],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=indian%20farmer%20harvesting%20green%20cardamom%20pods%20in%20lush%20kerala%20plantation%20misty%20morning%20light%20documentary%20editorial%20photography%20high%20detail&image_size=landscape_4_3",
    accent: "cardamom",
  },
  {
    id: "harvest",
    stage: 2,
    eyebrow: "Stage 02 — Harvest & Primary Cure",
    title: "In-Village Grading and Curing",
    description:
      "Primary processing happens within 12 hours of picking at collection centres at the village level. We sun-dry, mechanically sort by size, and bag-trace every 50kg sack before it leaves the district.",
    bullets: [
      "12-hour post-harvest turnaround window",
      "Kiln-dried turmeric, shade-dried cardamom, sun-dried pepper",
      "GPS-traceable lot tags on every primary bag",
    ],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=workers%20sorting%20and%20drying%20fresh%20turmeric%20after%20harvest%20in%20rural%20india%20warm%20golden%20hour%20documentary%20photography%20editorial&image_size=landscape_4_3",
    accent: "turmeric",
  },
  {
    id: "processing",
    stage: 3,
    eyebrow: "Stage 03 — Facility",
    title: "Cleaning, Sterilisation & Grade Sorting",
    description:
      "At our 12,000 sq. ft. processing facility in Kochi, raw lots pass through destoners, color-sorters, metal detectors, and optional low-temperature steam sterilisation. Each step is logged and QC-signed.",
    bullets: [
      " Bühler color-sort lines with 99.5% output purity",
      "ETO-free low-pressure steam sterilisation",
      "Metal detection at 1.2mm Fe / 1.5mm SUS sensitivity",
    ],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=modern%20spice%20processing%20factory%20interior%20workers%20in%20white%20uniforms%20color%20sorting%20machines%20conveyor%20belts%20clean%20industrial%20photography&image_size=landscape_4_3",
    accent: "paprika",
  },
  {
    id: "packaging",
    stage: 4,
    eyebrow: "Stage 04 — Packaging",
    title: "Batch-Coded & Tested Packaging Lines",
    description:
      "We pack in 25kg food-grade PP or hessian, 50kg jute, or 1MT jumbo bags. Every export unit carries a 2D batch code linking to COA, lot report, and fumigation certificate.",
    bullets: [
      "Food-grade packaging per EU / FDA / GCC regulations",
      "Heat-sealed inner liners with moisture-barrier laminate",
      "Buyer-branded OEM printing available from 500+ MOQ",
    ],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=spice%20packaging%20line%20workers%20sealing%20jute%20bags%20stamping%20batch%20codes%20palletising%20clean%20warehouse%20industrial%20photography%20warm%20tones&image_size=landscape_4_3",
    accent: "cinnamon",
  },
  {
    id: "export",
    stage: 5,
    eyebrow: "Stage 05 — Shipment",
    title: "Port Despatch & Document Handover",
    description:
      "We ship FOB Kochi / Mundra / Nhava Sheva with 15-day port-to-vessel booking lead time. All export documentation — BL, COO, phytosanitary, fumigation, COA — is handed over digitally within 72 hours of sailing.",
    bullets: [
      "FOB / CIF / CFR export terms supported",
      "L / C, CAD, and TT payment terms accepted",
      "Third-party inspection by SGS / Bureau Veritas on request",
    ],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=container%20ship%20being%20loaded%20at%20cochin%20port%20india%20golden%20hour%20sunset%20cranes%20shipping%20containers%20editorial%20documentary%20photography&image_size=landscape_4_3",
    accent: "turmeric",
  },
];

export type ExportMarket = {
  region: string;
  countries: string[];
  ports: string[];
  leadTime: string;
  flag: string;
};

export const exportMarkets: ExportMarket[] = [
  {
    region: "Middle East & GCC",
    countries: ["UAE", "Saudi Arabia", "Oman", "Bahrain", "Kuwait", "Qatar", "Iraq"],
    ports: ["Jebel Ali", "Jeddah Islamic", "Sohar", "Khalifa"],
    leadTime: "12–16 days",
    flag: "GCC",
  },
  {
    region: "European Union",
    countries: ["Germany", "Netherlands", "Poland", "Spain", "UK", "France", "Italy"],
    ports: ["Hamburg", "Rotterdam", "Antwerp", "Southampton"],
    leadTime: "22–28 days",
    flag: "EU",
  },
  {
    region: "North America",
    countries: ["United States", "Canada", "Mexico"],
    ports: ["Newark", "Los Angeles", "Vancouver", "Houston"],
    leadTime: "26–32 days",
    flag: "NA",
  },
  {
    region: "Southeast Asia",
    countries: ["Singapore", "Malaysia", "Indonesia", "Thailand", "Vietnam", "Philippines"],
    ports: ["Singapore", "Port Klang", "Laem Chabang", "Tanjung Priok"],
    leadTime: "14–18 days",
    flag: "SEA",
  },
  {
    region: "North Africa",
    countries: ["Egypt", "Morocco", "Tunisia", "Algeria", "Libya"],
    ports: ["Alexandria", "Tanger Med", "Sfax", "Bejaia"],
    leadTime: "18–22 days",
    flag: "NAF",
  },
  {
    region: "Latin America",
    countries: ["Brazil", "Chile", "Argentina", "Peru", "Colombia"],
    ports: ["Santos", "Valparaíso", "Buenos Aires", "Callao"],
    leadTime: "30–38 days",
    flag: "LATAM",
  },
];

export const companyStats = {
  yearsInExport: 14,
  countriesServed: 28,
  totalTonnesShipped: 12500,
  skuCount: 48,
  repeatBuyerRate: 82,
  establishedYear: 2011,
  legalName: "Majestic Essence Spices Private Limited",
  phone: "+91 484 000 0000",
  email: "export@majesticessence.com",
  whatsapp: "919800000000",
  address:
    "Plot No. 47, Export Promotion Industrial Park, Kochi, Kerala 682037, India",
};
