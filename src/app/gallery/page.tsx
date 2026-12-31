"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Filter,
  X,
  FileText,
  ArrowRight,
  MapPin,
  ZoomIn,
  ImageOff,
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

interface GalleryCardItem {
  id: string;
  title: string;
  description: string;
  category: string;
  brand: string;
  imageUrl: string;
  productSlug: string | null;
}

const GALLERY_PRODUCT_IDS = [
  "p-08", // 3M Cartridge Mask
  "p-12", // 3M Scotch-Brite
  "p-13", // 3M Xtract Cubitron / Cubitron Abrasives
  "p-22", // Greenovoc CORRONIL
  "p-03", // Norton Foam Pad
  "p-04", // Norton Polishing Machine
  "p-05", // Norton Sanding Discs (Disc Paper)
  "p-01", // Norton Rubbing Wool Pad
  "p-06", // Norton Waterproof Sanding Paper (Water Paper)
];

const FALLBACK_GALLERY_ITEMS: GalleryCardItem[] = GALLERY_PRODUCT_IDS.map((id) =>
  INITIAL_PRODUCTS.find((p) => p.id === id)
)
  .filter((p): p is (typeof INITIAL_PRODUCTS)[number] => Boolean(p))
  .map((p) => ({
    id: `seed-${p.id}`,
    title: p.name,
    description: p.shortDescription,
    category: p.category,
    brand: p.brand,
    imageUrl: p.image,
    productSlug: p.slug,
  }));

const BRAND_COLORS: Record<string, string> = {
  Norton: "#17428C",
  "3M": "#FF0000",
  "Esdee Paints": "#E11D48",
  Greenovoc: "#10B981",
  "PPG Asian Paints": "#0072CE",
  "Asian Paints PPG": "#E1251B",
  Sigma: "#0B3B6E",
};

