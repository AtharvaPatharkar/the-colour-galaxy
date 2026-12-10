"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Factory,
  Wrench,
  Download,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { RotaryBufferIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ComparisonTray } from "@/components/catalogue/ComparisonTray";
import { InteractiveShadeStudio } from "@/components/home/InteractiveShadeStudio";
import { MagneticButton } from "@/components/home/MagneticButton";
import { KineticReveal } from "@/components/home/KineticReveal";

import ColorBends from "@/components/reactbits/ColorBends";
import BlurText from "@/components/reactbits/BlurText";
import LogoLoop, { LogoItem } from "@/components/reactbits/LogoLoop";
import FlowingMenu, { FlowingMenuItem } from "@/components/reactbits/FlowingMenu";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import TiltedCard from "@/components/reactbits/TiltedCard";
import Threads from "@/components/reactbits/Threads";
import CountUp from "@/components/reactbits/CountUp";

import {
  INITIAL_PRODUCTS,
  CATEGORIES_LIST,
  BRANDS_LIST,
  ProductItem,
} from "@/data/catalogue";

const HERO_DECK_CARDS = [
  {
    tag: "2K REFINISH",
    title: "High-Solid Mirror Clearcoat",
    brand: "Esdee Paints",
    image: "/assets/product/p1.png",
    accent: "#532C8C",
    badge: "2:1 Hardener Mix",
  },
  {
    tag: "ABRASIVES",
    title: "Cubitron II 737U Precision Discs",
    brand: "3M",
    image: "/assets/product/p3.png",
    accent: "#E1251B",
    badge: "30% Faster Cut",
  },
  {
    tag: "SPRAY SYSTEM",
    title: "PPS Series 2.0 Closed Cup",
    brand: "3M",
    image: "/assets/product/p4.png",
    accent: "#F36F21",
    badge: "70% Less Solvent",
  },
  {
    tag: "DETAILING",
    title: "Perfect-It 1-Step Fast Cut",
    brand: "3M",
    image: "/assets/product/p2.png",
    accent: "#0077C0",
    badge: "P3000 Scratch Removal",
  },
];

const FLOWING_CATEGORIES: FlowingMenuItem[] = CATEGORIES_LIST.map((cat, idx) => ({
  text: cat.name,
  link: `/${cat.slug}`,
  image: INITIAL_PRODUCTS[idx % INITIAL_PRODUCTS.length]?.image || "/assets/product/p1.png",
  marquee: `${cat.name.toUpperCase()} · ${cat.count.toUpperCase()} · ${cat.description.toUpperCase()}`,
  meta: cat.count,
}));

const BRAND_LOGOS: LogoItem[] = BRANDS_LIST.map((b) => ({
  src: b.logo,
  alt: `${b.name} Official Partner`,
  title: b.name,
  href: `/brands/${b.slug}`,
}));

const PRODUCT_BADGE_STYLES = [
  { pill: "bg-[#F5F0FC] text-[#532C8C] border-[#532C8C]/20", btn: "bg-[#532C8C] hover:bg-[#36195E]", glare: "#7846C4" },
  { pill: "bg-[#FFF6F0] text-[#F36F21] border-[#F36F21]/25", btn: "bg-[#F36F21] hover:bg-[#D95B14]", glare: "#F7941D" },
  { pill: "bg-[#EFF8FF] text-[#0077C0] border-[#0077C0]/20", btn: "bg-[#0077C0] hover:bg-[#005B94]", glare: "#1FA2E0" },
];

export default function HomePage() {
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);

  const handleToggleCompare = (product: ProductItem) => {
    setComparedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
      if (prev.length >= 4) {
        alert("You can compare a maximum of 4 products at once.");
        return prev;
      }
      return [...prev, product];
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#0D0E14]">
      <TopContactBar />
      <Header />

<<<<<<< HEAD
      {/* 1. WEBGL THREADS HERO + 3D TILTED ATELIER SHOWCASE */}
      <section className="relative bg-[#0D0E14] text-white overflow-hidden min-h-[520px] lg:h-[calc(80vh-83px)] lg:min-h-[480px] lg:max-h-[600px] flex items-center">
        {/* React Bits WebGL Threads Shader in TCG Logo Colors */}
        <div className="absolute inset-0 z-0 opacity-80">
          <Threads
            color="#F36F21"
            accentColor="#0077C0"
            amplitude={1.2}
            distance={0.28}
            enableMouseInteraction
          />
        </div>
=======
      {/* 1. TOP VIDEO HERO BANNER */}
      <section className="relative text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b-4 border-[#17479E] overflow-hidden min-h-[550px] flex items-center">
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
>>>>>>> a792eaea43977728e011c00d47861980814207fb

        {/* Contrast Scrim for Crisp Readability */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 25% 50%, rgba(13,14,20,0.72) 0%, rgba(13,14,20,0.45) 55%, rgba(13,14,20,0.75) 100%)",
          }}
        />

