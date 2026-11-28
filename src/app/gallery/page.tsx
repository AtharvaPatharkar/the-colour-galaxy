"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Camera, 
  Filter, 
  ChevronRight, 
  X, 
  Eye, 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  MapPin,
  ExternalLink,
  ZoomIn
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tag: string;
  colorScheme: string;
  stats?: string;
  targetHref: string;
}

const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g-01",
    title: "High-Solid 2K Clearcoat Mirror Finish",
    category: "Automotive Refinish",
    description: "Multi-layer polyurethane high-solid clearcoat application on luxury automotive body panels delivering deep distinction of image.",
    tag: "Mirror Finish",
    colorScheme: "from-emerald-900 via-slate-900 to-teal-950",
    stats: "DOI > 95% Gloss",
    targetHref: "/polishing-finishing"
  },
  {
    id: "g-02",
    title: "Computerized Shade Matching Studio",
    category: "Infrastructure",
    description: "Our dedicated mixing laboratory in Pimpri-Chinchwad featuring spectrophotometer color formulation and calibrated precision scales.",
    tag: "Facility",
    colorScheme: "from-slate-900 via-teal-950 to-emerald-950",
    stats: "99.8% Match Accuracy",
    targetHref: "/colour-matching-solutions"
  },
  {
    id: "g-03",
    title: "Norton Dry Sanding Disc Inventory",
    category: "Products & Warehouse",
    description: "Ready-stock pallets of Norton ceramic-grain hook & loop sanding discs and multi-hole dust extraction abrasives.",
    tag: "Abrasives",
    colorScheme: "from-teal-900 via-slate-900 to-cyan-950",
    stats: "P80 – P3000 Range",
    targetHref: "/abrasives-sanding"
  },
  {
    id: "g-04",
    title: "Heavy-Duty Epoxy Machinery Coating",
    category: "Industrial Applications",
    description: "Two-pack polyamide epoxy barrier primer and polyurethane enamel on custom fabricated industrial assembly machinery.",
    tag: "Anti-Corrosion",
    colorScheme: "from-slate-900 via-slate-800 to-emerald-950",
    stats: "1500+ Hrs Salt Spray",
    targetHref: "/industrial-paints"
  },
  {
    id: "g-05",
    title: "3M Perfect-It Detailing & Gloss Restoring",
    category: "Automotive Refinish",
    description: "Elimination of P1500-P3000 fine sanding marks using 3M 1-Step Fast Cut compound and waffle foam pad polishing.",
    tag: "Paint Correction",
    colorScheme: "from-emerald-950 via-slate-900 to-teal-900",
    stats: "Hologram-Free Cut",
    targetHref: "/polishing-finishing"
  },
  {
    id: "g-06",
    title: "Temperature-Regulated Paint Storage",
    category: "Infrastructure",
    description: "Organized storage bays preventing thermal degradation of volatile 2K isocyanate hardeners, thinners, and basecoats.",
    tag: "Storage Facility",
    colorScheme: "from-slate-900 via-zinc-900 to-emerald-950",
    stats: "20°C - 24°C Monitored",
    targetHref: "/infrastructure"
  },
  {
    id: "g-07",
    title: "Accident Crash Repair Surfacing",
    category: "Automotive Refinish",
    description: "Polyester body filler dent contouring followed by 4:1 high-build acrylic primer surfacer with zero pinhole shrinkage.",
    tag: "Body Work",
    colorScheme: "from-teal-950 via-emerald-900 to-slate-950",
    stats: "Quick Sand Foundation",
    targetHref: "/automotive-refinish"
  },
  {
    id: "g-08",
    title: "Structural Steel Epoxy Barrier Coat",
    category: "Industrial Applications",
    description: "High-build zinc phosphate epoxy primer coat on industrial shed structural I-beams and piping lines.",
    tag: "Structural Steel",
    colorScheme: "from-slate-900 via-teal-950 to-slate-900",
    stats: "C5-M Atmospheric Spec",
    targetHref: "/industrial-paints"
  },
  {
    id: "g-09",
    title: "Custom OEM Metallic Shade Formulations",
    category: "Products & Warehouse",
    description: "Freshly tinted 1-litre batch cans of OEM metallic basecoats matched exactly to vehicle manufacturer paint codes.",
    tag: "Custom Batches",
    colorScheme: "from-emerald-900 via-slate-900 to-emerald-950",
    stats: "Same-Day Formulation",
    targetHref: "/automotive-paints"
  }
];

