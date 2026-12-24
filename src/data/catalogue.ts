export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  brand: string;
  brandLogo: string;
  category: string;
  shortDescription: string;
  applications: string[];
  specs: { [key: string]: string };
  image: string;
  isFeatured?: boolean;
}

export const INITIAL_PRODUCTS: ProductItem[] = [
  // ================= NORTON (6 Products) =================
  {
    id: "p-01",
    name: "Norton Rubbing Wool Pad",
    slug: "norton-rubbing-wool-pad",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Polishing & Finishing",
    shortDescription:
      "A wool polishing pad used with a suitable polishing compound to help remove surface defects and refine automotive paintwork during the polishing process.",
    applications: ["Paint Defect Removal", "Heavy Compounding", "Automotive Refinishing"],
    specs: {
      "Available Variants": "Wool polishing pad",
      "Usage": "Use with suitable polishing compound",
      "Application": "Automotive paintwork refinement",
    },
    image: "/assets/product/norton-wool-pad.png",
    isFeatured: true,
  },
  {
    id: "p-02",
    name: "Norton Rubbing Compound",
    slug: "norton-rubbing-compound",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Polishing & Finishing",
    shortDescription:
      "A polishing compound used during paint correction to reduce sanding marks and improve the finish of automotive paint surfaces.",
    applications: ["Paint Correction", "Sanding Mark Removal", "Automotive Detailing"],
    specs: {
      "Available Variants": "Grade / pack options available on enquiry",
      "Selection": "Select grade according to correction stage and paint system",
    },
    image: "/assets/product/norton-rubbing-compound.png",
    isFeatured: true,
  },
  {
    id: "p-03",
    name: "Norton Foam Pad",
    slug: "norton-foam-pad",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Polishing & Finishing",
    shortDescription:
      "A foam polishing pad used for finishing and paint refinement. Finishing-grade pads help reduce light swirl marks and leave a high-gloss surface.",
    applications: ["Final Finish Polishing", "Swirl Mark Reduction", "High-Gloss Refinement"],
    specs: {
      "Available Variants": "Norton finishing foam pad product family",
      "Finish": "High-gloss surface refinement",
    },
    image: "/assets/product/norton-foam-pad.png",
  },
  {
    id: "p-04",
    name: "Norton Polishing Machine",
    slug: "norton-polishing-machine",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Polishing & Finishing",
    shortDescription:
      "A powered polishing tool used with suitable pads and compounds for automotive paint correction and finishing.",
    applications: ["Automotive Paint Correction", "Machine Polishing", "Bodyshop Finishing"],
    specs: {
      "Available Variants": "Rotary / Dual-Action models (confirm availability)",
      "Compatibility": "Works with Norton wool and foam polishing pads",
    },
    image: "/assets/product/norton-polishing-machine.png",
  },
  {
    id: "p-05",
    name: "Norton Sanding Discs (Disc Paper)",
    slug: "norton-sanding-discs",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Abrasives & Sanding",
    shortDescription:
      "Abrasive discs used for surface preparation, sanding and paint refinishing. Different grit grades support different stages of material removal and surface refinement.",
    applications: ["Surface Preparation", "Dry Sanding", "Paint Refinishing"],
    specs: {
      "Available Variants": "Multiple grits available",
      "Function": "Material removal & surface refinement",
    },
    image: "/assets/product/norton-sanding-discs.png",
    isFeatured: true,
  },
  {
    id: "p-06",
    name: "Norton Waterproof Sanding Paper (Water Paper)",
    slug: "norton-waterproof-sanding-paper",
    brand: "Norton",
    brandLogo: "/assets/brands/norton.png",
    category: "Abrasives & Sanding",
    shortDescription:
      "Waterproof abrasive sheets used for wet sanding and paint-surface finishing. Suitable for progressive sanding during automotive refinishing.",
    applications: ["Wet Sanding", "Paint-Surface Finishing", "Progressive Sanding"],
    specs: {
      "Stocked Grit Range": "Grit 80 – 2500",
      "Format": "Waterproof abrasive sheets",
    },
    image: "/assets/product/norton-waterproof-sanding-paper.png",
  },

  // ================= 3M (7 Products) =================
  {
    id: "p-07",
    name: "3M Underbody Coating",
    slug: "3m-underbody-coating",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Automotive Refinish",
    shortDescription:
      "A protective coating applied to suitable vehicle underbody areas to help resist abrasion, stone impacts and environmental exposure.",
    applications: ["Vehicle Underbody Protection", "Stone Chip Resistance", "Anti-Abrasion"],
    specs: {
      "Protection": "Abrasion, stone impacts & environmental exposure",
      "Application": "Follow product-specific drying instructions",
    },
    image: "/assets/product/3m-underbody-coating.png",
    isFeatured: true,
  },
  {
    id: "p-08",
    name: "3M Cartridge Mask",
    slug: "3m-cartridge-mask",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Paint Accessories",
    shortDescription:
      "A respirator system intended to help protect the wearer from specified airborne hazards when fitted with compatible cartridges and used correctly.",
    applications: ["Spray Booth Safety", "Paint Mixing Protection", "Industrial Safety"],
    specs: {
      "Type": "Cartridge respirator system",
      "Usage": "Fit with compatible 3M cartridges for airborne hazards",
    },
    image: "/assets/product/3m-cartridge-mask.png",
  },
  {
    id: "p-09",
    name: "3M Ceramic Coat",
    slug: "3m-ceramic-coat",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Polishing & Finishing",
    shortDescription:
      "An automotive paint-protection coating intended to enhance surface gloss and provide a protective layer.",
    applications: ["Automotive Paint Protection", "Gloss Enhancement", "Detailing Studios"],
    specs: {
      "Finish": "High-gloss protective layer",
      "Usage": "Performance and maintenance depend on exact product system",
    },
    image: "/assets/product/3m-ceramic-coat.png",
    isFeatured: true,
  },
  {
    id: "p-10",
    name: "3M Hookit Flexible Pad",
    slug: "3m-hookit-flexible-pad",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Abrasives & Sanding",
    shortDescription:
      "A flexible support accessory associated with the Hookit abrasive attachment system, used to support sanding on contoured surfaces.",
    applications: ["Contoured Surface Sanding", "Bodyshop Prep", "Hookit System"],
    specs: {
      "System": "3M Hookit attachment system",
      "Application": "Supports sanding on curved & contoured panels",
    },
    image: "/assets/product/3m-hookit-flexible-pad.png",
  },
  {
    id: "p-11",
    name: "3M Wetordry Abrasive Sheet",
    slug: "3m-wetordry-abrasive-sheet",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Abrasives & Sanding",
    shortDescription:
      "Waterproof abrasive sheets designed for wet or dry sanding applications, including paint preparation and surface finishing.",
    applications: ["Wet & Dry Sanding", "Paint Preparation", "Surface Finishing"],
    specs: {
      "Format": "Waterproof abrasive sheets",
      "Usage": "Suitable for wet or dry sanding",
    },
    image: "/assets/product/3m-wetordry-abrasive-sheet.png",
  },
  {
    id: "p-12",
    name: "3M Scotch-Brite",
    slug: "3m-scotch-brite",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Abrasives & Sanding",
    shortDescription:
      "Non-woven abrasive material used for cleaning, scuffing, blending and surface conditioning across automotive and industrial tasks.",
    applications: ["Surface Conditioning", "Scuffing & Blending", "Cleaning"],
    specs: {
      "Material": "Non-woven abrasive",
      "Available Variants": "Multiple grades & formats",
    },
    image: "/assets/product/3m-scotch-brite.png",
  },
  {
    id: "p-13",
    name: "3M Xtract Cubitron / Cubitron Abrasives",
    slug: "3m-xtract-cubitron-abrasives",
    brand: "3M",
    brandLogo: "/assets/brands/3m.svg",
    category: "Abrasives & Sanding",
    shortDescription:
      "Abrasive products designed for sanding and material removal. The Cubitron range includes engineered abrasive grains and different disc or sheet formats.",
    applications: ["Fast Material Removal", "Bodyshop Sanding", "Industrial Grinding"],
    specs: {
      "Technology": "Engineered Cubitron abrasive grains",
      "Formats": "Disc & sheet formats",
    },
    image: "/assets/product/3m-xtract-cubitron-abrasives.png",
    isFeatured: true,
  },

  // ================= ESDEE PAINTS (8 Products) =================
  {
    id: "p-14",
    name: "Esdee Cellocoat Primer",
    slug: "esdee-cellocoat-primer",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Refinish",
    shortDescription:
      "A primer coating applied as a preparatory layer before the topcoat to help prepare the surface for a uniform paint finish.",
    applications: ["Surface Preparation", "Undercoat Priming", "Automotive Refinish"],
    specs: {
      "Sub-brand": "Cellocoat",
      "Role": "Preparatory primer layer before topcoat",
    },
    image: "/assets/product/esdee-cellocoat-primer.png",
  },
  {
    id: "p-15",
    name: "Esdee Cellocoat Paints",
    slug: "esdee-cellocoat-paints",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Paints",
    shortDescription:
      "Automotive paint range for refinishing and colour applications, delivering vibrant and uniform topcoat coverage.",
    applications: ["Automotive Refinishing", "Colour Applications", "Panel Painting"],
    specs: {
      "Sub-brand": "Cellocoat",
      "Available Shades": "White, Jet Black, T-Fast Blue, T-Fast Golden Yellow",
    },
    image: "/assets/product/esdee-cellocoat-paints.png",
    isFeatured: true,
  },
  {
    id: "p-16",
    name: "Esdee Superset QD Paints",
    slug: "esdee-superset-qd-paints",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Paints",
    shortDescription:
      "Quick-drying paint range for refinishing and general paint applications, available in a wide selection of solid and metallic colours.",
    applications: ["Quick-Dry Refinishing", "General Paint Applications", "Commercial Vehicles"],
    specs: {
      "Sub-brand": "Superset (Quick Drying)",
      "Available Shades": "Black, White, Mahi Red, Golden Yellow, Glare Gold, Violet, Silver",
    },
    image: "/assets/product/esdee-superset-qd-paints.png",
  },
  {
    id: "p-17",
    name: "Esdee Superset Sparkle Paints (QD)",
    slug: "esdee-superset-sparkle-paints-qd",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Automotive Paints",
    shortDescription:
      "Quick-drying sparkle-finish paints designed to provide a decorative metallic or sparkling appearance.",
    applications: ["Decorative Metallic Finish", "Two-Wheelers & Auto", "Custom Refinishing"],
    specs: {
      "Sub-brand": "Superset (Quick Drying)",
      "Available Shades": "Copper Dust, New Peacock Blue, Honda Red, Honey Gold",
    },
    image: "/assets/product/esdee-superset-sparkle-paints-qd.png",
  },
  {
    id: "p-18",
    name: "Esdee Superset Hammertone Paints (QD)",
    slug: "esdee-superset-hammertone-paints-qd",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Industrial Paints",
    shortDescription:
      "Quick-drying hammertone-finish paints that create a textured, hammered-metal appearance for machinery and metal surfaces.",
    applications: ["Industrial Machinery", "Metal Cabinets", "Textured Hammertone Finish"],
    specs: {
      "Sub-brand": "Superset (Quick Drying)",
      "Available Shades": "Light Grey, Silver Ash, Deep Blue, Dark Grey",
    },
    image: "/assets/product/esdee-superset-hammertone-paints-qd.png",
  },
  {
    id: "p-19",
    name: "Esdee Epoxy ZP Primer – Grey",
    slug: "esdee-epoxy-zp-primer-grey",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Industrial Paints",
    shortDescription:
      "A zinc-phosphate epoxy primer intended for metal-surface preparation and protective coating systems.",
    applications: ["Metal Surface Preparation", "Anti-Corrosive Priming", "Structural Steel"],
    specs: {
      "Type": "Zinc-Phosphate Epoxy Primer",
      "Available Shade": "Grey",
    },
    image: "/assets/product/esdee-epoxy-zp-primer-grey.png",
    isFeatured: true,
  },
  {
    id: "p-20",
    name: "Esdee Epoxy Paint",
    slug: "esdee-epoxy-paint",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Industrial Paints",
    shortDescription:
      "An epoxy coating range for protective industrial paint applications, offering durable chemical and surface protection.",
    applications: ["Industrial Protective Coating", "Machinery & Equipment", "Commercial Floors"],
    specs: {
      "Type": "Protective Epoxy Coating",
      "Available Shades": "Golden Yellow, Bus Green, Light Grey",
    },
    image: "/assets/product/esdee-epoxy-paint.png",
  },
  {
    id: "p-21",
    name: "Esdee ST-21 PU Thinner",
    slug: "esdee-st-21-pu-thinner",
    brand: "Esdee Paints",
    brandLogo: "/assets/brands/esdee.png",
    category: "Paint Accessories",
    shortDescription:
      "A polyurethane thinner intended for use with compatible PU paint systems to adjust viscosity for smooth spray application.",
    applications: ["PU Paint Viscosity Adjustment", "Spray Application", "2K Clearcoat Thinning"],
    specs: {
      "Grade": "ST-21",
      "Compatibility": "Compatible PU paint systems",
    },
    image: "/assets/product/esdee-st-21-pu-thinner.png",
  },

  // ================= GREENOVOC (5 Products) =================
  {
    id: "p-22",
    name: "Greenovoc CORRONIL",
    slug: "greenovoc-corronil",
    brand: "Greenovoc",
    brandLogo: "/assets/brands/greenovoc.svg",
    category: "Industrial Paints",
    shortDescription:
      "Protective coating offering anti-corrosive, waterproof, UV, fire and chemical resistance for demanding industrial environments.",
    applications: ["Anti-Corrosive Protection", "Waterproofing", "Chemical & UV Resistance"],
    specs: {
      "Brand": "Greenovoc",
      "Properties": "Anti-corrosive, waterproof, UV, fire & chemical resistant",
    },
    image: "/assets/product/greenovoc-corronil.png",
    isFeatured: true,
  },
  {
    id: "p-23",
    name: "Greenovoc GALVART",
    slug: "greenovoc-galvart",
    brand: "Greenovoc",
    brandLogo: "/assets/brands/greenovoc.svg",
    category: "Industrial Paints",
    shortDescription:
      "Room-temperature galvanizing coat providing long-lasting anti-corrosive and chemical-resistant protection for steel and metal.",
    applications: ["Cold Galvanizing", "Structural Steel", "Anti-Corrosive Metal Coating"],
    specs: {
      "Brand": "Greenovoc",
      "Application": "Room-temperature galvanizing coat",
      "Protection": "Long-lasting anti-corrosive & chemical-resistant",
    },
    image: "/assets/product/greenovoc-galvart.png",
  },
  {
    id: "p-24",
    name: "Greenovoc INTERGRANDE",
    slug: "greenovoc-intergrande",
    brand: "Greenovoc",
    brandLogo: "/assets/brands/greenovoc.svg",
    category: "Industrial Paints",
    shortDescription:
      "Anti-bacterial, anti-microbial and anti-fungal internal coating designed for hospitals, laboratories and homes.",
    applications: ["Hospitals & Clinics", "Laboratories", "Hygienic Interior Walls"],
    specs: {
      "Brand": "Greenovoc",
      "Properties": "Anti-bacterial, anti-microbial & anti-fungal",
    },
    image: "/assets/product/greenovoc-intergrande.png",
  },
  {
    id: "p-25",
    name: "Greenovoc POLYSEAL",
    slug: "greenovoc-polyseal",
    brand: "Greenovoc",
    brandLogo: "/assets/brands/greenovoc.svg",
    category: "Industrial Paints",
    shortDescription:
      "Waterproofing sealant for cement and concrete surfaces that penetrates cracks and seals pores effectively.",
    applications: ["Concrete Waterproofing", "Crack Penetration", "Cement Surface Sealing"],
    specs: {
      "Brand": "Greenovoc",
      "Substrates": "Cement & concrete surfaces",
      "Action": "Penetrates cracks & seals pores",
    },
    image: "/assets/product/greenovoc-polyseal.png",
  },
  {
    id: "p-26",
    name: "Greenovoc SURFACOOL",
    slug: "greenovoc-surfacool",
    brand: "Greenovoc",
    brandLogo: "/assets/brands/greenovoc.svg",
    category: "Industrial Paints",
    shortDescription:
      "Heat-resistant, waterproof, UV-resistant and fire-resistant coating for metal roofs, concrete roofs and walls.",
    applications: ["Metal Roofs", "Concrete Roofs & Terraces", "Exterior Heat-Reflective Walls"],
    specs: {
      "Brand": "Greenovoc",
      "Properties": "Heat-resistant, waterproof, UV-resistant & fire-resistant",
    },
    image: "/assets/product/greenovoc-surfacool.png",
    isFeatured: true,
  },
];

