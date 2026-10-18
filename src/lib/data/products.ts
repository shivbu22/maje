export type Product = {
  slug: string;
  name: string;
  category: "whole" | "ground" | "seeds" | "leaves" | "blends";
  origin: string;
  hsCode: string;
  moq: string;
  shelfLife: string;
  leadTime: string;
  packaging: string[];
  grades?: string[];
  certifications?: string[];
  description: string;
  flavorProfile: string[];
  useCases: string[];
  heroImage: string;
  macroImage: string;
  flagship?: boolean;
};

export const products: Product[] = [
  {
    slug: "black-pepper",
    name: "Black Pepper",
    category: "whole",
    origin: "Idukki, Kerala",
    hsCode: "0904.11",
    moq: "1 MT",
    shelfLife: "24 months",
    leadTime: "15–21 days",
    packaging: ["25kg Jute Bags", "25kg PP Bags", "50kg Jute Bags", "Custom Printed"],
    grades: ["Bold 550g/L", "Garbled 500g/L", "Standard 480g/L"],
    certifications: ["FSSAI", "Spices Board", "ISO 22000", "Organic NPOP"],
    description:
      "Sun-dried Malabar black pepper, graded for boldness and piperine content. Sourced directly from smallholder cooperatives in the Western Ghats, steam-sterilised on request.",
    flavorProfile: ["Warm", "Pungent", "Woody", "Citrus undertone"],
    useCases: ["Savory seasonings", "Meat processing", "Sauces & marinades", "Bakery"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20photography%20of%20premium%20whole%20black%20pepper%20corns%20on%20warm%20linen%20and%20dark%20stone%20surface%20soft%20studio%20lighting%20editorial%20food%20photography&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=extreme%20closeup%20macro%20of%20single%20black%20pepper%20corn%20surface%20texture%20wrinkled%20skin%20warm%20golden%20back%20light%20highly%20detailed%20editorial&image_size=square_hd",
    flagship: true,
  },
  {
    slug: "cardamom-green",
    name: "Green Cardamom",
    category: "whole",
    origin: "Idukki, Kerala",
    hsCode: "0908.31",
    moq: "500 KG",
    shelfLife: "18 months",
    leadTime: "12–18 days",
    packaging: ["10kg Vacuum Packed", "25kg Corrugated Box", "50kg Jute Bags", "Custom"],
    grades: ["8mm Bold", "7mm Bold", "6mm Split"],
    certifications: ["FSSAI", "Spices Board", "Organic NPOP"],
    description:
      "Hand-sorted large-bold green cardamom pods, harvested at peak oil content. Cleaned in controlled-environment facilities to preserve aroma and prevent discoloration.",
    flavorProfile: ["Floral", "Eucalyptus", "Sweet", "Minty"],
    useCases: ["Masala chai", "Desserts & baking", "Aromatic rice", "Perfumery"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=premium%20green%20cardamom%20pods%20macro%20photography%20on%20warm%20wooden%20board%20and%20linen%20cloth%20soft%20studio%20light%20editorial%20food%20photography%20shallow%20depth&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=close%20up%20single%20opened%20green%20cardamom%20pod%20showing%20seeds%20inside%20warm%20studio%20lighting%20black%20velvet%20background%20editorial%20macro&image_size=square_hd",
    flagship: true,
  },
  {
    slug: "turmeric",
    name: "Turmeric (Alleppey Finger)",
    category: "whole",
    origin: "Erode, Tamil Nadu",
    hsCode: "0910.30",
    moq: "2 MT",
    shelfLife: "24 months",
    leadTime: "14–20 days",
    packaging: ["25kg PP Bags", "50kg Jute Bags", "1MT Bulk Jumbo Bags", "Custom Printed"],
    grades: ["Alleppey Finger 5% Curcumin", "Rajapore 4% Curcumin", "Nizamabad Bulb"],
    certifications: ["FSSAI", "Spices Board", "ISO 22000"],
    description:
      "Alleppey-grade turmeric fingers, steam-cured and polished. Lab-verified curcumin content of 4.5% minimum, with uniform colour and no foreign matter.",
    flavorProfile: ["Earthy", "Bitter-sweet", "Warm", "Musty"],
    useCases: ["Curry blends", "Natural food colour", "Nutraceuticals", "Cosmetic extracts"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=dried%20turmeric%20fingers%20and%20powder%20arranged%20on%20terracotta%20plate%20warm%20studio%20lighting%20editorial%20food%20photography%20linen%20backdrop&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20pile%20of%20bright%20yellow%20turmeric%20powder%20and%20single%20finger%20textured%20surface%20warm%20back%20light%20highly%20detailed&image_size=square_hd",
    flagship: true,
  },
  {
    slug: "red-chilli",
    name: "Red Chilli (Teja)",
    category: "whole",
    origin: "Guntur, Andhra Pradesh",
    hsCode: "0904.21",
    moq: "2 MT",
    shelfLife: "18 months",
    leadTime: "15–21 days",
    packaging: ["25kg Jute Bags", "50kg PP Bags", "1MT Jumbo Bags", "Custom"],
    grades: ["Teja S17 Stemless", "334 Stem Cut", "Wonder Hot", "Byadgi Stemless"],
    certifications: ["FSSAI", "Spices Board", "ISO 22000", "Aflatoxin Tested"],
    description:
      "Teja-variety red chillies with 75,000+ SHU heat level. Steam-sterilised, aflatoxin-compliant, and metal-detected for EU and US food safety standards.",
    flavorProfile: ["Fiery hot", "Smoky", "Sweet undertone", "Fruity"],
    useCases: ["Hot sauces", "Chilli powder blends", "Sausage & meat", "Instant food"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=dried%20red%20chilli%20peppers%20Teja%20variety%20artistically%20arranged%20on%20dark%20slate%20warm%20studio%20lighting%20editorial%20food%20photography&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20single%20dried%20red%20chili%20wrinkled%20skin%20texture%20deep%20red%20color%20warm%20side%20lighting%20black%20background&image_size=square_hd",
    flagship: true,
  },
  {
    slug: "cumin-seeds",
    name: "Cumin Seeds",
    category: "seeds",
    origin: "Unjha, Gujarat",
    hsCode: "0909.31",
    moq: "2 MT",
    shelfLife: "24 months",
    leadTime: "12–18 days",
    packaging: ["25kg PP Bags", "50kg Jute Bags", "1MT Jumbo Bags"],
    grades: ["Singapore Quality 99%", "Europe Quality 99.5%", "Machine Cleaned"],
    certifications: ["FSSAI", "Spices Board", "ISO 22000"],
    description:
      "Singapore-grade cumin seeds, machine-cleaned and colour-sorted. Consistent amber-brown with high essential-oil content and uniform seed size.",
    flavorProfile: ["Nutty", "Warm", "Earthy", "Bitter undertone"],
    useCases: ["Curry powders", "Taco seasoning", "Sausage spice", "Soups & stews"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cumin%20seeds%20spilled%20on%20dark%20stone%20slab%20warm%20golden%20light%20editorial%20food%20photography%20shallow%20depth%20of%20field&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=extreme%20macro%20single%20cumin%20seed%20ridged%20surface%20texture%20warm%20backlight%20highly%20detailed%20studio%20shot&image_size=square_hd",
  },
  {
    slug: "coriander-seeds",
    name: "Coriander Seeds",
    category: "seeds",
    origin: "Kota, Rajasthan",
    hsCode: "0909.21",
    moq: "3 MT",
    shelfLife: "24 months",
    leadTime: "12–18 days",
    packaging: ["25kg PP Bags", "50kg Jute Bags", "1MT Jumbo Bags"],
    grades: ["Eagle Quality", "Singapore Quality", "Standard Split"],
    certifications: ["FSSAI", "Spices Board"],
    description:
      "Rajasthan-origin eagle-grade coriander seeds, double-cleaned and size-graded. Bright greenish-brown with citrus-sweet aroma profile.",
    flavorProfile: ["Citrusy", "Sweet", "Floral", "Nutty"],
    useCases: ["Curry blends", "Sausage & meat", "Bakery", "Liqueurs"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=coriander%20seeds%20in%20a%20rustic%20ceramic%20bowl%20on%20linen%20backdrop%20warm%20studio%20lighting%20editorial%20food%20photography&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20single%20coriander%20seed%20detailed%20ribbed%20surface%20soft%20warm%20lighting%20dark%20background%20highly%20detailed&image_size=square_hd",
  },
  {
    slug: "fennel-seeds",
    name: "Fennel Seeds",
    category: "seeds",
    origin: "Unjha, Gujarat",
    hsCode: "0909.61",
    moq: "1 MT",
    shelfLife: "24 months",
    leadTime: "10–15 days",
    packaging: ["25kg PP Bags", "50kg Jute Bags"],
    grades: ["Singapore Quality", "European Quality", "Standard"],
    certifications: ["FSSAI", "Spices Board"],
    description:
      "Sweet fennel seeds, colour-sorted for uniform green-yellow appearance. High-anethole Italian-sweet variety preferred by confectionery and liqueur manufacturers.",
    flavorProfile: ["Anise", "Sweet", "Licorice", "Minty"],
    useCases: ["Confectionery", "Liqueurs", "Bread & bakery", "Digestive blends"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=fennel%20seeds%20green%20yellow%20in%20ceramic%20bowl%20on%20warm%20terracotta%20surface%20soft%20natural%20light%20editorial%20food%20photography&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20fennel%20seed%20striated%20texture%20close%20up%20warm%20lighting%20deep%20focus%20editorial%20macro&image_size=square_hd",
  },
  {
    slug: "cinnamon",
    name: "Cinnamon (Ceylon & Cassia)",
    category: "whole",
    origin: "Kerala / Imported",
    hsCode: "0906.19",
    moq: "1 MT",
    shelfLife: "36 months",
    leadTime: "14–21 days",
    packaging: ["10kg Carton", "25kg Carton", "50kg Bale"],
    grades: ["Ceylon C5 Special", "Ceylon C4", "Cassia Whole Quills", "Cassia Broken"],
    certifications: ["FSSAI", "Spices Board"],
    description:
      "Ceylon true-cinnamon quills (Cinnamomum verum) from Sri Lankan estates, and Cassia quills from Sumatra. Both grades are oil-tested and coumarin-profiled on request.",
    flavorProfile: ["Sweet", "Warm", "Woody", "Delicate aroma"],
    useCases: ["Bakery & pastry", "Hot beverages", "Fragrance & aroma", "Pharmaceutical"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cinnamon%20quills%20rolled%20neatly%20stacked%20on%20warm%20wooden%20board%20soft%20natural%20window%20light%20editorial%20food%20photography%20shallow%20depth&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20closeup%20cinnamon%20quill%20bark%20texture%20layers%20warm%20golden%20lighting%20highly%20detailed%20black%20background&image_size=square_hd",
  },
  {
    slug: "cloves",
    name: "Cloves",
    category: "whole",
    origin: "Kollam, Kerala",
    hsCode: "0907.10",
    moq: "500 KG",
    shelfLife: "36 months",
    leadTime: "12–18 days",
    packaging: ["25kg Jute Bags", "50kg PP Bags", "10kg Carton"],
    grades: ["Madagascar Quality", "Zanzibar Quality", "Standard"],
    certifications: ["FSSAI", "Spices Board", "ISO 22000"],
    description:
      "Hand-sorted whole cloves, 15%+ essential oil content. No stem, no headless, uniform reddish-brown. Supplied to fragrance, pharma, and food industries.",
    flavorProfile: ["Strong aromatic", "Warm", "Sweet undertone", "Bitter finish"],
    useCases: ["Garam masala", "Ham & meat cure", "Fragrance oil", "Dental care"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=dried%20cloves%20scattered%20on%20dark%20slate%20stone%20warm%20golden%20side%20lighting%20editorial%20food%20photography%20shallow%20depth&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20single%20clove%20nail%20shape%20texture%20closeup%20warm%20lighting%20highly%20detailed%20editorial%20macro&image_size=square_hd",
  },
  {
    slug: "nutmeg-mace",
    name: "Nutmeg & Mace",
    category: "whole",
    origin: "Kozhikode, Kerala",
    hsCode: "0908.10 / 0908.20",
    moq: "300 KG",
    shelfLife: "36 months",
    leadTime: "12–18 days",
    packaging: ["25kg Jute Bags", "10kg Vacuum Box"],
    grades: ["Nutmeg No.1", "Nutmeg Bold Unwashed", "Mace Blade AA"],
    certifications: ["FSSAI", "Spices Board"],
    description:
      "Kerala-origin whole nutmegs, hand-graded for size and shape. Separately offered: dry-blade mace (aril) with uniform orange-red colour.",
    flavorProfile: ["Sweet", "Warm", "Piney", "Aromatic"],
    useCases: ["Bakery & sweets", "Sausage & meat", "Eggnog & beverages", "Essential oil"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=whole%20nutmegs%20and%20mace%20blades%20arranged%20on%20dark%20wood%20and%20linen%20cloth%20warm%20editorial%20food%20photography%20natural%20light&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20whole%20nutmeg%20mottled%20brown%20surface%20and%20lace%20like%20mace%20blade%20warm%20lighting%20highly%20detailed&image_size=square_hd",
  },
  {
    slug: "bay-leaves",
    name: "Bay Leaves (Tej Patta)",
    category: "leaves",
    origin: "Himalayan Foothills",
    hsCode: "0910.99",
    moq: "500 KG",
    shelfLife: "18 months",
    leadTime: "10–15 days",
    packaging: ["10kg Bale", "25kg Bale", "Custom Printed Pouches"],
    grades: ["Whole Leaves Select", "Whole Leaves Standard", "Broken Leaves"],
    certifications: ["FSSAI", "Spices Board"],
    description:
      "Hand-plucked Cinnamomum tamala (Indian bay leaf) from the Himalayan foothills. Sun-dried, hand-sorted, and pressed for export bales.",
    flavorProfile: ["Cinnamon-like", "Earthy", "Woody", "Floral"],
    useCases: ["Biryani & rice", "Curry & gravies", "Pickles", "Tea blends"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=dried%20bay%20leaves%20tej%20patta%20scattered%20on%20warm%20terracotta%20surface%20soft%20natural%20light%20editorial%20food%20photography&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20single%20dried%20bay%20leaf%20vein%20structure%20close%20up%20warm%20lighting%20highly%20detailed%20deep%20focus&image_size=square_hd",
  },
  {
    slug: "garam-masala",
    name: "Signature Garam Masala",
    category: "blends",
    origin: "Blended in Kerala",
    hsCode: "0910.91",
    moq: "1 MT",
    shelfLife: "12 months",
    leadTime: "15–20 days",
    packaging: ["25kg Carton", "50kg Bag", "Custom OEM Pouches"],
    certifications: ["FSSAI", "ISO 22000"],
    description:
      "Private-label ready North Indian garam masala blend. Steam-sterilised, metal-detected, and recipe-customisable for heat, aroma, and colour profile per buyer specification.",
    flavorProfile: ["Warm", "Complex", "Pungent", "Sweet undertone"],
    useCases: ["Curry blends", "Ready-to-eat", "Frozen food", "Institutional catering"],
    heroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=garam%20masala%20spice%20blend%20powder%20in%20brass%20bowl%20with%20whole%20spices%20scattered%20warm%20studio%20lighting%20editorial%20food%20photography%20dark%20marble&image_size=landscape_4_3",
    macroImage:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20spice%20blend%20powder%20texture%20mixed%20particles%20warm%20browns%20and%20oranges%20side%20lighting%20highly%20detailed&image_size=square_hd",
  },
];

export type ProductCategory = Product["category"];

export const productCategories: Array<{
  id: ProductCategory | "all";
  label: string;
}> = [
  { id: "all", label: "All Products" },
  { id: "whole", label: "Whole Spices" },
  { id: "ground", label: "Ground" },
  { id: "seeds", label: "Seeds" },
  { id: "leaves", label: "Leaves & Herbs" },
  { id: "blends", label: "Blends" },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFlagshipProducts() {
  return products.filter((p) => p.flagship);
}
