"use client";

import { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ChevronRight, 
  ArrowLeft, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink,
  Layers,
  Sparkles,
  Wrench,
  Award,
  Factory,
  Globe2,
  Cpu
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { BRANDS_LIST, INITIAL_PRODUCTS } from "@/data/catalogue";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export default function BrandDetailPage({ params }: BrandPageProps) {
  const resolvedParams = use(params);
  const brand = BRANDS_LIST.find((b) => b.slug === resolvedParams.slug);

  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Show brand name and logo first in a sleek intro animation, then gracefully dismiss
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [resolvedParams.slug]);

  if (!brand) {
    notFound();
  }

  // Filter products by matching brand name
  const brandProducts = INITIAL_PRODUCTS.filter(
    (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      {/* Brand Intro Splash Animation: Opens big brand icon and name only */}
      {showSplash && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050B14] animate-brand-splash pointer-events-none">
          <div className="flex flex-col items-center justify-center text-center px-6 animate-brand-logo-pop">
            <div className="w-56 h-36 sm:w-72 sm:h-44 relative flex items-center justify-center bg-white rounded-3xl p-6 shadow-2xl mb-6">
              <Image
                src={brand.logo}
                alt={`${brand.name} Logo`}
                width={260}
                height={120}
                className="object-contain max-h-28 sm:max-h-32 w-auto"
                priority
              />
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              {brand.name}
            </h1>
          </div>
        </div>
      )}

      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <section className="bg-fluid-banner text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <Link href="/brands" className="hover:text-[#10B981] transition">Brands</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[#10B981] font-semibold">{brand.name}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Award className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Official Certified Portfolio &middot; Authorized Tier
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {brand.name} <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 animate-text-shimmer">Products &amp; Solutions</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
            {brand.tagline}. Discover genuine products with full manufacturer specifications, technical data sheets, and quotation-based trade pricing.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-12">
        <Link
          href="/brands"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Brand Directory
        </Link>

        {/* Brand Information Box with Floating Elevation */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-50/90 border border-slate-200/90 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden group hover:shadow-xl hover:border-emerald-500/40 transition-all duration-350">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center gap-6 relative z-10">
            <div className="w-28 h-20 relative flex items-center justify-center bg-white p-3 rounded-2xl shrink-0 shadow-sm border border-slate-200/80 group-hover:scale-105 transition-transform duration-300">
              <Image
                src={brand.logo}
                alt={`${brand.name} Logo`}
                width={130}
                height={55}
                className="object-contain max-h-14 w-auto"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight">{brand.name}</h2>
                {brand.slug === "3m" && (
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-red-100 text-red-700 px-3 py-0.5 rounded-full border border-red-200 shadow-xs">
                    3M India Partner Supply
                  </span>
                )}
                {brand.slug === "asian-paints" && (
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-orange-100 text-orange-800 px-3 py-0.5 rounded-full border border-orange-200 shadow-xs">
                    Industrial &amp; Architectural Supply
                  </span>
                )}
                {brand.slug === "norton" && (
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-sky-100 text-sky-800 px-3 py-0.5 rounded-full border border-sky-200 shadow-xs">
                    Saint-Gobain Abrasives Supply
                  </span>
                )}
                {brand.slug === "esdee-paints" && (
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-3 py-0.5 rounded-full border border-amber-200 shadow-xs">
                    Automotive 2K &amp; Refinish Specialist
                  </span>
                )}
                {brand.slug === "jotun" && (
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-900 px-3 py-0.5 rounded-full border border-blue-200 shadow-xs">
                    Norwegian Protective &amp; Marine Coatings
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-normal">{brand.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {brand.slug === "3m" && (
              <a
                href="https://www.3mindia.in/3M/en_IN/company-in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-red-600 bg-white px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                <span>3M India Official</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {brand.slug === "asian-paints" && (
              <a
                href="https://www.asianpaints.com/products.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-orange-600 bg-white px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                <span>Asian Paints Official Catalogue</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {brand.slug === "norton" && (
              <a
                href="https://www.nortonabrasives.com/en-in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-sky-600 bg-white px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                <span>Norton Abrasives India Official</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {brand.slug === "esdee-paints" && (
              <a
                href="https://esdeepaints.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-amber-600 bg-white px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                <span>Esdee Paints Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {brand.slug === "jotun" && (
              <a
                href="https://www.jotun.com/in-en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-blue-700 bg-white px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                <span>Jotun India Official</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-800 bg-white px-4 py-2 rounded-lg shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              100% Genuine Certified Stock
            </div>
          </div>
        </div>

        {/* 1. 3M Detailed Profile Section */}
        {brand.slug === "3m" && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 p-8 rounded-2xl bg-gradient-to-br from-[#0c1626] via-[#101e33] to-[#162740] text-white shadow-xl space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-extrabold uppercase tracking-wider">
                  Science. Applied to Life.™
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  About 3M India & Global Innovation Heritage
                </h3>

                <p className="text-sm text-gray-200 leading-relaxed">
                  Established in 1987 with corporate headquarters in Bengaluru and advanced manufacturing facilities in Pune (Ranjangaon / Pimpri-Chinchwad) and Ahmedabad, <strong>3M India Limited</strong> is a publicly listed technology enterprise that translates foundational material science into breakthrough automotive refinish, collision repair, and industrial solutions.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  As an authorized distributor and verified supply partner in Pune and Pimpri-Chinchwad, <strong>The Colour Galaxy</strong> provides bodyshops, OEM tier-suppliers, and detailing artisans with direct factory-authenticated 3M automotive aftermarket systems—guaranteeing peak productivity, reduced cycle times, and flawless finish consistency.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Founded in India</span>
                    <strong className="text-white text-base">1987</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Pune Operations</span>
                    <strong className="text-[#34D399] text-base">Local Facility</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Core Strength</span>
                    <strong className="text-white text-base">Material Science</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Stock Integrity</span>
                    <strong className="text-emerald-400 text-base">100% Original</strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 p-8 rounded-2xl bg-[#F9F9F9] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-wider block">
                    Manufacturing Excellence
                  </span>
                  <h4 className="text-lg font-extrabold text-[#111111] mt-1">
                    3M India Capabilities
                  </h4>
                  <ul className="mt-4 space-y-3 text-xs text-gray-600">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>State-of-the-Art Pune Plants:</strong> Dedicated regional production and rapid industrial conversion.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Customer Innovation Centers:</strong> Bengaluru & Gurgaon R&D centers tailoring solutions for Indian climate conditions.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Stringent Quality Standards:</strong> Complete batch traceability and zero-defect quality control.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm text-xs text-gray-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="font-bold text-black mb-1">Commercial Wholesale Supply</div>
                  Available in full master cartons, rolls, and complete refinish kits with GST billing for bodyshops across Maharashtra.
                </div>
              </div>
            </div>

            {/* Core 3M Technologies Grid - Minimal Borderless Text-Only Presentation */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-widest block">
                  Proprietary Technology Platforms
                </span>
                <h3 className="text-2xl font-extrabold text-[#111111] mt-1">
                  Key 3M Automotive & Industrial Systems Available at The Colour Galaxy
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl">
                  Explore 3M’s patented flagship technologies trusted by leading vehicle manufacturers, Formula 1 race teams, and premier collision centers worldwide.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* 1. Cubitron II */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-red-600 block">
                    SYSTEM 01
                  </span>
                  <h4 className="font-bold text-base text-[#111111]">
                    3M™ Cubitron™ II Abrasives
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Featuring patented triangular <strong>Precision-Shaped Grains (PSG)</strong> that continuously fracture into sharp edges. Slices through metal and body filler 30% to 50% faster, running cooler and lasting twice as long.
                  </p>
                  <div className="text-[11px] font-semibold text-red-700">
                    Hookit™ 737U Clean Sanding Discs & Sheets
                  </div>
                </div>

                {/* 2. Perfect-It */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-[#10B981] block">
                    SYSTEM 02
                  </span>
                  <h4 className="font-bold text-base text-[#111111]">
                    3M™ Perfect-It™ 1-Step & EX
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    The industry benchmark for paint defect removal. Efficiently eradicates P1500–P3000 fine sanding scratches, holograms, and swirl marks to produce showroom gloss on modern clearcoats without burn-through.
                  </p>
                  <div className="text-[11px] font-semibold text-[#059669]">
                    Fast Cut Compounds, Waffle Foam Pads, Ultrafine Glaze
                  </div>
                </div>

                {/* 3. PPS Series 2.0 */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-blue-600 block">
                    SYSTEM 03
                  </span>
                  <h4 className="font-bold text-base text-[#111111]">
                    3M™ PPS™ Series 2.0
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Closed disposable spray cup system with quarter-turn locking collars, built-in full-diameter filters (125µ/200µ), and universal gun adapters. Eliminates mixing contamination and cuts solvent cleaning waste by 70%.
                  </p>
                  <div className="text-[11px] font-semibold text-blue-700">
                    Disposable Lids & Liners, Hard Cups, Adapters
                  </div>
                </div>

                {/* 4. VHB & Acrylic Plus Tapes */}
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-emerald-600 block">
                    SYSTEM 04
                  </span>
                  <h4 className="font-bold text-base text-[#111111]">
                    3M™ VHB™ & Acrylic Foam Tapes
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    High-strength viscoelastic acrylic foam tapes delivering permanent, structural bonding that withstands vibration, thermal expansion, moisture, and road stresses. OEM standard for badges, spoilers, and exterior trim.
                  </p>
                  <div className="text-[11px] font-semibold text-emerald-700">
                    Acrylic Plus 4229P, 5344 & VHB Structural Series
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

{/* 2. Asian Paints Detailed Profile Section */}
        {brand.slug === "asian-paints" && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 p-8 rounded-2xl bg-gradient-to-br from-[#1c120c] via-[#2a1a12] to-[#3d2314] text-white shadow-xl space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-600/25 border border-orange-500/40 text-orange-400 text-xs font-extrabold uppercase tracking-wider">
                  India’s Largest Paint & Protective Finishes Corporation
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  About Asian Paints & Asian Paints PPG Industrial Systems
                </h3>

                <p className="text-sm text-gray-200 leading-relaxed">
                  Founded in 1942, <strong>Asian Paints Limited</strong> is India&apos;s leading paint company and ranked among the top decorative and coatings enterprises globally. Beyond world-renowned architectural emulsions, its high-performance industrial division—powered by <strong>Asian Paints PPG</strong> (a joint venture with global giant PPG Industries)—delivers state-of-the-art protective coatings, marine finishes, floor coatings, and OEM automotive refinish systems.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  Serving industrial hubs, fabrication yards, bodyshops, and commercial facilities across <strong>Pune and Pimpri-Chinchwad</strong>, <strong>The Colour Galaxy</strong> supplies authentic Asian Paints protective enamels, high-solid 2K epoxies, zinc primers, and advanced SmartCare waterproofing solutions directly from factory-verified batches.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Established</span>
                    <strong className="text-white text-base">1942</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Global Ranking</span>
                    <strong className="text-[#34D399] text-base">Top 10 Global</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">PPG Partnership</span>
                    <strong className="text-white text-base">Automotive & Industrial</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Stock Supply</span>
                    <strong className="text-emerald-400 text-base">Factory Direct Pune</strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 p-8 rounded-2xl bg-[#F9F9F9] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-wider block">
                    Product Catalogue Architecture
                  </span>
                  <h4 className="text-lg font-extrabold text-[#111111] mt-1">
                    Official Directory Segments
                  </h4>
                  <ul className="mt-4 space-y-3 text-xs text-gray-600">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Protective & Industrial:</strong> Apcodur epoxies, zinc silicates, and PU topcoats for severe corrosive atmospheres.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Enamels & Undercoats:</strong> Apcolite Premium Gloss, Satin, and TruCare red oxide and metal zinc primers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>SmartCare Waterproofing:</strong> Damp Proof, Hydrochem, and 2K elastomeric coatings for roof and foundation barrier protection.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm text-xs text-gray-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="font-bold text-black mb-1">Official Catalogues & Shades</div>
                  Browse the complete Asian Paints directory or request commercial shade cards and technical data sheets directly through our sales desk.
                </div>
              </div>
            </div>

            {/* Core Asian Paints Categories */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-widest block">
                  Comprehensive Catalogue Solutions
                </span>
                <h3 className="text-2xl font-extrabold text-[#111111] mt-1">
                  Key Asian Paints & Asian Paints PPG Portfolios at The Colour Galaxy
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-orange-600 block">PORTFOLIO 01</span>
                  <h4 className="font-bold text-base text-[#111111]">Apcodur Industrial Epoxies</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Heavy-duty protective primers and topcoats including <strong>Apcodur 141 Zinc Phosphate Primer</strong> and coal tar epoxies engineered for pipelines, chemical tanks, and structural marine fabrications.
                  </p>
                  <div className="text-[11px] font-semibold text-orange-700">Apcodur 141, 1090 & High-Build PU Finishes</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-[#10B981] block">PORTFOLIO 02</span>
                  <h4 className="font-bold text-base text-[#111111]">Apcolite Premium Enamels</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    India’s benchmark mirror-like gloss enamel. Formulated with high-oil alkyd resins for unmatched gloss retention, non-yellowing film toughness, and exceptional barrier protection against humidity.
                  </p>
                  <div className="text-[11px] font-semibold text-[#059669]">Apcolite Premium Gloss, Satin & TruCare Primers</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-blue-600 block">PORTFOLIO 03</span>
                  <h4 className="font-bold text-base text-[#111111]">SmartCare & Apcofloor</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Advanced waterproofing polymers and self-levelling epoxy floor screeds. Resists severe hydrostatic pressure, chemical spills, and heavy forklift abrasion in commercial warehouses and basements.
                  </p>
                  <div className="text-[11px] font-semibold text-blue-700">SmartCare Damp Block 2K, Apcofloor Screeds</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-emerald-600 block">PORTFOLIO 04</span>
                  <h4 className="font-bold text-base text-[#111111]">PPG Asian Paints Automotive</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    OEM-approved vehicle refinish systems, electrocoats, and specialized automotive body surfacers that meet international automotive gloss, adhesion, and salt spray resistance specifications.
                  </p>
                  <div className="text-[11px] font-semibold text-emerald-700">2K Surfacers, Clearcoats & OEM Underbody Protection</div>
                </div>
              </div>
            </div>
          </div>
        )}

{/* 3. Norton Detailed Profile Section */}
        {brand.slug === "norton" && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 p-8 rounded-2xl bg-gradient-to-br from-[#071927] via-[#0d2a42] to-[#143d5e] text-white shadow-xl space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-extrabold uppercase tracking-wider">
                  Saint-Gobain Abrasives · Grindwell Norton Ltd.
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  About Norton Abrasives & Indian Manufacturing Legacy
                </h3>

                <p className="text-sm text-gray-200 leading-relaxed">
                  Pioneered in India in 1941 as Grindwell Abrasives and solidified through collaboration with the global Norton Company in 1967 (subsequently joined with global leader <strong>Saint-Gobain</strong>), <strong>Grindwell Norton Ltd. (GNO)</strong> is India&apos;s foremost manufacturer of bonded, coated, non-woven, and super-abrasives.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  With major manufacturing plants in <strong>Maharashtra (Mora & Nagpur)</strong> and Bengaluru, Norton is the engineering backbone for precision automotive collision repair, OEM body manufacturing, and fabrication. <strong>The Colour Galaxy</strong> supplies certified Norton ceramic hook-and-loop discs, dry sanding sheets, and water papers across Pune and Pimpri-Chinchwad with complete carton and trade pricing.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Inception in India</span>
                    <strong className="text-white text-base">1941 (Mora)</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Parent Group</span>
                    <strong className="text-[#34D399] text-base">Saint-Gobain</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Maharashtra Plants</span>
                    <strong className="text-white text-base">Mora & Nagpur</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Stock Supply</span>
                    <strong className="text-emerald-400 text-base">Carton Direct Pune</strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 p-8 rounded-2xl bg-[#F9F9F9] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-wider block">
                    Surface Engineering Benchmark
                  </span>
                  <h4 className="text-lg font-extrabold text-[#111111] mt-1">
                    Why Autobodies Choose Norton
                  </h4>
                  <ul className="mt-4 space-y-3 text-xs text-gray-600">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>No-Fil® Technology:</strong> Waterbased zinc stearate prevents loading and swarf buildup on high-solids primers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Multi-Air Cyclonic:</strong> Laser-cut hole pattern drives up to 30% higher dust extraction without hole indexing.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>MeshPower Matrix:</strong> Open ceramic mesh matrix ensures virtually 100% dust extraction for a cleaner shop.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm text-xs text-gray-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="font-bold text-black mb-1">Commercial Bodyshop Cartons</div>
                  Supplied in sealed factory packaging of 50 or 100 discs per box with bulk discount brackets for multi-bay bodyshops in Pune.
                </div>
              </div>
            </div>

            {/* Core Norton Technologies */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-widest block">
                  Automotive Refinish & Collision Repair Technologies
                </span>
                <h3 className="text-2xl font-extrabold text-[#111111] mt-1">
                  Key Norton Sanding & Surface Systems Available at The Colour Galaxy
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-sky-600 block">SERIES 01</span>
                  <h4 className="font-bold text-base text-[#111111]">Norton MeshPower™</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Open mesh matrix backing with premium ceramic grain. Eliminates the need to align holes with the backup pad, delivering continuous dust-free sanding across primers, gel coats, and e-coats.
                  </p>
                  <div className="text-[11px] font-semibold text-sky-700">Ceramic Mesh Matrix, P80 to P400 Discs & Strips</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-[#10B981] block">SERIES 02</span>
                  <h4 className="font-bold text-base text-[#111111]">Norton Cyclonic® Multi-Air</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    All-in-one color-coded collision repair system using laser-cut cyclonic hole arrangements with premium A975 ceramic grains and No-Fil® anti-clogging treatment for ultra-long lifespan.
                  </p>
                  <div className="text-[11px] font-semibold text-[#059669]">Color-Coded Stages: Stripping, Filler, Primer, Blending</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-blue-600 block">SERIES 03</span>
                  <h4 className="font-bold text-base text-[#111111]">Norton Dry Sanding Discs</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    High-efficiency 150mm hook-and-loop (Velcro) discs with multi-hole dust extraction patterns. Heat-treated aluminium oxide grains provide fast, cool cutting on polyester putties and 2K surfacers.
                  </p>
                  <div className="text-[11px] font-semibold text-blue-700">Hook & Loop 150mm (6-inch) Multi-Hole Discs</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-emerald-600 block">SERIES 04</span>
                  <h4 className="font-bold text-base text-[#111111]">Norton Black Ice® Wet Sanding</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Legendary waterproof paper sheets crafted with premium silicon carbide on flexible latex-impregnated paper. Resists curling in water immersion and leaves a consistent, easily polishable micro-scratch pattern.
                  </p>
                  <div className="text-[11px] font-semibold text-emerald-700">Sheets P800, P1000, P1500, P2000, P2500</div>
                </div>
              </div>
            </div>
          </div>
        )}

{/* 4. Esdee Paints Detailed Profile Section */}
        {brand.slug === "esdee-paints" && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 p-8 rounded-2xl bg-gradient-to-br from-[#1b1509] via-[#2c220f] to-[#3f3115] text-white shadow-xl space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
                  Maharashtra’s Indigenous Automotive Refinish Pioneer · Est. 1963
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  About Esdee Paints & 60+ Years of Refinishing Innovation
                </h3>

                <p className="text-sm text-gray-200 leading-relaxed">
                  Founded in 1963 in Thane, Maharashtra by the late Shri Ganesh Lal Dawra, <strong>Esdee Paints Limited</strong> is celebrated across India as the pioneer that introduced modern Polyurethane (PU) and Nitrocellulose refinishing coatings to the local auto refinishing trade.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  Trusted by vehicle body shops, commercial transport fleets, and industrial fabricators across Western India, Esdee formulations are validated by leading testing authorities including <strong>ARAI (Automotive Research Association of India)</strong> and <strong>CIRT (Central Institute of Road Transport)</strong>. <strong>The Colour Galaxy</strong> provides direct factory-sealed access to Esdee&apos;s renowned 2K PU clearcoats, Cellocoat NC putties, primer surfacers, and high-gloss enamels throughout Pune and Pimpri-Chinchwad.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Founded in</span>
                    <strong className="text-white text-base">1963 (Thane)</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Testing Approvals</span>
                    <strong className="text-[#34D399] text-base">ARAI & CIRT</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Core Strength</span>
                    <strong className="text-white text-base">2K PU & NC Systems</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Local Supply</span>
                    <strong className="text-emerald-400 text-base">Ready Stock Pune</strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 p-8 rounded-2xl bg-[#F9F9F9] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-wider block">
                    Trade-Proven Chemistry
                  </span>
                  <h4 className="text-lg font-extrabold text-[#111111] mt-1">
                    Why Body Shops Rely on Esdee
                  </h4>
                  <ul className="mt-4 space-y-3 text-xs text-gray-600">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Cellocoat NC Putty:</strong> Quick-setting knife putty that feather-edges smoothly without shrinking.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Autocoat 2K Clear:</strong> Deep optical mirror gloss with high petrol and weather resistance.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>SuperSet Primer Surfacers:</strong> High film-build and rapid cure for fast turnaround body repairs.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm text-xs text-gray-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="font-bold text-black mb-1">Commercial Garage Rates</div>
                  Available in 500g, 1kg, 5-litre, and 20-litre contractor drums with fast dispatch to autobody shops in Pune.
                </div>
              </div>
            </div>

            {/* Core Esdee Product Portfolios Grid */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-widest block">
                  Automotive Refinishing & Industrial Portfolios
                </span>
                <h3 className="text-2xl font-extrabold text-[#111111] mt-1">
                  Key Esdee Paints Systems Available at The Colour Galaxy
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl">
                  Formulations engineered specifically for Indian climatic extremes, road grime, fuel exposure, and high turnaround body shop environments.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-amber-600 block">PRODUCT 01</span>
                  <h4 className="font-bold text-base text-[#111111]">Cellocoat NC Putty</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    India&apos;s standard nitrocellulose knifing putty. Smooth buttery consistency that fills pinholes, fine scratches, and tool marks with minimal shrinkage, drying sandable within 20 minutes.
                  </p>
                  <div className="text-[11px] font-semibold text-amber-700">500g, 1kg & 2kg Tins · Sandable in 20 Mins</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-[#10B981] block">PRODUCT 02</span>
                  <h4 className="font-bold text-base text-[#111111]">Autocoat 2K PU Clearcoat</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    High-solids two-component polyurethane clear system formulated with aliphatic isocyanate curing agents. Yields high wet-look depth, UV non-yellowing durability, and superior chemical resilience.
                  </p>
                  <div className="text-[11px] font-semibold text-[#059669]">2:1 Polyurethane Clear & Isocyanate Hardener</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-orange-600 block">PRODUCT 03</span>
                  <h4 className="font-bold text-base text-[#111111]">SuperSet 2K Primer Surfacer</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Ultra-high build two-pack primer surfacer that levels repaired body panels, seals polyester body putties, and provides exceptional hold-out for metallic and solid automotive topcoats.
                  </p>
                  <div className="text-[11px] font-semibold text-orange-700">High-Build Film Thickness · Easy Sanding</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-emerald-600 block">PRODUCT 04</span>
                  <h4 className="font-bold text-base text-[#111111]">Industrial Epoxies & PU</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Heavy-duty industrial primers, zinc chromate primers, and Truflor industrial floor coatings engineered for machinery, chassis, structural steel, and commercial truck bodies.
                  </p>
                  <div className="text-[11px] font-semibold text-emerald-700">Zinc Chromate Primers, Epoxy Finishes & Thinners</div>
                </div>
              </div>
            </div>

            {/* Practical Refinishing Workflow Guide */}
            <div className="p-8 rounded-2xl bg-gray-50 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div>
                  <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-wider block">
                    Trade Application Sequence
                  </span>
                  <h3 className="text-xl font-extrabold text-[#111111] mt-0.5">
                    Standard Esdee Automotive Refinishing Workflow
                  </h3>
                </div>
                <div className="flex gap-2">
                  <a
                    href="https://esdeepaints.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-white shadow-sm hover:bg-gray-100 text-gray-800 text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-1.5"
                  >
                    <span>Esdee Official Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/request-a-quote?brand=Esdee%20Paints"
                    className="px-4 py-2 rounded-lg bg-[#111111] hover:bg-black text-[#10B981] text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-1.5"
                  >
                    Get Esdee Rates <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-amber-600">STEP 01</div>
                  <h5 className="font-bold text-sm text-[#111111]">Body Filling & Knifing</h5>
                  <p className="text-xs text-gray-600">
                    Application of Esdee Cellocoat NC Putty over prepared metal to level surface depressions and pinholes with zero sag.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-orange-600">STEP 02</div>
                  <h5 className="font-bold text-sm text-[#111111]">Primer Surfacing</h5>
                  <p className="text-xs text-gray-600">
                    Spray application of SuperSet 2K High-Build Primer Surfacer diluted with Esdee PU Thinner to establish a non-porous sub-base.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-blue-600">STEP 03</div>
                  <h5 className="font-bold text-sm text-[#111111]">Basecoat Shade Spraying</h5>
                  <p className="text-xs text-gray-600">
                    Applying customized metallic or solid auto basecoats, mixed according to precise spectrophotometer shade formulas.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-emerald-600">STEP 04</div>
                  <h5 className="font-bold text-sm text-[#111111]">2K PU Clear Finishing</h5>
                  <p className="text-xs text-gray-600">
                    Two coats of Esdee Autocoat 2K PU Clearcoat to lock in depth, deliver UV shield protection, and provide mirror clear reflection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

{/* 5. Jotun Detailed Profile Section (from Official Jotun India Portal) */}
        {brand.slug === "jotun" && (
          <div className="space-y-10">
            {/* Jotun Heritage & Local Pune Presence */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 p-8 rounded-2xl bg-gradient-to-br from-[#06182c] via-[#0b2745] to-[#123961] text-white shadow-xl space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs font-extrabold uppercase tracking-wider">
                  Jotun Protects Property · Global Heavy-Duty Coatings Leader
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  About Jotun & World-Class Manufacturing in Pune
                </h3>

                <p className="text-sm text-gray-200 leading-relaxed">
                  Founded in 1926 in Sandefjord, Norway, <strong>Jotun</strong> is one of the world&apos;s leading manufacturers of paints, protective coatings, and marine coatings, iconic globally for its penguin emblem and uncompromising engineering against extreme atmospheric degradation.
                </p>

                <p className="text-sm text-gray-300 leading-relaxed">
                  In India, Jotun operates a major state-of-the-art manufacturing facility in <strong>Ranjangaon, Pune (Maharashtra)</strong>, producing heavy-duty anti-corrosive epoxies, structural zinc primers, and UV-resistant polyurethanes for infrastructure, energy plants, petrochemical tanks, and automotive component protection. <strong>The Colour Galaxy</strong> serves as a reliable Pune supply channel for authentic Jotun Barrier, Penguard, and Hardtop systems with direct technical data sheets and commercial lot availability.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Founded in Norway</span>
                    <strong className="text-white text-base">1926</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Mega Plant</span>
                    <strong className="text-[#34D399] text-base">Ranjangaon, Pune</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Corrosion Standards</span>
                    <strong className="text-white text-base">ISO 12944 (C5)</strong>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[11px]">Local Supply</span>
                    <strong className="text-emerald-400 text-base">Direct From Pune</strong>
                  </div>
                </div>
              </div>

              {/* Technical Certifications */}
              <div className="lg:col-span-4 p-8 rounded-2xl bg-[#F9F9F9] shadow-sm flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-wider block">
                    Global Protection Benchmark
                  </span>
                  <h4 className="text-lg font-extrabold text-[#111111] mt-1">
                    Why Industrial Engineers Specify Jotun
                  </h4>
                  <ul className="mt-4 space-y-3 text-xs text-gray-600">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Barrier Zinc Primers:</strong> High metallic zinc dust delivers anodic protection in harsh C5-M coastal zones.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Penguard Epoxies:</strong> Fast recoat times and high dry film build for rapid shop fabrication.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                      <span><strong>Hardtop Polyurethanes:</strong> Aliphatic isocyanate curing provides non-chalking, non-fading color permanence.</span>
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm text-xs text-gray-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="font-bold text-black mb-1">Heavy Industrial Supply Lots</div>
                  Supplied in 5-litre, 20-litre industrial packs, and complete 2K component kits for fabrication yards and factories across Maharashtra.
                </div>
              </div>
            </div>

            {/* Core Jotun Heavy-Duty Product Portfolios Grid */}
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-widest block">
                  Protective, Marine & Infrastructure Systems
                </span>
                <h3 className="text-2xl font-extrabold text-[#111111] mt-1">
                  Key Jotun Coating Systems Available at The Colour Galaxy
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-3xl">
                  Engineered coating technologies validated against extreme marine salinity, chemical vapors, mechanical impacts, and high thermal loads.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-blue-600 block">STANDARD 01</span>
                  <h4 className="font-bold text-base text-[#111111]">Jotun Barrier Zinc-Rich</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Flagship two-component polyamide cured zinc-rich epoxy primers conforming to SSPC-Paint 20 Level 2. Delivers galvanic sacrificial defense on structural steel in extreme C5-M marine and offshore zones.
                  </p>
                  <div className="text-[11px] font-semibold text-blue-800">Barrier, Barrier Plus & Zinc Dust Systems</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-[#10B981] block">STANDARD 02</span>
                  <h4 className="font-bold text-base text-[#111111]">Jotun Penguard FC & Midcoat</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    High-build two-pack polyamide cured epoxy coatings designed for structural steel and equipment. Features fast dry-to-recoat capability (2 hours) and exceptional surface tolerance.
                  </p>
                  <div className="text-[11px] font-semibold text-[#059669]">Penguard FC, Primer & High-Solids Epoxies</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-cyan-600 block">STANDARD 03</span>
                  <h4 className="font-bold text-base text-[#111111]">Jotun Hardtop XP Topcoats</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Aliphatic polyurethane topcoats offering exceptional gloss retention, non-yellowing durability, and low VOC compliance. Provides long-lasting aesthetic and barrier defense for vehicle bodies and facades.
                  </p>
                  <div className="text-[11px] font-semibold text-cyan-800">Hardtop XP, Hardtop Pro & Smart Pack</div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-emerald-600 block">STANDARD 04</span>
                  <h4 className="font-bold text-base text-[#111111]">Jotun Tankguard & SteelMaster</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Specialized chemical tank linings and SteelMaster water-borne thin film intumescent fireproofing coatings designed to protect structural steel against cellulosic fires up to 240 minutes.
                  </p>
                  <div className="text-[11px] font-semibold text-emerald-800">Tankguard Storage Linings & Fire Retardants</div>
                </div>
              </div>
            </div>

            {/* Systematic ISO 12944 Coating Sequence */}
            <div className="p-8 rounded-2xl bg-gray-50 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div>
                  <span className="text-xs font-extrabold text-[#10B981] uppercase tracking-wider block">
                    ISO 12944 High-Durability Standard
                  </span>
                  <h3 className="text-xl font-extrabold text-[#111111] mt-0.5">
                    Standard Jotun 3-Coat Heavy Industrial Coating Specification
                  </h3>
                </div>
                <div className="flex gap-2">
                  <a
                    href="https://www.jotun.com/in-en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-white shadow-sm hover:bg-gray-100 text-gray-800 text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-1.5"
                  >
                    <span>Jotun India Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/request-a-quote?brand=Jotun"
                    className="px-4 py-2 rounded-lg bg-[#111111] hover:bg-black text-[#10B981] text-xs font-bold uppercase tracking-wider transition inline-flex items-center gap-1.5"
                  >
                    Get Jotun Quotation <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-blue-600">TIER 01</div>
                  <h5 className="font-bold text-sm text-[#111111]">Surface Profile Prep</h5>
                  <p className="text-xs text-gray-600">
                    Abrasive blast cleaning to Sa 2.5 standard with sharp angular profile (50–75 µm) to ensure mechanical anchor pattern.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-cyan-600">TIER 02</div>
                  <h5 className="font-bold text-sm text-[#111111]">Zinc-Rich Epoxy Primer</h5>
                  <p className="text-xs text-gray-600">
                    Jotun Barrier applied at 60–75 µm DFT to provide galvanic corrosion inhibition across the metallic steel substrate.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-amber-600">TIER 03</div>
                  <h5 className="font-bold text-sm text-[#111111]">High-Build Epoxy Midcoat</h5>
                  <p className="text-xs text-gray-600">
                    Jotun Penguard FC or MIO midcoat applied at 120–150 µm DFT to insulate against moisture penetration and chemical ingress.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white shadow-sm space-y-2 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out">
                  <div className="text-xs font-mono font-bold text-emerald-600">TIER 04</div>
                  <h5 className="font-bold text-sm text-[#111111]">Aliphatic PU Topcoat</h5>
                  <p className="text-xs text-gray-600">
                    Jotun Hardtop XP applied at 50–60 µm DFT for high-gloss aesthetic durability, non-chalking weather defense, and UV protection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

{/* Product Listing */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-extrabold text-[#111111]">
              Available {brand.name} Catalogue
            </h3>
            <span className="text-xs text-gray-500 font-medium">
              Showing {brandProducts.length} items
            </span>
          </div>

          {brandProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {brandProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-4 shadow-sm rounded-2xl space-y-3">
              <p className="text-base font-bold text-gray-700">Full {brand.name} range available on enquiry</p>
              <p className="text-xs text-gray-500">
                Contact our sales desk to order any specific {brand.name} product code, roll, can, or carton.
              </p>
              <Link
                href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
                className="inline-block px-5 py-2.5 rounded bg-[#10B981] text-black font-bold text-xs uppercase"
              >
                Submit {brand.name} Enquiry
              </Link>
            </div>
          )}
        </div>

        {/* Brand Specific Quotation Callout */}
        <div className="p-8 rounded-2xl bg-[#111111] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981]">
          <div>
            <h3 className="text-lg font-bold">Need Bulk Rates for {brand.name}?</h3>
            <p className="text-xs text-gray-300 mt-1">We supply commercial cartons and wholesale lots directly to bodyshops across Pune.</p>
          </div>
          <Link
            href={`/request-a-quote?brand=${encodeURIComponent(brand.name)}`}
            className="px-6 py-3 rounded bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition shrink-0"
          >
            Request {brand.name} Quotation
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}