const IMAGE_FIT_CLASSES: Record<string, string> = {
  "seed-p-08": "scale-100 lg:scale-[1.22]", // 3M Cartridge Mask
  "seed-p-04": "scale-100 lg:scale-[1.30]", // Norton Polishing Machine
  "seed-p-01": "scale-100 lg:scale-[1.22]", // Norton Wool Pad
  "seed-p-05": "scale-105 lg:scale-[1.10]", // Norton Sanding Discs
};

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryCardItem[]>(FALLBACK_GALLERY_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalItem, setActiveModalItem] =
    useState<GalleryCardItem | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((json: { success?: boolean; data?: GalleryCardItem[] }) => {
        if (active && json.success && Array.isArray(json.data)) {
          setItems(json.data);
        }
      })
      .catch(() => {
        // Keep fallback items cleanly if network fetch fails
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(items.map((item) => item.category).filter(Boolean))
      ),
    ],
    [items]
  );

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <SubpageHero
        eyebrow="Visual Operations Portfolio"
        title="Projects & Operations"
        highlight="Visual Gallery"
        description="Explore authentic product highlights across our automotive refinish, industrial coating, abrasive, polishing, and safety equipment range in Pimpri-Chinchwad, Pune."
        breadcrumb={[{ label: "Projects & Gallery" }]}
      />

      {/* Category Filter Controls */}
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2 py-4">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mr-2 items-center gap-1.5 hidden sm:inline-flex">
            <Filter className="w-3.5 h-3.5 text-[#532C8C]" />
            Filter By:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#F36F21] text-white shadow-md shadow-slate-900/10"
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
          {filteredItems.map((item, idx) => {
            const brandColor = BRAND_COLORS[item.brand] || "#532C8C";
            const viewHref = item.productSlug
              ? `/products/${item.productSlug}`
              : `/request-a-quote?product=${encodeURIComponent(item.title)}${item.brand ? `&brand=${encodeURIComponent(item.brand)}` : ""}`;
            return (
              <div key={item.id} className="h-full">
                <InteractiveTiltCard
                  delayIndex={idx}
                  className="h-full flex flex-col justify-between overflow-hidden group border-slate-200/90 hover:border-[#532C8C] transition-all bg-white"
                >
                  {/* Visual Product Image Box */}
                  <div
                    onClick={() => setActiveModalItem(item)}
                    className="relative h-64 sm:h-72 flex items-center justify-center px-3 pb-3 pt-10 rounded-2xl overflow-hidden cursor-pointer select-none border border-slate-100"
                    style={{
                      background: `radial-gradient(circle at 50% 55%, ${brandColor}14 0%, #F8FAFC 75%)`,
                    }}
                  >
                    {item.brand && (
                      <span
                        className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm z-10"
                        style={{ backgroundColor: brandColor }}
                      >
                        {item.brand}
                      </span>
                    )}
                    <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-slate-600 text-[10px] font-medium border border-slate-200/80 z-10">
                      {item.category}
                    </span>

                    {item.imageUrl ? (
                      <div className="w-full h-full relative flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
                        <div
                          className={`relative w-full h-full ${IMAGE_FIT_CLASSES[item.id] || ""}`}
                        >
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 42vw, 320px"
                            unoptimized
                            className="object-contain drop-shadow-md"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-gray-400 space-y-1">
                        <ImageOff className="w-10 h-10 mx-auto" />
                        <span className="text-xs block">No image available</span>
                      </div>
                    )}

                    {/* Hover Overlay with Inspect Button */}
                    <div className="absolute inset-0 bg-[#0D0E14]/45 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                      <div className="px-4 py-2 rounded-xl bg-[#532C8C] text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-lg">
                        <ZoomIn className="w-4 h-4" />
                        <span>Inspect Image</span>
                      </div>
                    </div>
                  </div>

                  {/* Caption & Metadata */}
                  <div className="pt-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div
                        className="text-[11px] font-mono font-bold uppercase tracking-wider"
                        style={{ color: brandColor }}
                      >
                        {item.brand ? `${item.brand} · ` : ""}
                        {item.category}
                      </div>
                      <h3 className="font-extrabold text-base text-[#0D0E14] line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Navigation Row */}
                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <Link
                        href={`/request-a-quote?product=${encodeURIComponent(item.title)}${item.brand ? `&brand=${encodeURIComponent(item.brand)}` : ""}`}
                        className="px-3.5 py-2 rounded-lg bg-[#532C8C] hover:bg-[#F36F21] text-white text-xs font-bold transition inline-flex items-center gap-1.5 shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Enquiry Form</span>
                      </Link>
                      <Link
                        href={viewHref}
                        className="text-xs font-bold text-[#F36F21] hover:text-[#532C8C] flex items-center gap-1 group/link transition"
                      >
                        <span>
                          {item.productSlug ? "View Product" : "Request Quote"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </InteractiveTiltCard>
              </div>
            );
          })}
        </div>

        {/* Modal Lightbox Popup */}
        {activeModalItem &&
          (() => {
            const modalBrandColor =
              BRAND_COLORS[activeModalItem.brand] || "#532C8C";
            return (
              <div
                onClick={() => setActiveModalItem(null)}
                className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white text-[#0D0E14] border border-slate-200 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative"
                >
                  <button
                    onClick={() => setActiveModalItem(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-slate-600 hover:text-black border border-slate-200 transition z-10 cursor-pointer shadow-sm"
                    aria-label="Close Preview"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div
                    className="h-80 sm:h-96 flex items-center justify-center px-6 pb-6 pt-12 relative overflow-hidden border-b border-slate-100"
                    style={{
                      background: `radial-gradient(circle at 50% 55%, ${modalBrandColor}16 0%, #F8FAFC 75%)`,
                    }}
                  >
                    {activeModalItem.brand && (
                      <span
                        className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-xs font-mono font-bold uppercase tracking-wider shadow-sm z-10"
                        style={{ backgroundColor: modalBrandColor }}
                      >
                        {activeModalItem.brand}
                      </span>
                    )}
                    {activeModalItem.imageUrl ? (
                      <div
                        className={`relative w-full h-full ${IMAGE_FIT_CLASSES[activeModalItem.id] || ""}`}
                      >
                        <Image
                          src={activeModalItem.imageUrl}
                          alt={activeModalItem.title}
                          fill
                          sizes="(max-width: 640px) 95vw, 640px"
                          unoptimized
                          className="object-contain drop-shadow-md"
                        />
                      </div>
                    ) : (
                      <div className="text-center text-gray-400 space-y-1">
                        <ImageOff className="w-12 h-12 mx-auto" />
                        <span className="text-xs block">No image available</span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#F5F0FC] text-[#532C8C] text-xs font-mono font-bold uppercase tracking-wider border border-[#532C8C]/20">
                        {activeModalItem.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0D0E14]">
                      {activeModalItem.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activeModalItem.description}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="text-xs text-slate-500 flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#532C8C]" />
                        <span>The Colour Galaxy, Pimpri-Chinchwad, Pune</span>
                      </div>
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        {activeModalItem.productSlug && (
                          <Link
                            href={`/products/${activeModalItem.productSlug}`}
                            className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0D0E14] font-bold text-xs uppercase tracking-wider text-center transition"
                          >
                            View Product
                          </Link>
                        )}
                        <Link
                          href={`/request-a-quote?product=${encodeURIComponent(activeModalItem.title)}${activeModalItem.brand ? `&brand=${encodeURIComponent(activeModalItem.brand)}` : ""}`}
                          className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-white font-extrabold text-xs uppercase tracking-wider text-center transition shadow-md hover:opacity-90"
                          style={{ backgroundColor: modalBrandColor }}
                        >
                          Request Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

        {/* Verification Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#F36F21] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#532C8C] shadow-2xl relative overflow-hidden">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-mono font-bold text-white/90 uppercase tracking-widest">
              Live Color Studio Inspection
            </span>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Have Specific Refinish or Industrial Specifications?
            </h3>
            <p className="text-xs text-white/90 max-w-xl">
              Visit our Pimpri-Chinchwad studio to inspect physical paint sample panels, spectrophotometer demonstrations, and 2K clearcoat drawdowns.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-6 py-3.5 rounded-xl bg-[#532C8C] hover:bg-[#36195E] text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shrink-0 active:scale-95"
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