<<<<<<< HEAD
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 w-full">
          <div className="max-w-2xl space-y-5">
            <div className="space-y-0.5">
              <BlurText
                text="Precision in Every Drop."
                delay={70}
                animateBy="words"
                direction="bottom"
                effect="blur"
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.025em] leading-[1.06] text-white"
              />
              <BlurText
                text="Perfection on Every Surface."
                delay={90}
                animateBy="words"
                direction="bottom"
                effect="zoom"
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.025em] leading-[1.06] text-[#F7941D]"
              />
            </div>

            <p className="text-sm sm:text-base text-white/75 max-w-lg leading-relaxed">
              Authorized automotive &amp; industrial paint systems, abrasives, and computerized colour matching in Pune.
=======
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="max-w-3xl space-y-6">
            {/* Badge with vibrant luminous border & gold/cyan hint */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-[#6EE7B7]/70 shadow-[0_0_15px_rgba(23, 71, 158, 0.35)] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A7F3D0] via-[#17479E] to-[#67E8F9] text-xs font-extrabold tracking-widest uppercase">
                Corporate Automotive & Industrial Paint Supplier · Pune
              </span>
            </div>

            {/* Main Headline: Pristine White into Galaxy Paint Gradient (Gold -> Coral -> Cyan/Blue) */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
              <span className="text-white">
                PRECISION IN EVERY DROP,
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#FF8C69] via-50% via-[#67E8F9] to-[#38BDF8] filter drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                PERFECTION ON EVERY SURFACE.
              </span>
            </h1>

            {/* Subtitle with frosted backdrop highlight */}
            <p className="text-base sm:text-lg text-slate-100 max-w-2xl font-normal leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] bg-black/25 backdrop-blur-[2px] p-2.5 rounded-lg border border-white/10">
              Serving garages, bodyshops, industrial manufacturers, and detailing studios in Pimpri-Chinchwad & Pune. Discover world-class paints, high-precision abrasives, polishing compounds, and custom shade matching.
>>>>>>> a792eaea43977728e011c00d47861980814207fb
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  href="/products"
                  className="group px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F36F21] to-[#E1251B] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-[0_14px_30px_-8px_rgba(243,111,33,0.6)] inline-flex items-center gap-2.5 transition-all"
                >
                  <span>Explore Catalogue</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <Link
                  href="/request-a-quote"
                  className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#0D0E14] border border-white/25 font-bold text-xs uppercase tracking-wider backdrop-blur-md inline-flex items-center gap-2 transition-all duration-300"
                >
                  <span>Request Quotation</span>
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AUTHORIZED BRAND PRINCIPALS — REACT BITS LOGOLOOP */}
      <section className="py-12 bg-white border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#532C8C]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#525563]">
              Authorized Brand Principals · Genuine Direct Supply
            </span>
          </div>
          <Link
            href="/brands"
            className="text-xs font-bold text-[#0D0E14] hover:text-[#F36F21] inline-flex items-center gap-1 transition-colors"
          >
            <span>Explore All Brands</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <LogoLoop
          logos={BRAND_LOGOS}
          speed={55}
          direction="left"
          logoHeight={46}
          gap={64}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutColor="#FFFFFF"
          ariaLabel="Authorized Brand Partners"
        />
      </section>

      {/* 3. PRODUCT CATEGORIES — REACT BITS FLOWING MENU */}
      <section className="py-20 sm:py-24 bg-[#0D0E14] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] font-bold text-[#F7941D] tracking-[0.18em] uppercase block mb-2">
                01 — Complete Systems
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Explore Our Solutions
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-mono uppercase tracking-wider text-white/80 hover:text-[#F36F21] inline-flex items-center gap-2 transition-colors shrink-0"
            >
              <span>Full Product Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="w-full" style={{ height: "540px" }}>
          <FlowingMenu
            items={FLOWING_CATEGORIES}
            speed={14}
            textColor="#FFFFFF"
            bgColor="#0D0E14"
            marqueeBgColor="#F36F21"
            marqueeTextColor="#FFFFFF"
            borderColor="rgba(255,255,255,0.12)"
            showIndex
            showArrow
            align="left"
            imageShape="pill"
          />
        </div>
      </section>

      {/* 4. INTERACTIVE SHADE STUDIO (LIVE PIGMENT LAB) */}
      <section className="py-20 sm:py-24 bg-[#FAF9F7] border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <KineticReveal>
            <InteractiveShadeStudio />
          </KineticReveal>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS — 3D TILTED CARDS WITH GLARE */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <KineticReveal>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-14 pb-8 border-b border-[#E6E4DF]">
              <div>
                <span className="font-mono text-[11px] font-bold text-[#0077C0] tracking-[0.18em] uppercase block mb-2">
                  02 — Trade Certified Portfolio
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0D0E14] tracking-tight">
                  Featured Paint &amp; Refinish Systems
                </h2>
                <p className="text-sm text-[#525563] mt-2.5 max-w-2xl leading-relaxed">
                  Hover to inspect 3D depth, compare technical specs side-by-side, or request commercial pricing.
                </p>
              </div>
              <Link
                href="/products"
<<<<<<< HEAD
                className="px-6 py-3 rounded-full bg-[#0D0E14] hover:bg-[#532C8C] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md shrink-0 inline-flex items-center gap-2"
=======
                className="px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#38BDF8] via-[#17479E] to-[#0D9488] hover:brightness-110 text-black font-extrabold text-sm uppercase tracking-wider shadow-[0_0_20px_rgba(56, 189, 248,0.4)] inline-flex items-center gap-2 transition-transform hover:scale-105 active:scale-95"
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              >
                <span>View All {INITIAL_PRODUCTS.length}+ Systems</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </KineticReveal>

<<<<<<< HEAD
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {INITIAL_PRODUCTS.slice(0, 6).map((prod, idx) => {
              const style = PRODUCT_BADGE_STYLES[idx % PRODUCT_BADGE_STYLES.length];
              const isCompared = comparedProducts.some((p) => p.id === prod.id);

              return (
                <KineticReveal key={prod.id} delay={idx * 70}>
                  <div className="flex flex-col h-full rounded-3xl bg-[#FAF9F7] border border-[#E6E4DF] p-5 hover:border-[#0D0E14]/25 transition-colors">
                    {/* 3D Tilted Visual Stage */}
                    <TiltedCard
                      containerHeight="250px"
                      containerWidth="100%"
                      rotateAmplitude={10}
                      scaleOnHover={1.03}
                      glare={0.28}
                      glareColor={style.glare}
                      radius="18px"
                      showTooltip={false}
                      className="bg-white border border-[#E6E4DF] rounded-2xl overflow-hidden"
                    >
                      <div className="w-full h-full flex flex-col justify-between p-4 bg-white">
                        <div className="flex items-center justify-between">
                          <Image
                            src={prod.brandLogo || "/assets/logo/TCG_Logo.png"}
                            alt={prod.brand}
                            width={76}
                            height={24}
                            className="object-contain max-h-5 w-auto"
                          />
                          <span className="font-mono text-[11px] font-bold text-[#525563]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="flex-1 flex items-center justify-center py-2">
=======
            {/* Verified highlights bar with jewel badge accents */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/20 text-xs font-semibold">
              <div className="flex items-center gap-2.5 bg-black/30 px-3 py-1.5 rounded-md border border-sky-400/30 backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span className="text-blue-100">Genuine Brand Supply</span>
              </div>
              <div className="flex items-center gap-2.5 bg-black/30 px-3 py-1.5 rounded-md border border-cyan-400/30 backdrop-blur-sm">
                <CheckCircle2 className="w-4 h-4 text-[#67E8F9] shrink-0" />
                <span className="text-cyan-100">B2B & Retail Direct Pricing</span>
              </div>
              <div className="flex items-center gap-2.5 bg-black/30 px-3 py-1.5 rounded-md border border-sky-400/30 backdrop-blur-sm col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#6EE7B7] shrink-0" />
                <span className="text-blue-100">Pune / Pimpri Fast Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED BRANDS (Document 04, Page 01) */}
      <section className="py-14 bg-slate-50/80 border-b border-slate-200/90 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-[#17479E] tracking-widest uppercase flex items-center gap-1.5 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#17479E] animate-pulse" />
                Reputed Portfolio &middot; Authorized Partners
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                Featured Brand Principals
              </h2>
            </div>
            <Link
              href="/brands"
              className="text-xs font-bold text-[#01326F] hover:text-[#17479E] flex items-center gap-1.5 transition group"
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
                className="group relative p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-blue-600/15 hover:-translate-y-2.5 hover:border-blue-600/50 active:scale-95 transition-all duration-350 ease-out text-center flex flex-col justify-between items-center h-40 cursor-pointer overflow-hidden"
              >
                {/* Top Subtle Emerald Glow Hover Line */}
                <div className="absolute top-0 inset-x-6 h-0.5 bg-gradient-to-r from-blue-600/0 via-blue-600/50 to-sky-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />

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
                  <h3 className="font-bold text-xs text-[#01326F] group-hover:text-[#17479E] transition-colors truncate">
                    {brand.name}
                  </h3>
                  <ArrowRight className="w-3 h-3 text-[#17479E] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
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
              <span className="text-xs font-bold text-[#17479E] tracking-widest uppercase">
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
              className="text-xs font-bold text-[#111111] hover:text-[#17479E] flex items-center gap-1.5 transition shrink-0 uppercase tracking-wider"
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
                    <div className="w-12 h-12 rounded-xl bg-[#F3F3F3] group-hover:bg-[#111111] text-[#111111] group-hover:text-[#17479E] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <CategoryIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#111111] group-hover:text-[#17479E] transition-colors">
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
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111] group-hover:text-[#17479E] transition-colors">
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
              <span className="text-xs font-bold text-[#17479E] tracking-widest uppercase">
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
              className="px-5 py-2.5 rounded-lg bg-[#111111] hover:bg-black text-[#17479E] font-bold text-xs uppercase tracking-wider transition shadow-md shrink-0 flex items-center gap-2"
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
                          <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-[#17479E]/30 blur-2xl pointer-events-none" />
                          <div className="absolute -bottom-12 -right-12 w-56 h-56 rounded-full bg-cyan-400/20 blur-2xl pointer-events-none" />

>>>>>>> a792eaea43977728e011c00d47861980814207fb
                          <Image
                            src={prod.image}
                            alt={prod.name}
                            width={240}
                            height={170}
                            className="object-contain max-h-36 w-auto drop-shadow-[0_14px_24px_rgba(13,14,20,0.16)]"
                          />
<<<<<<< HEAD
=======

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
                              <span className="text-[10px] font-bold text-[#17479E] uppercase tracking-wider bg-black/60 px-2 py-0.5 rounded border border-[#17479E]/40 backdrop-blur-sm">
                                {prod.category}
                              </span>
                              <span className="text-[10px] text-gray-200 font-medium hidden sm:inline-block">
                                Trade Certified Spec
                              </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow leading-tight group-hover:text-[#17479E] transition-colors">
                              <Link href={`/products/${prod.slug}`}>
                                {prod.name}
                              </Link>
                            </h3>
                          </div>
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                        </div>
                      </div>
                    </TiltedCard>

                    {/* Card Details */}
                    <div className="pt-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span
                          className={`inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${style.pill}`}
                        >
                          {prod.category}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#0D0E14] leading-snug">
                          <Link
                            href={`/products/${prod.slug}`}
                            className="hover:text-[#532C8C] transition-colors"
                          >
                            {prod.name}
                          </Link>
                        </h3>
                        <p className="text-xs text-[#525563] line-clamp-2 leading-relaxed">
                          {prod.shortDescription}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E6E4DF] flex items-center justify-between gap-2">
                        <button
                          onClick={() => handleToggleCompare(prod)}
                          className={`py-2 px-3.5 rounded-full border text-[11px] font-bold transition cursor-pointer ${
                            isCompared
                              ? "bg-[#0D0E14] text-white border-[#0D0E14]"
                              : "bg-white text-[#0D0E14] border-[#E6E4DF] hover:border-[#0D0E14]"
                          }`}
                        >
                          {isCompared ? "Comparing" : "Compare"}
                        </button>

<<<<<<< HEAD
                        <Link
                          href={`/request-a-quote?product=${encodeURIComponent(prod.name)}`}
                          className={`py-2 px-4 rounded-full ${style.btn} text-white font-bold text-[11px] uppercase tracking-wider transition inline-flex items-center gap-1.5`}
                        >
                          <span>Get Quote</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </KineticReveal>
=======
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
                                    ? "bg-[#111111] text-[#17479E] border-[#111111]"
                                    : "bg-white text-gray-700 border-gray-300 hover:border-black"
                                }`}
                              >
                                {comparedProducts.some((p) => p.id === prod.id) ? "Comparing" : "Compare"}
                              </button>

                              <Link
                                href={`/request-a-quote?product=${encodeURIComponent(prod.name)}`}
                                className="py-1.5 px-4 rounded bg-[#17479E] hover:bg-[#01326F] text-white font-bold text-xs uppercase tracking-wider transition shadow-sm whitespace-nowrap inline-flex items-center gap-1.5"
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
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[#17479E] hover:text-[#01326F] uppercase tracking-wider pt-1 ${
                          !isLeft ? "flex-row-reverse" : ""
                        }`}
                      >
                        <span>Inspect Specs</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </ScrollAnimatedCard>
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              );
            })}
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* 6. INDUSTRIES WE SERVE — REACT BITS SPOTLIGHT CARDS */}
      <section className="py-20 sm:py-24 bg-[#0D0E14] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <KineticReveal>
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="font-mono text-[11px] font-bold text-[#1FA2E0] tracking-[0.18em] uppercase">
                03 — Tailored Systems
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Industries &amp; Clients We Serve
              </h2>
              <p className="text-sm text-white/65">
                Dedicated supply lines for automotive bodyshops, industrial fabricators, detailing studios, and trade dealers.
              </p>
            </div>
          </KineticReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <SpotlightCard
              spotlightColor="rgba(243, 111, 33, 0.28)"
              borderGlow={0.8}
              theme="dark"
              className="rounded-3xl p-7 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#F36F21]/15 border border-[#F36F21]/30 flex items-center justify-center text-[#F7941D] mb-6">
                  <Car className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  Automotive Body Shops
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  Complete crash repair supplies: 2K putty, high-build surfacers, OEM basecoats, and scratch-resistant clears.
                </p>
              </div>
              <Link
                href="/industries-we-serve"
                className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/70 hover:text-[#F7941D] transition-colors"
              >
                <span>Bodyshop Systems</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(0, 119, 192, 0.30)"
              borderGlow={0.8}
              theme="dark"
              className="rounded-3xl p-7 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0077C0]/15 border border-[#0077C0]/35 flex items-center justify-center text-[#1FA2E0] mb-6">
                  <Factory className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  Industrial Manufacturing
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  Heavy structural epoxies, polyurethane finishes, pipeline coatings, and industrial equipment primers.
                </p>
              </div>
              <Link
                href="/industrial-paints"
                className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/70 hover:text-[#1FA2E0] transition-colors"
              >
                <span>Industrial Systems</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(120, 70, 196, 0.32)"
              borderGlow={0.8}
              theme="dark"
              className="rounded-3xl p-7 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#532C8C]/25 border border-[#7846C4]/40 flex items-center justify-center text-[#A57CE8] mb-6">
                  <RotaryBufferIcon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  Detailing &amp; Ceramic Studios
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  High-tier rubbing compounds, polishing pads, microfibres, and premium gloss-restoring solutions.
                </p>
              </div>
              <Link
                href="/polishing-finishing"
                className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/70 hover:text-[#A57CE8] transition-colors"
              >
                <span>Detailing Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </SpotlightCard>

            <SpotlightCard
              spotlightColor="rgba(225, 37, 27, 0.28)"
              borderGlow={0.8}
              theme="dark"
              className="rounded-3xl p-7 flex flex-col justify-between min-h-[260px]"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#E1251B]/15 border border-[#E1251B]/35 flex items-center justify-center text-[#FF6B63] mb-6">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2">
                  Workshops &amp; Dealers
                </h3>
                <p className="text-xs text-white/65 leading-relaxed">
                  Bulk trade discounts, fast local Pune deliveries, and consistent shade matching for regular supply needs.
                </p>
              </div>
              <Link
                href="/request-a-quote"
                className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/70 hover:text-[#FF6B63] transition-colors"
              >
                <span>Commercial Supply</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA WITH REACT BITS WEBGL COLORBENDS SHADER */}
      <section className="relative bg-[#0D0E14] text-white py-24 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-65">
          <ColorBends
            colors={["#532C8C", "#F36F21", "#0077C0", "#E1251B", "#F7941D"]}
            rotation={28}
            speed={0.25}
            scale={1.15}
            frequency={1.2}
            warpStrength={1.0}
            mouseInfluence={0.6}
            parallax={0.35}
            noise={0.04}
            intensity={1.1}
            bandWidth={1.1}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <KineticReveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F7941D] block mb-3">
              Partner With The Colour Galaxy
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Ready to Streamline Your Paint &amp; Refinish Requirements?
            </h2>
            <p className="text-sm sm:text-base text-white/75 max-w-2xl mx-auto mt-4 leading-relaxed">
              Contact our product specialists in Pimpri-Chinchwad today. Request quotes for specific parts or submit bulk requirement sheets.
            </p>
            <div className="pt-7 flex flex-wrap justify-center gap-4">
              <MagneticButton>
                <Link
                  href="/request-a-quote"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#F36F21] to-[#E1251B] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider transition shadow-[0_14px_35px_-10px_rgba(243,111,33,0.6)] inline-flex items-center gap-2"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <Link
                href="/technical-resources"
                className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md font-bold text-xs uppercase tracking-wider transition inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-[#1FA2E0]" />
                <span>Download Catalogues</span>
              </Link>
            </div>
          </KineticReveal>
=======
      {/* 5. INDUSTRIES WE SERVE */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold text-[#17479E] tracking-widest uppercase">Tailored Systems</span>
          <h2 className="text-3xl font-extrabold text-[#111111]">Industries & Clients We Serve</h2>
          <p className="text-sm text-[#555555]">
            Supplying automotive refinishers, multi-brand workshops, factories, detailing studios, and commercial fabricators.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <InteractiveTiltCard delayIndex={0}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#17479E] mb-5 group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300">
                <Car className="w-6 h-6 text-[#17479E]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#17479E] transition-colors">
                Automotive Body Shops
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Complete crash repair supplies: 2K putty, high-build surfacers, OEM basecoats, and scratch-resistant clears.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#17479E] transition-colors">
              <span>Bodyshop Systems</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>

          <InteractiveTiltCard delayIndex={1}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#17479E] mb-5 group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300">
                <Factory className="w-6 h-6 text-[#17479E]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#17479E] transition-colors">
                Industrial Manufacturing
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Heavy structural epoxies, polyurethane finishes, pipeline coatings, and industrial equipment primers.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#17479E] transition-colors">
              <span>Industrial Systems</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>

          <InteractiveTiltCard delayIndex={2}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#17479E] mb-5 group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300">
                <RotaryBufferIcon className="w-6 h-6 text-[#17479E]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#17479E] transition-colors">
                Detailing & Ceramic Studios
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                High-tier rubbing compounds, polishing pads, microfibres, and premium gloss-restoring solutions.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#17479E] transition-colors">
              <span>Detailing Solutions</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>

          <InteractiveTiltCard delayIndex={3}>
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#17479E] mb-5 group-hover:scale-110 group-hover:bg-blue-50 transition-all duration-300">
                <Wrench className="w-6 h-6 text-[#17479E]" />
              </div>
              <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#17479E] transition-colors">
                Workshops & Dealers
              </h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Bulk trade discounts, fast local Pune deliveries, and consistent shade matching for regular supply needs.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#17479E] transition-colors">
              <span>Commercial Supply</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </InteractiveTiltCard>
        </div>
      </section>

      {/* 6. CALL TO ACTION & CATALOGUE DOWNLOAD */}
      <section className="bg-[#111111] text-white py-16 px-4 sm:px-6 lg:px-8 border-t-2 border-[#17479E]">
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
              className="px-8 py-3.5 rounded bg-[#17479E] hover:bg-[#01326F] text-white font-extrabold text-xs uppercase tracking-wider transition shadow-lg"
            >
              Request a Quotation
            </Link>
            <Link
              href="/technical-resources"
              className="px-8 py-3.5 rounded bg-transparent hover:bg-[#222222] text-white border border-gray-600 font-bold text-xs uppercase tracking-wider transition inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#17479E]" />
              Download Catalogues
            </Link>
          </div>
>>>>>>> a792eaea43977728e011c00d47861980814207fb
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
      <ComparisonTray
        items={comparedProducts}
        onRemove={(id) =>
          setComparedProducts((prev) => prev.filter((p) => p.id !== id))
        }
        onClear={() => setComparedProducts([])}
      />
    </div>
  );
}
