import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Layers } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { BrandSplashIntro } from "@/components/brands/BrandSplashIntro";
import {
  STRUCTURED_BRAND_PAGES,
  getStructuredBrandProductCount,
} from "@/data/brand-pages";

export const metadata = {
  title: "Asian Paints | Brand Portfolio | The Colour Galaxy | Pune",
  description:
    "Explore Asian Paints product divisions supplied by The Colour Galaxy in Pune, including PPG Asian Paints, Asian Paints PPG, and Sigma protective coatings.",
};

export default function AsianPaintsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <BrandSplashIntro
        name="Asian Paints"
        logo="/assets/brands/asian-paints.png"
      />
      <TopContactBar />
      <Header />

      <SubpageHero
        eyebrow="Authorized Brand Portfolio"
        title="Asian Paints"
        highlight="Products & Divisions"
        description="Explore our Asian Paints automotive refinish, industrial, and protective coating divisions available for commercial and workshop supply in Pimpri-Chinchwad, Pune."
        breadcrumb={[
          { label: "Brands", href: "/brands" },
          { label: "Asian Paints" },
        ]}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-12">
        <Link
          href="/brands"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Brand Directory
        </Link>

        {/* Brand Header */}
        <div className="pb-8 border-b border-neutral-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-56 h-20 rounded-xl bg-white border border-[#E6E4DF] px-4 py-3 relative flex items-center justify-center shrink-0 shadow-sm">
              <Image
                src="/assets/brands/asian-paints.png"
                alt="Asian Paints Logo"
                width={180}
                height={156}
                unoptimized
                className="object-contain max-h-14 w-auto"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#E1251B]">
                Asian Paints
              </h2>
              <p className="text-sm text-neutral-600 mt-1 max-w-2xl leading-relaxed">
                Automotive refinish, PU &amp; epoxy systems, industrial primers, and premium protective coatings supplied through PPG Asian Paints, Asian Paints PPG, and Sigma.
              </p>
            </div>
          </div>

          <Link
            href="/request-a-quote?brand=Asian%20Paints"
            className="px-6 py-3 rounded-lg bg-[#E1251B] text-white font-semibold text-xs uppercase tracking-wider transition shrink-0 inline-flex items-center gap-2 hover:opacity-90 shadow-sm"
          >
            <span>Request Asian Paints Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Divisions Grid */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E6E4DF]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#E1251B] text-white flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0D0E14] tracking-tight">
                Available Asian Paints Product Ranges
              </h3>
            </div>
            <span className="text-xs font-mono text-[#525563]">
              {STRUCTURED_BRAND_PAGES.length} ranges · Enquiry only
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STRUCTURED_BRAND_PAGES.map((division) => {
              const productCount = getStructuredBrandProductCount(division);
              return (
                <Link
                  key={division.slug}
                  href={`/brands/${division.slug}`}
                  className="group rounded-2xl bg-white border border-[#E6E4DF] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div
                    className="h-1 w-full"
                    style={{ backgroundColor: division.accentColor }}
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="w-full h-20 rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center justify-center">
                        <Image
                          src={division.logo}
                          alt={`${division.name} Logo`}
                          width={210}
                          height={56}
                          unoptimized
                          style={{ width: "auto", height: "auto" }}
                          className="object-contain max-h-14 max-w-full group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {division.displayBadge && (
                        <span
                          className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-white"
                          style={{ backgroundColor: division.secondaryColor }}
                        >
                          {division.displayBadge}
                        </span>
                      )}

                      <h4
                        className="font-display text-xl font-extrabold tracking-tight"
                        style={{ color: division.accentColor }}
                      >
                        {division.name}
                      </h4>
                      <p className="text-xs text-[#525563] leading-relaxed">
                        {division.tagline}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#F0F0F0] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-[#525563]">
                        {division.categories.length}{" "}
                        {division.categories.length === 1
                          ? "Category"
                          : "Categories"}{" "}
                        · {productCount}{" "}
                        {productCount === 1 ? "Product" : "Products"}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider"
                        style={{ color: division.accentColor }}
                      >
                        <span>View</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quotation Strip */}
        <div className="pt-10 border-t border-neutral-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0D0E14]">
              <ShieldCheck className="w-4 h-4 text-[#E1251B]" />
              <span>Genuine Asian Paints Supply · Pune &amp; Pimpri-Chinchwad</span>
            </div>
            <p className="text-xs text-neutral-600">
              No public prices. Submit your product list or batch requirement for official trade pricing.
            </p>
          </div>
          <Link
            href="/request-a-quote?brand=Asian%20Paints"
            className="px-6 py-3 rounded-lg bg-[#E1251B] text-white font-semibold text-xs uppercase tracking-wider transition shrink-0 hover:opacity-90"
          >
            Request Asian Paints Quotation
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
