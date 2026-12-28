export interface BrandProductEntry {
  name: string;
  subtitle?: string;
  categoryLabel?: string;
  application?: string;
  description?: string;
  priorityBadge?: string;
}

export interface BrandCategorySection {
  id: string;
  title: string;
  products: BrandProductEntry[];
}

export interface StructuredBrandData {
  slug: string;
  name: string;
  displayBadge?: string;
  logo: string;
  splashLogo?: string;
  accentColor: string;
  secondaryColor: string;
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  tagline: string;
  hierarchyPath: string[];
  parentBrand?: {
    name: string;
    slug: string;
    note: string;
  };
  subBrand?: {
    name: string;
    slug: string;
    note: string;
  };
  categories: BrandCategorySection[];
}

export const STRUCTURED_BRAND_PAGES: StructuredBrandData[] = [
  {
    slug: "ppg-asian-paints",
    name: "PPG Asian Paints",
    logo: "/assets/brands/ppg-asian-paints.svg",
    splashLogo: "/assets/brands/asian-paints-ppg.png",
    accentColor: "#0072CE",
    secondaryColor: "#F36F21",
    heroEyebrow: "Authorized Brand Portfolio · Automotive / Industrial",
    heroTitle: "PPG Asian Paints",
    heroHighlight: "Automotive & Industrial Systems",
    tagline:
      "Automotive refinish, 2K car paint systems, PU coatings for automotive and commercial fleets, supporting products, and quick-drying industrial paints.",
    hierarchyPath: [
      "PPG Asian Paints",
      "Automotive / Industrial",
      "Category",
      "Products",
    ],
    categories: [
      {
        id: "automotive-refinish",
        title: "Automotive Refinish",
        products: [
          {
            name: "Autocolour 2K Paint",
            subtitle: "2K Automotive Paint (Autocolour)",
            categoryLabel: "Premium Automotive Refinish",
            application: "Cars only",
            description:
              "Premium-quality 2K automotive paint system for car refinishing.",
            priorityBadge: "High Priority",
          },
        ],
      },
      {
        id: "pu-paint-automotive-commercial",
        title: "PU Paint – Automotive & Commercial",
        products: [
          {
            name: "Bilux PU Paint",
            application: "Cars and two-wheelers.",
          },
          {
            name: "BLX Metallic Paint",
            application: "Cars and two-wheelers.",
          },
          {
            name: "BLX PU Paint",
            application:
              "Commercial vehicles, buses, electric vehicles, ships, containers, company machinery, JCBs and cranes.",
          },
        ],
      },
      {
        id: "pu-supporting-products",
        title: "PU Supporting Products",
        products: [
          { name: "BLX PU Primer" },
          { name: "PU Thinner" },
          { name: "PU Hardener" },
        ],
      },
      {
        id: "industrial-paints",
        title: "Industrial Paints",
        products: [
          {
            name: "ASPA QD Paints",
            description: "Quick-drying industrial paints.",
          },
        ],
      },
      {
        id: "other-automotive-products",
        title: "Other Automotive Products",
        products: [{ name: "Deltron" }],
      },
    ],
  },
  {
    slug: "asian-paints-ppg",
    name: "Asian Paints PPG",
    logo: "/assets/brands/asian-paints-ppg.png",
    splashLogo: "/assets/brands/asian-paints-ppg.png",
    accentColor: "#E1251B",
    secondaryColor: "#0072CE",
    heroEyebrow: "Authorized Brand Portfolio · Protective Coatings",
    heroTitle: "Asian Paints PPG",
    heroHighlight: "Protective Coatings",
    tagline:
      "Polyurethane (PU) coatings, epoxy systems, thinners, and anti-corrosive primers engineered for industrial and protective applications.",
    hierarchyPath: [
      "Asian Paints PPG",
      "Protective Coatings",
      "Category",
      "Products",
    ],
    subBrand: {
      name: "Sigma",
      slug: "sigma",
      note: "Explore Sigma — a sub-brand under Asian Paints PPG offering premium protective PU and epoxy coatings.",
    },
    categories: [
      {
        id: "polyurethane-pu-coatings",
        title: "Polyurethane (PU) Coatings",
        products: [
          { name: "Apco Thane 674", subtitle: "PU Paint" },
          { name: "PU Thinner 213", subtitle: "PU Thinner" },
        ],
      },
      {
        id: "epoxy-coatings",
        title: "Epoxy Coatings",
        products: [
          { name: "Epoxy Paint" },
          { name: "Epoxy MIO" },
          { name: "Epoxy ZP Primer Grey" },
          { name: "Epoxy Thinner 141" },
        ],
      },
      {
        id: "primers-protective-coatings",
        title: "Primers & Protective Coatings",
        products: [
          { name: "Apcomin Alkyd Primer Grey" },
          { name: "Zinc Silicate Primer" },
          { name: "Rusto Cap" },
        ],
      },
    ],
  },
  {
    slug: "sigma",
    name: "Sigma",
    displayBadge: "Sub-brand under Asian Paints PPG",
    logo: "/assets/brands/sigma.png",
    splashLogo: "/assets/brands/sigma.png",
    accentColor: "#0B3B6E",
    secondaryColor: "#0072CE",
    heroEyebrow: "Sub-brand under Asian Paints PPG · Premium Protective Coatings",
    heroTitle: "Sigma",
    heroHighlight: "Premium Protective Coatings",
    tagline:
      "Sub-brand under Asian Paints PPG supplying high-performance PU and epoxy protective coating systems.",
    hierarchyPath: [
      "Sigma",
      "Premium Protective Coatings",
      "Category",
      "Products",
    ],
    parentBrand: {
      name: "Asian Paints PPG",
      slug: "asian-paints-ppg",
      note: "Sigma is a sub-brand under Asian Paints PPG. View the full Asian Paints PPG protective coatings range.",
    },
    categories: [
      {
        id: "pu-coatings",
        title: "PU Coatings",
        products: [{ name: "Sigma 550 PU Paint" }],
      },
      {
        id: "epoxy-coatings",
        title: "Epoxy Coatings",
        products: [{ name: "Sigma Epoxy MIO" }],
      },
    ],
  },
];

export function getStructuredBrand(slug: string): StructuredBrandData {
  const found = STRUCTURED_BRAND_PAGES.find((b) => b.slug === slug);
  if (!found) {
    throw new Error(`Unknown structured brand slug: ${slug}`);
  }
  return found;
}

export function getStructuredBrandProductCount(
  brand: StructuredBrandData
): number {
  return brand.categories.reduce((sum, cat) => sum + cat.products.length, 0);
}
