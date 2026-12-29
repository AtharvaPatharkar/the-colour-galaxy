import Link from "next/link";
import { 
  Car, 
  Factory, 
  Wrench, 
  Truck, 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Zap,
  Check,
  Palette
} from "lucide-react";
import { RotaryBufferIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

export const metadata = {
  title: "Industries We Serve | The Colour Galaxy | Pune",
  description: "Specialized paint and abrasive solutions for automotive body shops, industrial manufacturing, detailing studios, and commercial fabricators in Pune.",
};

export default function IndustriesWeServePage() {
  const industries = [
    {
      id: "automotive-refinish",
      badge: "BODYSHOP SECTOR",
      title: "Automotive Body Shops & Crash Repair",
      icon: Car,
      description: "Dedicated supplies for multi-brand collision repair centers, insurance claim body shops, and vehicle restoration workshops.",
      challenges: ["Panel-to-panel color mismatch", "Pinhole shrinkage in body filler", "Long booth baking cycles"],
      solutions: "Spectrophotometer shade matching, high-build quick-drying 2K surfacers, and fast-curing polyurethane clearcoats.",
      recommendedProducts: ["2K High-Solid Clearcoats", "Polyester Body Putties", "Norton Dry Sanding Discs", "Custom OEM Basecoats"],
      link: "/automotive-refinish"
    },
    {
      id: "industrial-manufacturing",
      badge: "MANUFACTURING",
      title: "Industrial Manufacturing & Equipment",
      icon: Factory,
      description: "Engineered protective barrier finishes for machine tool builders, industrial equipment manufacturers, and sheet metal fabricators.",
      challenges: ["Chemical & coolant exposure", "Corrosion in coastal/saline environments", "Surface abrasion during transit"],
      solutions: "Polyamide-cured epoxy primers and aliphatic polyurethane topcoats with superior UV and chemical resistance.",
      recommendedProducts: ["Epoxy Barrier Primers", "Polyurethane Enamels", "Etch Primers", "Anti-Corrosive Zinc Phosphate"],
      link: "/industrial-paints"
    },
    {
      id: "detailing-studios",
      badge: "DETAILING",
      title: "Automotive Detailing & Ceramic Studios",
      icon: RotaryBufferIcon,
      description: "High-tier consumables for paint correction studios, ceramic coating applicators, and high-end automotive grooming salons.",
      challenges: ["Micro-swirls and holograms on dark paint", "Excessive compounding dust", "Clearcoat haze"],
      solutions: "3M Perfect-It 1-Step compounding liquids, swirl-eliminating glazes, and waffle foam pads.",
      recommendedProducts: ["3M Fast Cut Compounds", "Microfibre Buffing Cloths", "Dual-Action Waffle Pads", "Surface Prep Clays"],
      link: "/polishing-finishing"
    },
    {
      id: "garages-workshops",
      badge: "FLEET & GARAGE",
      title: "Commercial Workshops & Fleet Operators",
      icon: Wrench,
      description: "Routine maintenance and paint touch-up supplies for state transport buses, commercial fleets, and general auto repair garages.",
      challenges: ["Tight maintenance turnarounds", "Consistent color formulation for fleets", "Budget bulk consumables"],
      solutions: "Pre-batched fleet shade formulations, bulk carton abrasive discs, and volume trade discount tiers.",
      recommendedProducts: ["Commercial Enamels", "Fast-Drying Primers", "Masking Tapes", "Mixing Cups & Strainers"],
      link: "/products"
    },
    {
      id: "contractors-fabricators",
      badge: "INFRASTRUCTURE",
      title: "Structural Fabricators & Contractors",
      icon: Building2,
      description: "Protective coating supply for PEB (Pre-Engineered Building) manufacturers, steel structures, pipelines, and storage tanks.",
      challenges: ["Long-term weathering", "Moisture barrier longevity", "DFT (Dry Film Thickness) compliance"],
      solutions: "Heavy-build high-solids industrial primers and high-durability external protective coats.",
      recommendedProducts: ["Greenovoc CORRONIL", "Zinc Chromate Primers", "Polyurethane Structural Finishes"],
      link: "/industrial-paints"
    },
    {
      id: "paint-dealers-distributors",
      badge: "WHOLESALE",
      title: "Dealers, Sub-Stockists & Retail Counters",
      icon: Truck,
      description: "Wholesale consignment and stock supply for regional paint merchants across Pune, Pimpri-Chinchwad, and Western Maharashtra.",
      challenges: ["Stock availability in peak season", "Reliable delivery schedules", "Original brand certifications"],
      solutions: "Direct wholesale pricing, ready warehouse stock in Pimpri, and complete batch documentation.",
      recommendedProducts: ["Carton Sanding Discs", "2K Clearcoat Cases", "3M Detailing Pastes", "Thinner Drums"],
      link: "/request-a-quote"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <SubpageHero
        eyebrow="Sector-Specific Solutions · Commercial Supply · Batch Pricing"
        title="Industries"
        highlight="We Serve"
        description="Supplying specialized coatings, precision abrasives, and refinishing consumables tailored to the exact performance demands of bodyshops, factories, and detailing studios in Pune."
        breadcrumb={[{"label":"Industries We Serve"}]}
      />

      {/* Main Grid: Interactive 3D Sector Cards (Fully Clickable) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Industrial Services Highlights */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] font-bold text-[#532C8C] tracking-[0.18em] uppercase block">
              Industrial Services
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D0E14] tracking-tight">
              Our Industrial Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Car,
                accent: "#F36F21",
                bg: "bg-[#FFF6F0]",
                text: "We specialize in automotive and industrial refinish paints, including polyurethane for denting and painting.",
              },
              {
                icon: Palette,
                accent: "#532C8C",
                bg: "bg-[#F5F0FC]",
                text: "We also provide skilled services and color matching for over 90,000 shades.",
              },
              {
                icon: ShieldCheck,
                accent: "#0077C0",
                bg: "bg-[#EFF8FF]",
                text: "We are authorised dealers and also offer products from leading brands covering RAL and PANTONE colors to quick-drying and floor-coating paints.",
              },
            ].map((service, idx) => {
              const ServiceIcon = service.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#E6E4DF] shadow-[0_4px_20px_-10px_rgba(13,14,20,0.08)] overflow-hidden flex flex-col"
                >
                  <div
                    className="h-1 w-full"
                    style={{ backgroundColor: service.accent }}
                  />
                  <div className="p-6 space-y-4">
                    <div
                      className={`w-11 h-11 rounded-xl ${service.bg} flex items-center justify-center`}
                      style={{ color: service.accent }}
                    >
                      <ServiceIcon className="w-5 h-5" />
                    </div>
                    <p className="text-sm text-[#272935] leading-relaxed font-medium">
                      {service.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <Link
                key={ind.id}
                href={ind.link}
                className="block h-full cursor-pointer focus:outline-none"
              >
                <InteractiveTiltCard delayIndex={idx} className="h-full">
                  <div className="space-y-4">
                    {/* Top Header Badge & Icon */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold tracking-wider group-hover:bg-[#F5F0FC] group-hover:text-[#532C8C] transition-colors">
                        {ind.badge}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#532C8C] group-hover:scale-110 group-hover:bg-[#F5F0FC] transition-all duration-300">
                        <Icon className="w-5 h-5 text-[#532C8C]" />
                      </div>
                    </div>

                    <h2 className="text-xl font-extrabold text-[#0D0E14] group-hover:text-[#532C8C] transition-colors tracking-tight">
                      {ind.title}
                    </h2>

                    <p className="text-xs text-gray-600 leading-relaxed font-normal">
                      {ind.description}
                    </p>

                    {/* Typical Challenges & Solutions */}
                    <div className="pt-3 border-t border-slate-100 space-y-3">
                      <div>
                        <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block mb-1.5">
                          Key Challenges Addressed:
                        </span>
                        <ul className="space-y-1 text-xs text-slate-500">
                          {ind.challenges.map((c, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#532C8C] shrink-0" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                        <span className="text-[10px] font-bold text-[#F36F21] uppercase tracking-wider block mb-0.5">
                          Our Engineered Solution:
                        </span>
                        <p className="text-slate-600 text-[11px] leading-relaxed">
                          {ind.solutions}
                        </p>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                          Recommended Lines:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {ind.recommendedProducts.map((p, i) => (
                            <span
                              key={i}
                              className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 group-hover:border-emerald-300 transition-colors"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 mt-6 border-t border-slate-100">
                    <div className="w-full py-3 px-4 rounded-xl bg-[#F36F21] group-hover:bg-[#532C8C] text-[#532C8C] group-hover:text-white font-bold text-xs uppercase tracking-wider text-center block transition-all shadow-sm flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-600/20">
                      <span>Explore {ind.title.split('&')[0].trim()}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </InteractiveTiltCard>
              </Link>
            );
          })}
        </div>

        {/* CTA Banner with Gradient Accent */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#F36F21] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#532C8C] shadow-2xl relative overflow-hidden group hover:border-sky-400 transition-colors">
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 relative z-10 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Looking for a Dedicated Industry Supply Contract?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              We provide fixed contract rates, weekly buffer deliveries, and specialized TDS documentation for manufacturing and repair enterprises across Pune.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="px-7 py-3.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-600/20 shrink-0 relative z-10"
          >
            Request Industry Quotation
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
