"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  Layers, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Palette, 
  Factory, 
  Car, 
  Wrench,
  Award,
  Download
} from "lucide-react";
import { 
  SprayGunIcon, 
  SandingDiscIcon, 
  IndustrialShieldIcon, 
  RotaryBufferIcon, 
  SpectroShadeIcon 
} from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ComparisonTray } from "@/components/catalogue/ComparisonTray";
import { ScrollAnimatedCard } from "@/components/home/ScrollAnimatedCard";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { INITIAL_PRODUCTS, CATEGORIES_LIST, BRANDS_LIST, ProductItem } from "@/data/catalogue";

export default function HomePage() {
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);

  const handleToggleCompare = (product: ProductItem) => {
    setComparedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        alert("You can compare a maximum of 4 products at once.");
        return prev;
      }
      return [...prev, product];
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* 1. TOP VIDEO HERO BANNER */}
      <section className="relative text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b-4 border-[#10B981] overflow-hidden min-h-[550px] flex items-center">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/banner.mp4" type="video/mp4" />
        </video>

        {/* Video Overlay - lightened for clear visibility of video even at low screen brightness */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/20" />

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="max-w-3xl space-y-6">
            {/* Badge with vibrant luminous border & gold/cyan hint */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-[#6EE7B7]/70 shadow-[0_0_15px_rgba(16, 185, 129, 0.35)] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A7F3D0] via-[#10B981] to-[#67E8F9] text-xs font-extrabold tracking-widest uppercase">
                Corporate Automotive & Industrial Paint Supplier · Pune
              </span>
            </div>

            {/* Main Headline: Pristine White into Galaxy Paint Gradient (Gold -> Coral -> Cyan/Blue) */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
              <span className="text-white">
                PRECISION IN EVERY DROP,
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#FF8C69] via-50% via-[#67E8F9] to-[#38BDF8] filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                PERFECTION ON EVERY SURFACE.
              </span>
            </h1>

            {/* Subtitle with frosted backdrop highlight */}
            <p className="text-base sm:text-lg text-slate-100 max-w-2xl font-normal leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] bg-black/25 backdrop-blur-[2px] p-2.5 rounded-lg border border-white/10">
              Serving garages, bodyshops, industrial manufacturers, and detailing studios in Pimpri-Chinchwad & Pune. Discover world-class paints, high-precision abrasives, polishing compounds, and custom shade matching.
            </p>

            {/* CTAs with vibrant multi-colour effects */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <Link
                href="/products"
                className="px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#34D399] via-[#10B981] to-[#0D9488] hover:brightness-110 text-black font-extrabold text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(52,211,153,0.4)] inline-flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
              >
                <span>Explore Catalogue</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </Link>
              <Link
                href="/request-a-quote"
                className="px-7 py-3.5 rounded-lg bg-black/50 hover:bg-black/75 text-white border-2 border-[#67E8F9] hover:border-[#38BDF8] font-bold text-sm uppercase tracking-wider backdrop-blur-md shadow-[0_0_15px_rgba(103,232,249,0.3)] inline-flex items-center gap-2 transition-all hover:scale-105"
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#67E8F9]">
                  Request Quotation
                </span>
              </Link>
              <Link
                href="/colour-matching-solutions"
                className="text-[#67E8F9] hover:text-[#A5F3FC] text-sm font-bold flex items-center gap-1.5 ml-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] underline-offset-4 hover:underline transition-colors"
              >
                <span>Colour Matching Service</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Verified highlights bar with jewel badge accents */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/20 text-xs font-semibold">
              <div className="flex items-center gap-2.5 bg-black/30 px-3 py-1.5 rounded-md border border-amber-400/30 backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
                <span className="text-amber-100">Genuine Brand Supply</span>
              </div>
              <div className="flex items-center gap-2.5 bg-black/30 px-3 py-1.5 rounded-md border border-cyan-400/30 backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-[#67E8F9] shrink-0" />
                <span className="text-cyan-100">B2B & Retail Direct Pricing</span>
              </div>
              <div className="flex items-center gap-2.5 bg-black/30 px-3 py-1.5 rounded-md border border-emerald-400/30 backdrop-blur-sm col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                <span className="text-emerald-100">Pune / Pimpri Fast Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED BRANDS (Document 04, Page 01) */}
      <section className="py-14 bg-slate-50/80 border-b border-slate-200/90 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                Reputed Portfolio &middot; Authorized Partners
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                Featured Brand Principals
              </h2>
            </div>
            <Link
              href="/brands"
              className="text-xs font-bold text-[#0F172A] hover:text-[#10B981] flex items-center gap-1.5 transition group"
            >
              <span>View All Brands Directory</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
            {BRANDS_LIST.map((brand, idx) => (
              <Link
                key={brand.slug}
                href={`/brands/${brand.slug}`}
                className="group relative p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/15 hover:-translate-y-2.5 hover:border-emerald-500/50 active:scale-95 transition-all duration-350 ease-out text-center flex flex-col justify-between items-center h-40 cursor-pointer overflow-hidden"
              >
                {/* Top Subtle Emerald Glow Hover Line */}
                <div className="absolute top-0 inset-x-6 h-0.5 bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-teal-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-full h-20 relative flex items-center justify-center p-2 group-hover:scale-110 transition-transform duration-350 ease-out">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Official Logo`}
                    width={130}
                    height={50}
                    className="object-contain max-h-12 w-auto transition-transform duration-350"
                  />
                </div>
                <div className="w-full pt-2.5 border-t border-slate-100 flex items-center justify-center gap-1.5">
                  <h3 className="font-bold text-xs text-[#0F172A] group-hover:text-[#10B981] transition-colors truncate">
                    {brand.name}
                  </h3>
                  <ArrowRight className="w-3 h-3 text-[#10B981] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES - CLEAN CARDLESS SHOWCASE */}
      <section className="py-20 bg-white text-[#111111] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 pb-6 border-b border-[#E5E5E5]">
            <div>
              <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">
                Complete Solutions
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] mt-1">
                Product Categories
              </h2>
              <p className="text-sm text-[#555555] mt-2 max-w-2xl">
                From high-build refinish surfacers to heavy-duty protective industrial coatings and precision dry sanding abrasives.
              </p>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold text-[#111111] hover:text-[#10B981] flex items-center gap-1.5 transition shrink-0 uppercase tracking-wider"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Clean Cardless List / Horizontal Rows */}
          <div className="divide-y divide-[#E5E5E5]">
            {CATEGORIES_LIST.map((cat, idx) => {
              const CategoryIcon = 
                idx === 0 ? SprayGunIcon :
                idx === 1 ? IndustrialShieldIcon :
                idx === 2 ? SprayGunIcon :
                idx === 3 ? SandingDiscIcon :
                idx === 4 ? RotaryBufferIcon : SpectroShadeIcon;

              return (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}`}
                  className="py-6 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:pl-2 transition-all duration-300"
                >
                  {/* Left: Icon & Title */}
                  <div className="flex items-start sm:items-center gap-5 md:w-2/5">
                    <div className="w-12 h-12 rounded-xl bg-[#F3F3F3] group-hover:bg-[#111111] text-[#111111] group-hover:text-[#10B981] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <CategoryIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#111111] group-hover:text-[#10B981] transition-colors">
                        {cat.name}
                      </h3>
                      <span className="text-xs text-[#777777] font-medium">
                        {cat.count}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Description */}
                  <div className="md:w-2/5">
                    <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  {/* Right: Direct Arrow Link */}
                  <div className="md:w-1/5 flex justify-end">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111] group-hover:text-[#10B981] transition-colors">
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCTS SHOWCASE - MULTICOLOUR GALAXY GRADIENT CARDS */}
      <section className="py-20 sm:py-24 bg-transparent border-b border-[#E5E5E5] text-[#111111] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-14 pb-6 border-b border-gray-200">
            <div>
              <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">
                Trade Certified Portfolio
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1">
                Featured Paint & Refinish Systems
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 max-w-2xl leading-relaxed">
                Specialized automotive and industrial formulations with batch authenticity and commercial quotation pricing.
              </p>
            </div>
            <Link
              href="/products"
              className="px-5 py-2.5 rounded-lg bg-[#111111] hover:bg-black text-[#10B981] font-bold text-xs uppercase tracking-wider transition shadow-md shrink-0 flex items-center gap-2"
            >
              <span>Explore Catalogue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Staggered Alternating Single Card Layout:
              Multicolour galaxy gradient backgrounds, no dark back color, minimal radius
          */}
          <div className="space-y-12 sm:space-y-16">
            {INITIAL_PRODUCTS.map((prod, idx) => {
              const isLeft = idx % 2 === 0;

              // 6 dynamic distinct multicolour gradient presets reflecting liquid paint galaxy artistry
              const multiColorGradients = [
                // 1. Sapphire Blue to Regal Gold & Cyan
                "from-[#0F2027] via-[#203A43] to-[#2C5364]",
                // 2. Crimson Wine to Amber Sunset
                "from-[#2B0927] via-[#5C1D24] to-[#A3432B]",
                // 3. Deep Royal Indigo to Electric Violet
                "from-[#1F1C2C] via-[#3B2667] to-[#60359A]",
                // 4. Emerald Deep to Vibrant Teal
                "from-[#0B2528] via-[#134E5E] to-[#277D74]",
                // 5. Imperial Bronze, Copper & Gold
                "from-[#241A14] via-[#4A2E18] to-[#8C5E28]",
                // 6. Deep Space Navy to Bright Cyan Wave
                "from-[#141E30] via-[#243B55] to-[#1E6091]"
              ];

              const cardGradient = multiColorGradients[idx % multiColorGradients.length];

              return (
                <ScrollAnimatedCard
                  key={prod.id}
                  direction={isLeft ? "left-to-right" : "right-to-left"}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                >
                  {/* Card Container: occupies 8 cols on left OR right, leaving the opposite side empty */}
                  <div
                    className={`col-span-1 lg:col-span-8 ${
                      isLeft ? "lg:col-start-1" : "lg:col-start-5"
                    }`}
                  >
                    <div className={`group relative rounded-lg overflow-hidden bg-gradient-to-br ${cardGradient} p-[1.5px] shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300`}>
                      <div className="rounded-lg overflow-hidden bg-white/95 backdrop-blur-md">
                        {/* Top Visual Area with Multicolour Gradient Banner & Text Over Image */}
                        <div className={`relative w-full h-72 sm:h-80 bg-gradient-to-br ${cardGradient} overflow-hidden flex items-center justify-center`}>
                          {/* Multicolour liquid paint light flares */}
                          <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-[#10B981]/30 blur-2xl pointer-events-none" />
                          <div className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-cyan-400/20 blur-2xl pointer-events-none" />

                          <Image
                            src={prod.image}
                            alt={prod.name}
                            width={500}
                            height={380}
                            className="relative z-10 object-contain max-h-60 w-auto drop-shadow-2xl group-hover:scale-105 transition-transform duration-500 p-3"
                          />

                          {/* Top Overlay Badges */}
                          <div className="absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between pointer-events-none">
                            <div className="bg-white/95 backdrop-blur-md px-3 py-1 rounded shadow-md pointer-events-auto">
                              <Image
                                src={prod.brandLogo || "/assets/logo/TCG_Logo.png"}
                                alt={`${prod.brand} Logo`}
                                width={85}
                                height={26}
                                className="object-contain max-h-5 w-auto"
                              />
                            </div>
                            <span className="text-xl font-bold text-white/50 font-mono">
                              0{idx + 1}
                            </span>
                          </div>

                          {/* Smooth Bottom Vignette for readable Text Overlay */}
                          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/50 to-transparent z-20 pointer-events-none" />

                          {/* Text Overlay directly on bottom of image */}
                          <div className="absolute bottom-3.5 left-3.5 right-3.5 z-30 pointer-events-auto space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-bold text-[#10B981] uppercase tracking-wider bg-black/60 px-2 py-0.5 rounded border border-[#10B981]/40 backdrop-blur-sm">
                                {prod.category}
                              </span>
                              <span className="text-[10px] text-gray-200 font-medium hidden sm:inline-block">
                                Trade Certified Spec
                              </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow leading-tight group-hover:text-[#10B981] transition-colors">
                              <Link href={`/products/${prod.slug}`}>
                                {prod.name}
                              </Link>
                            </h3>
                          </div>
                        </div>

                        {/* Content & Specifications Footer */}
                        <div className="p-5 sm:p-6 space-y-4 bg-white">
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {prod.shortDescription}
                          </p>

                          {/* Compact Technical Specs Bar (Clean Light Tint) */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-gray-50 p-3 rounded border border-gray-100">
                            {Object.entries(prod.specs).map(([key, val]) => (
                              <div key={key} className="space-y-0.5">
                                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide block truncate">
                                  {key}
                                </span>
                                <span className="font-bold text-[#111111] text-xs block truncate" title={val}>
                                  {val}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Application tags & Actions */}
                          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gray-100">
                            <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
                              {prod.applications.map((app, i) => (
                                <span
                                  key={i}
                                  className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-100 text-gray-700"
                                >
                                  {app}
                                </span>
                              ))}
                            </div>

                            <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
                              <button
                                onClick={() => handleToggleCompare(prod)}
                                className={`py-1.5 px-3 rounded border text-xs font-semibold transition flex items-center justify-center gap-1 ${
                                  comparedProducts.some((p) => p.id === prod.id)
                                    ? "bg-[#111111] text-[#10B981] border-[#111111]"
                                    : "bg-white text-gray-700 border-gray-300 hover:border-black"
                                }`}
                              >
                                {comparedProducts.some((p) => p.id === prod.id) ? "Comparing" : "Compare"}
                              </button>

                              <Link
                                href={`/request-a-quote?product=${encodeURIComponent(prod.name)}`}
                                className="py-1.5 px-4 rounded bg-[#10B981] hover:bg-[#059669] text-black font-bold text-xs uppercase tracking-wider transition shadow-sm whitespace-nowrap inline-flex items-center gap-1.5"
                              >
                                <span>Get Quote</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Empty side for contrast, spacing and visual balance */}
                  <div
                    className={`hidden lg:flex col-span-4 flex-col justify-center ${
                      isLeft ? "lg:col-start-9 pl-6 text-left" : "lg:col-start-1 lg:row-start-1 pr-6 text-right"
                    }`}
                  >
                    <div className="space-y-2">
                      <span className="text-4xl font-extrabold text-gray-300 font-mono block select-none">
                        0{idx + 1}
                      </span>
                      <h4 className="text-base font-bold text-gray-800 tracking-tight">
                        {prod.brand} Performance
                      </h4>
                      <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                        Engineered for professional autobody shops, detailing artisans, and industrial coaters requiring premium durability.
                      </p>
                      <Link
                        href={`/products/${prod.slug}`}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[#10B981] hover:text-[#059669] uppercase tracking-wider pt-1 ${
                          !isLeft ? "flex-row-reverse" : ""
                        }`}
                      >
                        <span>Inspect Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </ScrollAnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">Tailored Systems</span>
          <h2 className="text-3xl font-extrabold text-[#111111]">Industries & Clients We Serve</h2>
          <p className="text-sm text-[#555555]">
            Supplying automotive refinishers, multi-brand workshops, factories, detailing studios, and commercial fabricators.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <InteractiveTiltCard delayIndex={0}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                <Car className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                Automotive Body Shops
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Complete crash repair supplies: 2K putty, high-build surfacers, OEM basecoats, and scratch-resistant clears.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
              <span>Bodyshop Systems</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>

          <InteractiveTiltCard delayIndex={1}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                <Factory className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                Industrial Manufacturing
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Heavy structural epoxies, polyurethane finishes, pipeline coatings, and industrial equipment primers.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
              <span>Industrial Systems</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>

          <InteractiveTiltCard delayIndex={2}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                <RotaryBufferIcon className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                Detailing & Ceramic Studios
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                High-tier rubbing compounds, polishing pads, microfibres, and premium gloss-restoring solutions.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
              <span>Detailing Solutions</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>

          <InteractiveTiltCard delayIndex={3}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                <Wrench className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                Workshops & Dealers
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Bulk trade discounts, fast local Pune deliveries, and consistent shade matching for regular supply needs.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
              <span>Commercial Supply</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>
        </div>
      </section>

      {/* 6. CALL TO ACTION & CATALOGUE DOWNLOAD */}
      <section className="bg-[#111111] text-white py-16 px-4 sm:px-6 lg:px-8 border-t-2 border-[#10B981]">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Ready to Streamline Your Paint & Refinish Requirements?
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Contact our product specialists in Pimpri-Chinchwad today. Request quotes for specific parts or submit bulk requirement sheets.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/request-a-quote"
              className="px-8 py-3.5 rounded bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition shadow-lg"
            >
              Request a Quotation
            </Link>
            <Link
              href="/technical-resources"
              className="px-8 py-3.5 rounded bg-transparent hover:bg-[#222222] text-white border border-gray-600 font-bold text-xs uppercase tracking-wider transition inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#10B981]" />
              Download Catalogues
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      <ComparisonTray
        items={comparedProducts}
        onRemove={(id) => setComparedProducts((prev) => prev.filter((p) => p.id !== id))}
        onClear={() => setComparedProducts([])}
      />
    </div>
  );
}