export const BRANDS_LIST = [
  {
    name: "Norton",
    slug: "norton",
    logo: "/assets/brands/norton.png",
    tagline: "World-leading coated abrasives, polishing pads, and refinishing compounds.",
  },
  {
    name: "3M",
    slug: "3m",
    logo: "/assets/brands/3m.svg",
    tagline: "High-performance automotive abrasives, ceramic coats, underbody protection, and respirators.",
  },
  {
    name: "Esdee Paints",
    slug: "esdee-paints",
    logo: "/assets/brands/esdee.png",
    tagline: "Cellocoat, Superset QD, epoxy primers, industrial coatings, and PU thinners.",
  },
  {
    name: "Greenovoc",
    slug: "greenovoc",
    logo: "/assets/brands/greenovoc.svg",
    tagline: "Eco-tech anti-corrosive, galvanizing, anti-bacterial, waterproofing, and heat-resistant coatings.",
  },
];

export const CATEGORIES_LIST = [
  {
    name: "Polishing & Finishing",
    slug: "polishing-finishing",
    href: "/polishing-finishing",
    count: "5 Products",
    description: "Wool pads, rubbing compounds, finishing foam pads, polishing machines, and ceramic coats.",
  },
  {
    name: "Abrasives & Sanding",
    slug: "abrasives-sanding",
    href: "/abrasives-sanding",
    count: "6 Products",
    description: "Sanding discs, waterproof paper, Wetordry sheets, Scotch-Brite, and Cubitron abrasives.",
  },
  {
    name: "Automotive Paints",
    slug: "automotive-paints",
    href: "/automotive-paints",
    count: "3 Products",
    description: "Cellocoat automotive paints, Superset QD solid & sparkle finishes.",
  },
  {
    name: "Automotive Refinish",
    slug: "automotive-refinish",
    href: "/automotive-refinish",
    count: "2 Products",
    description: "Underbody protective coatings and Cellocoat preparatory primers.",
  },
  {
    name: "Industrial Paints",
    slug: "industrial-paints",
    href: "/industrial-paints",
    count: "8 Products",
    description: "Epoxy ZP primers, protective epoxy coatings, hammertone finishes, and Greenovoc systems.",
  },
  {
    name: "Paint Accessories",
    slug: "paint-accessories",
    href: "/paint-accessories",
    count: "2 Products",
    description: "3M cartridge respirator masks and Esdee ST-21 PU thinners.",
  },
];
