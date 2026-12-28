import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, ShieldCheck, CheckCircle2, Award, Star, ExternalLink, Check } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { BRANDS_LIST, INITIAL_PRODUCTS } from "@/data/catalogue";
import {
  STRUCTURED_BRAND_PAGES,
  getStructuredBrandProductCount,
} from "@/data/brand-pages";

export const metadata = {
  title: "Brand Directory | The Colour Galaxy | Pune",
  description:
    "Explore genuine paint, abrasive, and detailing products from 3M, Norton, Esdee Paints, Greenovoc, Asian Paints, PPG Asian Paints, Asian Paints PPG, and Sigma.",
};

export default function BrandsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text & Glow */}
      <SubpageHero
        eyebrow="Authorized Principals · Direct OEM Tier · 100% Genuine"
        title="Our Brand"
        highlight="Portfolio"
        description="We partner with global and domestic market leaders to deliver 100% original automotive refinish systems, heavy-duty industrial coatings, and precision surface sanding abrasives."
        breadcrumb={[{"label":"Brands"}]}
      />

      {/* Main Brands Grid: Entire Card is Clickable to Detail Page */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRANDS_LIST.map((brand, idx) => {
            const count = INITIAL_PRODUCTS.filter((p) => p.brand.toLowerCase() === brand.name.toLowerCase()).length;
            return (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="block h-full cursor-pointer focus:outline-none"
              >
                <InteractiveTiltCard delayIndex={idx} className="h-full">
                  <div>
                    {/* Top Badge & Verified Mark */}
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold tracking-wider group-hover:bg-[#F5F0FC] group-hover:text-[#532C8C] transition-colors">
                        AUTHORIZED PARTNER
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F36F21]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#532C8C]" /> Genuine
                      </span>
                    </div>

                    {/* Brand Visual Logo Showcase */}
                    <div className="w-full h-24 relative flex items-center justify-center p-3 mb-4 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-[#F5F0FC]/40 group-hover:border-[#532C8C]/20/50 transition-all duration-300">
                      <Image
                        src={brand.logo}
                        alt={`${brand.name} Official Logo`}
                        width={170}
                        height={65}
                        className="object-contain max-h-16 w-auto group-hover:scale-110 transition-transform duration-300 drop-shadow-sm"
                      />
                    </div>

                    <h2 className="text-xl font-extrabold text-[#0D0E14] group-hover:text-[#532C8C] transition-colors tracking-tight">
                      {brand.name}
                    </h2>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                      {brand.tagline}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-slate-100 space-y-3">
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span className="font-medium text-slate-500">Catalogue Availability:</span>
                      <strong className="text-black font-extrabold">
                        {count > 0 ? `${count} Active Formulations` : "Complete Range Stocked"}
                      </strong>
                    </div>

                    <div className="w-full py-3 px-4 rounded-xl bg-[#F36F21] group-hover:bg-[#532C8C] text-[#532C8C] group-hover:text-white font-bold text-xs uppercase tracking-wider text-center block transition-all shadow-sm flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-600/20">
                      <span>View {brand.name} Detail &amp; Products</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </InteractiveTiltCard>
              </Link>
            );
          })}

          <Link
            href="/brands/asian-paints"
            className="block h-full cursor-pointer focus:outline-none"
          >
            <InteractiveTiltCard delayIndex={BRANDS_LIST.length} className="h-full">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold tracking-wider group-hover:bg-[#F5F0FC] group-hover:text-[#532C8C] transition-colors">
                    AUTHORIZED PARTNER
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F36F21]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#532C8C]" /> Genuine
                  </span>
                </div>

                <div className="w-full h-24 relative flex items-center justify-center p-3 mb-4 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-[#F5F0FC]/40 group-hover:border-[#532C8C]/20/50 transition-all duration-300">
                  <Image
                    src="/assets/brands/asian-paints.png"
                    alt="Asian Paints Official Logo"
                    width={180}
                    height={156}
                    unoptimized
                    className="object-contain max-h-16 w-auto group-hover:scale-110 transition-transform duration-300 drop-shadow-sm"
                  />
                </div>

                <h2 className="text-xl font-extrabold text-[#0D0E14] group-hover:text-[#532C8C] transition-colors tracking-tight">
                  Asian Paints
                </h2>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                  Automotive refinish, industrial, and protective coating divisions including PPG Asian Paints, Asian Paints PPG, and Sigma.
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-slate-100 space-y-3">
                <div className="flex justify-between items-center text-xs text-gray-600">
                  <span className="font-medium text-slate-500">Catalogue Availability:</span>
                  <strong className="text-black font-extrabold">
                    {STRUCTURED_BRAND_PAGES.length} Product Ranges
                  </strong>
                </div>

                <div className="w-full py-3 px-4 rounded-xl bg-[#F36F21] group-hover:bg-[#532C8C] text-[#532C8C] group-hover:text-white font-bold text-xs uppercase tracking-wider text-center block transition-all shadow-sm flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-600/20">
                  <span>View Asian Paints Detail &amp; Products</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </InteractiveTiltCard>
          </Link>

          {STRUCTURED_BRAND_PAGES.map((brand, idx) => {
            const count = getStructuredBrandProductCount(brand);
            return (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="block h-full cursor-pointer focus:outline-none"
              >
                <InteractiveTiltCard
                  delayIndex={BRANDS_LIST.length + 1 + idx}
                  className="h-full"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 gap-2">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold tracking-wider group-hover:bg-[#F5F0FC] group-hover:text-[#532C8C] transition-colors truncate">
                        {brand.displayBadge
                          ? "SUB-BRAND · ASIAN PAINTS PPG"
                          : "AUTHORIZED PARTNER"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#F36F21] shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#532C8C]" />{" "}
                        Genuine
                      </span>
                    </div>

                    <div className="w-full h-24 relative flex items-center justify-center p-3 mb-4 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-[#F5F0FC]/40 group-hover:border-[#532C8C]/20/50 transition-all duration-300">
                      <Image
                        src={brand.logo}
                        alt={`${brand.name} Logo`}
                        width={220}
                        height={60}
                        unoptimized
                        className="object-contain max-h-16 w-auto group-hover:scale-110 transition-transform duration-300 drop-shadow-sm"
                      />
                    </div>

                    <h2 className="text-xl font-extrabold text-[#0D0E14] group-hover:text-[#532C8C] transition-colors tracking-tight">
                      {brand.name}
                    </h2>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                      {brand.tagline}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-slate-100 space-y-3">
                    <div className="flex justify-between items-center text-xs text-gray-600">
                      <span className="font-medium text-slate-500">
                        Catalogue Availability:
                      </span>
                      <strong className="text-black font-extrabold">
                        {count} {count === 1 ? "Product" : "Products"} ·{" "}
                        {brand.categories.length}{" "}
                        {brand.categories.length === 1
                          ? "Category"
                          : "Categories"}
                      </strong>
                    </div>

                    <div className="w-full py-3 px-4 rounded-xl bg-[#F36F21] group-hover:bg-[#532C8C] text-[#532C8C] group-hover:text-white font-bold text-xs uppercase tracking-wider text-center block transition-all shadow-sm flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-blue-600/20">
                      <span>View {brand.name} Detail &amp; Products</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </div>
                </InteractiveTiltCard>
              </Link>
            );
          })}
        </div>

        {/* Verification Note (Document 02 & Document 04 Compliance) */}
        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-xs text-gray-600 space-y-3 relative overflow-hidden">
          <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
            <ShieldCheck className="w-5 h-5 text-[#532C8C]" />
            Brand Authenticity, Factory Seal &amp; Direct Traceability
          </div>
          <p className="leading-relaxed">
            The Colour Galaxy guarantees authentic supplies. All brand names, logos, and trademarks (3M, Norton Saint-Gobain, Esdee Paints, Greenovoc, Asian Paints, PPG Asian Paints, Asian Paints PPG, Sigma) are properties of their respective manufacturers. Product availability and batch integrity certificates are verified directly for every commercial dispatch in Pimpri-Chinchwad &amp; Pune.
          </p>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
