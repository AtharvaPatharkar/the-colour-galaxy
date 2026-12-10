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
import FlexCarousel, { FlexCarouselItem } from "@/components/reactbits/FlexCarousel";
import Iridescence from "@/components/reactbits/Iridescence";
import SpecularButton from "@/components/reactbits/SpecularButton";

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
  marquee: `${cat.name.toUpperCase()} Â· ${cat.count.toUpperCase()} Â· ${cat.description.toUpperCase()}`,
  meta: cat.count,
}));

const BRAND_LOGOS: LogoItem[] = BRANDS_LIST.map((b) => ({
  src: b.logo,
  alt: `${b.name} Official Partner`,
  title: b.name,
  href: `/brands/${b.slug}`,
}));

const FEATURED_CAROUSEL_ITEMS: FlexCarouselItem[] = INITIAL_PRODUCTS.slice(0, 6).map((prod) => ({
  src: prod.image,
  alt: prod.name,
  title: prod.name,
  subtitle: `${prod.brand} · ${prod.category}`,
}));

const PRODUCT_BADGE_STYLES = [
  { pill: "bg-[#F5F0FC] text-[#532C8C] border-[#532C8C]/20", btn: "bg-[#532C8C] hover:bg-[#36195E]", glare: "#7846C4" },
  { pill: "bg-[#FFF6F0] text-[#F36F21] border-[#F36F21]/25", btn: "bg-[#F36F21] hover:bg-[#D95B14]", glare: "#F7941D" },
  { pill: "bg-[#EFF8FF] text-[#0077C0] border-[#0077C0]/20", btn: "bg-[#0077C0] hover:bg-[#005B94]", glare: "#1FA2E0" },
];