const CATEGORIES = [
  "All",
  "Automotive Refinish",
  "Industrial Applications",
  "Products & Warehouse",
  "Infrastructure"
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);

  const filteredItems = selectedCategory === "All"
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Consistent Fluid Swirl Texture and Kinetic Animations */}
      <section className="bg-fluid-banner text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        {/* Animated Radial Ambient Glows */}
        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-72 h-72 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#10B981] font-semibold">Projects &amp; Gallery</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Camera className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Visual Operations Portfolio
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-4xl">
            Projects &amp; Operations{" "}
            <span className="animate-text-shimmer bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400 bg-[200%_auto] bg-clip-text text-transparent">
              Visual Gallery
            </span>
          </h1>

          <p className="text-sm sm:text-base text-gray-200 max-w-3xl font-light leading-relaxed">
            Take a visual tour of our Pimpri-Chinchwad automated mixing labs, warehouse operations, high-solid 2K clearcoat finishes, and heavy industrial protective anti-corrosion projects across Maharashtra.
          </p>

          {/* Quick Counter Row */}
          <div className="pt-4 flex flex-wrap gap-6 sm:gap-12 border-t border-white/15 text-xs text-slate-300">
            <div>
              <span className="text-xl sm:text-2xl font-black text-white block">2,500+</span>
              <span className="text-gray-300 text-[11px] uppercase tracking-wider">Shades Formulated</span>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-[#10B981] block">10,000+</span>
              <span className="text-gray-300 text-[11px] uppercase tracking-wider">Abrasives Stocked</span>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-teal-400 block">500+</span>
              <span className="text-gray-300 text-[11px] uppercase tracking-wider">Bodyshop Partners</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Controls */}
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2 py-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-1.5 hidden sm:inline-flex">
            <Filter className="w-3.5 h-3.5 text-[#10B981]" />
            Filter By:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0F172A] text-white shadow-md shadow-slate-900/10 scale-102"
                  : "bg-slate-100 text-slate-600 hover:text-black hover:bg-slate-200/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Gallery Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <div key={item.id} className="h-full">
              <InteractiveTiltCard
                delayIndex={idx}
                className="h-full flex flex-col justify-between overflow-hidden group border-slate-200/90 hover:border-[#10B981] transition-all bg-white"
              >
                {/* Visual Showcase Card Box */}
                <div
                  onClick={() => setActiveModalItem(item)}
                  className={`relative h-56 bg-gradient-to-tr ${item.colorScheme} flex flex-col items-center justify-center p-6 text-white rounded-2xl overflow-hidden cursor-pointer select-none`}
                >
                  {/* Subtle Grid Watermark Pattern */}
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                  {/* Top Badges */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[#10B981] text-[10px] font-mono font-bold uppercase tracking-wider border border-emerald-500/30">
                    {item.category}
                  </span>
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-white/15 backdrop-blur-md text-white text-[10px] font-medium border border-white/10">
                    {item.tag}
                  </span>

                  {/* Center Camera Icon with Kinetic Scale */}
                  <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#10B981] group-hover:text-black text-white transition-all duration-300 shadow-lg">
                    <Camera className="w-6 h-6 transition-transform" />
                  </div>

                  <span className="text-sm font-extrabold tracking-wide text-center px-4 text-white drop-shadow-sm">
                    {item.title}
                  </span>

                  {/* Hover Overlay with Inspect Button */}
                  <div className="absolute inset-0 bg-[#0F172A]/70 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <div className="px-4 py-2 rounded-xl bg-[#10B981] text-black text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-lg scale-90 group-hover:scale-100 transition-transform">
                      <ZoomIn className="w-4 h-4" />
                      <span>Inspect Details</span>
                    </div>
                  </div>
                </div>

                {/* Caption & Metadata */}
                <div className="pt-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#059669] font-bold">
                      <span>Verified Operation</span>
                      {item.stats && (
                        <span className="bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full text-[10px]">
                          {item.stats}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-base text-[#0F172A] group-hover:text-[#059669] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Navigation Row */}
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setActiveModalItem(item)}
                      className="text-xs font-bold text-slate-700 hover:text-[#10B981] transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#10B981]" />
                      <span>Quick Preview</span>
                    </button>
                    <Link
                      href={item.targetHref}
                      className="text-xs font-bold text-[#059669] hover:text-[#10B981] flex items-center gap-1 group/link transition"
                    >
                      <span>Explore Range</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </InteractiveTiltCard>
            </div>
          ))}
        </div>

        {/* Modal Lightbox Popup */}
        {activeModalItem && (
          <div 
            onClick={() => setActiveModalItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0F172A] text-white border border-slate-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200"
            >
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-gray-400 hover:text-white transition z-10 cursor-pointer"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`h-64 bg-gradient-to-tr ${activeModalItem.colorScheme} flex flex-col items-center justify-center p-6 text-white text-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff20_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-3 text-[#10B981]">
                  <Camera className="w-8 h-8" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#10B981] bg-black/40 px-3 py-1 rounded-full border border-emerald-500/20">
                  {activeModalItem.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-black mt-2 max-w-lg">
                  {activeModalItem.title}
                </h3>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-[#10B981] text-xs font-mono font-bold uppercase tracking-wider border border-emerald-500/30">
                    Tag: {activeModalItem.tag}
                  </span>
                  {activeModalItem.stats && (
                    <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono font-bold">
                      {activeModalItem.stats}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  {activeModalItem.description}
                </p>

                <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="text-xs text-slate-400 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#10B981]" />
                    <span>The Colour Galaxy, Pimpri-Chinchwad, Pune</span>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Link
                      href={activeModalItem.targetHref}
                      className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider text-center transition"
                    >
                      View Category
                    </Link>
                    <Link
                      href={`/request-a-quote?requirement=${encodeURIComponent(activeModalItem.title)}`}
                      className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider text-center transition shadow-lg active:scale-95"
                    >
                      Enquire for System
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Verification Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0F172A] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981] shadow-2xl relative overflow-hidden">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono font-bold text-[#10B981] uppercase tracking-widest">
              Live Color Studio Inspection
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Have Specific Refinish or Industrial Specifications?
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              Visit our Pimpri-Chinchwad studio to inspect physical paint sample panels, spectrophotometer demonstrations, and 2K clearcoat drawdowns.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shrink-0 active:scale-95"
          >
            Schedule a Studio Visit
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
