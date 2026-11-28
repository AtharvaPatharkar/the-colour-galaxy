import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, ShieldCheck, CheckCircle2, Award, Sparkles, Star, ExternalLink, Check } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { BRANDS_LIST, INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Brand Directory | The Colour Galaxy | Pune",
  description: "Explore genuine paint, abrasive, and detailing products from 3M, Norton, Esdee Paints, Jotun, and Asian Paints.",
};

export default function BrandsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text & Glow */}
      <section className="bg-fluid-banner text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[#10B981] font-semibold">Brands</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Award className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Authorized Principals · Direct OEM Tier · 100% Genuine
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Our Brand <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 animate-text-shimmer">Portfolio</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
            We partner with global and domestic market leaders to deliver 100% original automotive refinish systems, heavy-duty industrial coatings, and precision surface sanding abrasives.
          </p>
        </div>
      </section>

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
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold tracking-wider group-hover:bg-emerald-100 group-hover:text-emerald-800 transition-colors">
                        AUTHORIZED PARTNER
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" /> Genuine
                      </span>
                    </div>

                    {/* Brand Visual Logo Showcase */}
                    <div className="w-full h-24 relative flex items-center justify-center p-3 mb-4 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-emerald-50/40 group-hover:border-emerald-200/50 transition-all duration-300">
                      <Image
                        src={brand.logo}
                        alt={`${brand.name} Official Logo`}
                        width={170}
                        height={65}
                        className="object-contain max-h-16 w-auto group-hover:scale-110 transition-transform duration-300 drop-shadow-sm"
                      />
                    </div>

                    <h2 className="text-xl font-extrabold text-[#111111] group-hover:text-[#10B981] transition-colors tracking-tight">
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

                    <div className="w-full py-3 px-4 rounded-xl bg-[#0F172A] group-hover:bg-[#10B981] text-[#10B981] group-hover:text-black font-bold text-xs uppercase tracking-wider text-center block transition-all shadow-sm flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-emerald-500/20">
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
            <ShieldCheck className="w-5 h-5 text-[#10B981]" />
            Brand Authenticity, Factory Seal &amp; Direct Traceability
          </div>
          <p className="leading-relaxed">
            The Colour Galaxy guarantees authentic supplies. All brand names, logos, and trademarks (3M, Norton Saint-Gobain, Esdee Paints, Jotun, Asian Paints PPG) are properties of their respective manufacturers. Product availability and batch integrity certificates are verified directly for every commercial dispatch in Pimpri-Chinchwad &amp; Pune.
          </p>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