export default function HomePage() {
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const featuredProducts = INITIAL_PRODUCTS.slice(0, 6);
  const activeProduct = featuredProducts[activeProductIdx] ?? featuredProducts[0];
  const activeStyle = PRODUCT_BADGE_STYLES[activeProductIdx % PRODUCT_BADGE_STYLES.length];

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

      {/* 1. PEARLESCENT IRIDESCENCE HERO (LIGHT THEME) */}
      <section className="relative bg-[#FAF9F7] text-[#0D0E14] overflow-hidden min-h-[520px] lg:h-[calc(80vh-83px)] lg:min-h-[480px] lg:max-h-[600px] flex items-center border-b border-[#E6E4DF]">
        {/* React Bits Iridescence: Soft Pearlescent Liquid Paint Sheen */}
        <div className="absolute inset-0 z-0 opacity-65">
          <Iridescence
            color={[0.95, 0.91, 0.99]}
            mouseReact
            clickSwirl
            amplitude={0.12}
            speed={0.65}
            saturation={0.75}
            brightness={1.06}
            sheen={0.5}
          />
        </div>

        {/* Soft Alabaster Left Mist for Text Readability */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 22% 50%, rgba(250,249,247,0.78) 0%, rgba(250,249,247,0.25) 48%, transparent 78%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 w-full">
          <div className="max-w-2xl space-y-5">
            <div className="space-y-0.5">
              <BlurText
                text="Precision in Every Drop."
                delay={70}
                animateBy="words"
                direction="bottom"
                effect="blur"
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.025em] leading-[1.06] text-[#0D0E14]"
              />
              <BlurText
                text="Perfection on Every Surface."
                delay={90}
                animateBy="words"
                direction="bottom"
                effect="zoom"
                className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.025em] leading-[1.06] text-[#F36F21]"
              />
            </div>

            <p className="text-sm sm:text-base text-[#525563] max-w-lg leading-relaxed font-medium">
              Authorized automotive &amp; industrial paint systems, abrasives, and computerized colour matching in Pune.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link href="/products">
                <SpecularButton
                  size="md"
                  radius={999}
                  tint="#F36F21"
                  tintOpacity={0.92}
                  textColor="#FFFFFF"
                  lineColor="#F7941D"
                  baseColor="#F36F21"
                  intensity={1.15}
                  idleIntensity={0.45}
                  shineSize={12}
                  shineFade={34}
                  thickness={1.4}
                  glow={1.1}
                  followMouse
                  proximity={240}
                  className="font-bold text-xs uppercase tracking-wider"
                >
                  <span>Explore Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </SpecularButton>
              </Link>

              <Link href="/request-a-quote">
                <SpecularButton
                  size="md"
                  radius={999}
                  tint="#0D0E14"
                  tintOpacity={0.06}
                  textColor="#0D0E14"
                  lineColor="#532C8C"
                  baseColor="#CBD5E1"
                  intensity={1}
                  idleIntensity={0.35}
                  shineSize={10}
                  shineFade={34}
                  thickness={1.2}
                  glow={0.9}
                  followMouse
                  proximity={240}
                  className="font-bold text-xs uppercase tracking-wider"
                >
                  <span>Request Quotation</span>
                </SpecularButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AUTHORIZED BRAND PRINCIPALS â€” REACT BITS LOGOLOOP */}
      <section className="py-12 bg-white border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#532C8C]" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#525563]">
              Authorized Brand Principals Â· Genuine Direct Supply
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

      {/* 3. EXPLORE OUR SOLUTIONS — FULL-WIDTH LEFT-TO-RIGHT SLIDER & FLIP DESCRIPTION */}
      <section className="py-14 sm:py-16 bg-[#0D0E14] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] font-bold text-[#F7941D] tracking-[0.18em] uppercase block mb-2">
                01 &mdash; Complete Systems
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

        <div className="w-full divide-y divide-white/10 border-y border-white/10">
          {CATEGORIES_LIST.map((cat, idx) => {
            const accents = ["#532C8C", "#0077C0", "#F36F21", "#E1251B", "#F7941D", "#1FA2E0"];
            const accent = accents[idx % accents.length];

            return (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="group relative block w-full py-4 sm:py-5 overflow-hidden"
              >
                {/* Left-to-Right White Slider Wipe */}
                <div className="absolute inset-0 bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none" />

                {/* Left Accent Bar */}
                <span
                  className="absolute left-0 top-0 bottom-0 w-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                  style={{ backgroundColor: accent }}
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-between gap-6">
                  <div className="flex items-center gap-6 flex-1 min-w-0">
                    <span className="font-mono text-xs text-white/40 group-hover:text-[#0D0E14]/50 transition-colors shrink-0">
                      0{idx + 1}
                    </span>

                    {/* Flip-Card Swap: Title vanishes, Description appears */}
                    <div className="relative flex-1 min-h-[2rem] flex items-center overflow-hidden">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white transition-all duration-400 ease-out group-hover:opacity-0 group-hover:-translate-y-4">
                        {cat.name}
                      </h3>
                      <p className="absolute inset-y-0 left-0 flex items-center text-xs sm:text-base font-medium text-[#0D0E14] opacity-0 translate-y-4 transition-all duration-400 ease-out group-hover:opacity-100 group-hover:translate-y-0 pr-4">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-mono text-xs text-white/55 group-hover:text-[#F36F21] font-semibold transition-colors">
                      {cat.count}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-white/50 group-hover:text-[#0D0E14] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </div>
              </Link>
            );
          })}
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

      {/* 5. FEATURED PAINT & REFINISH SYSTEMS — REACT BITS FLEX CAROUSEL */}
      <section className="py-20 sm:py-24 bg-white border-b border-[#E6E4DF] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <KineticReveal>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-10 pb-8 border-b border-[#E6E4DF]">
              <div>
                <span className="font-mono text-[11px] font-bold text-[#0077C0] tracking-[0.18em] uppercase block mb-2">
                  02 &mdash; Trade Certified Portfolio
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0D0E14] tracking-tight">
                  Featured Paint &amp; Refinish Systems
                </h2>
              </div>
              <Link
                href="/products"
                className="px-6 py-3 rounded-full bg-[#0D0E14] hover:bg-[#532C8C] text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md shrink-0 inline-flex items-center gap-2"
              >
                <span>View All {INITIAL_PRODUCTS.length}+ Systems</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </KineticReveal>
        </div>

        <div className="w-full relative" style={{ height: "540px" }}>
          <FlexCarousel
            items={FEATURED_CAROUSEL_ITEMS}
            preset="liquid"
            intro="rise"
            cardHeight={0.55}
            gap={16}
            squeeze={0.2}
            radius={16}
            fit="natural"
            autoplay
            interval={4}
            captions
            focusOnClick
            captureWheel
          />
        </div>
      </section>

      {/* 6. INDUSTRIES WE SERVE — LIGHT THEME ASYMMETRIC BENTO GRID */}
      <section className="py-14 sm:py-16 bg-[#FAF9F7] text-[#0D0E14] border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <KineticReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#E6E4DF]">
              <div>
                <span className="font-mono text-[11px] font-bold text-[#532C8C] tracking-[0.18em] uppercase block mb-2">
                  03 &mdash; Tailored Systems
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0D0E14] tracking-tight">
                  Industries &amp; Clients We Serve
                </h2>
              </div>
              <p className="text-sm text-[#525563] max-w-md leading-relaxed">
                Dedicated supply lines for automotive bodyshops, industrial fabricators, detailing studios, and trade dealers.
              </p>
            </div>
          </KineticReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bento 1: Wide Featured (7 Cols) */}
            <div className="lg:col-span-7">
              <SpotlightCard
                spotlightColor="rgba(243, 111, 33, 0.16)"
                borderGlow={0.9}
                theme="light"
                className="h-full rounded-3xl p-6 bg-white border border-[#E6E4DF] flex flex-col justify-between min-h-[200px]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF6F0] border border-[#F36F21]/25 flex items-center justify-center text-[#F36F21]">
                      <Car className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#F36F21] font-bold">
                      01 &middot; Crash Repair &amp; OEM
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-[#0D0E14]">
                    Automotive Body Shops
                  </h3>
                  <p className="text-sm text-[#525563] leading-relaxed max-w-xl">
                    Complete crash repair supplies: 2K putty, high-build surfacers, OEM basecoats, and scratch-resistant clears engineered for zero-variance panel blending.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {["2K Putty", "High-Build Surfacers", "OEM Basecoats", "HS Clearcoats"].map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FAF9F7] border border-[#E6E4DF] text-[#272935]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/industries-we-serve"
                  className="mt-6 pt-4 border-t border-[#E6E4DF] flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#0D0E14] hover:text-[#F36F21] transition-colors"
                >
                  <span>Explore Bodyshop Systems</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </SpotlightCard>
            </div>

            {/* Bento 2: 5 Cols */}
            <div className="lg:col-span-5">
              <SpotlightCard
                spotlightColor="rgba(0, 119, 192, 0.16)"
                borderGlow={0.9}
                theme="light"
                className="h-full rounded-3xl p-6 bg-white border border-[#E6E4DF] flex flex-col justify-between min-h-[200px]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#EFF8FF] border border-[#0077C0]/25 flex items-center justify-center text-[#0077C0]">
                      <Factory className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#0077C0] font-bold">
                      02 &middot; Heavy Duty
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#0D0E14]">
                    Industrial Manufacturing
                  </h3>
                  <p className="text-sm text-[#525563] leading-relaxed">
                    Heavy structural epoxies, polyurethane finishes, pipeline coatings, and anti-corrosive equipment primers.
                  </p>
                </div>
                <Link
                  href="/industrial-paints"
                  className="mt-6 pt-4 border-t border-[#E6E4DF] flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#0D0E14] hover:text-[#0077C0] transition-colors"
                >
                  <span>Industrial Systems</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </SpotlightCard>
            </div>

            {/* Bento 3: 5 Cols */}
            <div className="lg:col-span-5">
              <SpotlightCard
                spotlightColor="rgba(83, 44, 140, 0.16)"
                borderGlow={0.9}
                theme="light"
                className="h-full rounded-3xl p-6 bg-white border border-[#E6E4DF] flex flex-col justify-between min-h-[195px]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#F5F0FC] border border-[#532C8C]/25 flex items-center justify-center text-[#532C8C]">
                      <RotaryBufferIcon className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#532C8C] font-bold">
                      03 &middot; Mirror Gloss
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-[#0D0E14]">
                    Detailing &amp; Ceramic Studios
                  </h3>
                  <p className="text-sm text-[#525563] leading-relaxed">
                    High-tier rubbing compounds, rotary &amp; DA polishing pads, microfibres, and gloss-restoring sealants.
                  </p>
                </div>
                <Link
                  href="/polishing-finishing"
                  className="mt-6 pt-4 border-t border-[#E6E4DF] flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#0D0E14] hover:text-[#532C8C] transition-colors"
                >
                  <span>Detailing Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </SpotlightCard>
            </div>

            {/* Bento 4: Wide 7 Cols */}
            <div className="lg:col-span-7">
              <SpotlightCard
                spotlightColor="rgba(225, 37, 27, 0.15)"
                borderGlow={0.9}
                theme="light"
                className="h-full rounded-3xl p-6 bg-white border border-[#E6E4DF] flex flex-col justify-between min-h-[195px]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#FFF1F0] border border-[#E1251B]/25 flex items-center justify-center text-[#E1251B]">
                      <Wrench className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#E1251B] font-bold">
                      04 &middot; B2B Trade &amp; Fleet
                    </span>
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-[#0D0E14]">
                    Workshops &amp; Trade Dealers
                  </h3>
                  <p className="text-sm text-[#525563] leading-relaxed max-w-xl">
                    Bulk trade discounts, fast local Pimpri-Chinchwad &amp; Pune deliveries, and consistent computerized shade matching for regular supply needs.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {["Bulk Trade Pricing", "Same-Day Pune Dispatch", "Spectro Shade Match"].map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FAF9F7] border border-[#E6E4DF] text-[#272935]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/request-a-quote"
                  className="mt-6 pt-4 border-t border-[#E6E4DF] flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#0D0E14] hover:text-[#E1251B] transition-colors"
                >
                  <span>Request Commercial Supply</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </SpotlightCard>
            </div>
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
              <Link href="/request-a-quote">
                <SpecularButton
                  size="lg"
                  radius={999}
                  tint="#F36F21"
                  tintOpacity={0.22}
                  textColor="#FFFFFF"
                  lineColor="#F7941D"
                  baseColor="#F36F21"
                  intensity={1.15}
                  idleIntensity={0.45}
                  shineSize={12}
                  shineFade={34}
                  thickness={1.4}
                  glow={1.1}
                  followMouse
                  proximity={250}
                  className="font-bold text-xs uppercase tracking-wider"
                >
                  <span>Request a Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </SpecularButton>
              </Link>
              <Link href="/technical-resources">
                <SpecularButton
                  size="lg"
                  radius={999}
                  tint="#ffffff"
                  tintOpacity={0.05}
                  textColor="#F5F5F5"
                  lineColor="#1FA2E0"
                  baseColor="#525252"
                  intensity={1}
                  idleIntensity={0.35}
                  shineSize={10}
                  shineFade={34}
                  thickness={1.2}
                  glow={1}
                  followMouse
                  proximity={250}
                  className="font-bold text-xs uppercase tracking-wider"
                >
                  <Download className="w-4 h-4 text-[#1FA2E0]" />
                  <span>Download Catalogues</span>
                </SpecularButton>
              </Link>
            </div>
          </KineticReveal>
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
