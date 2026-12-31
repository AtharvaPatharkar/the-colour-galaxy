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
import GlareHover from "@/components/reactbits/GlareHover";
import TiltedCard from "@/components/reactbits/TiltedCard";
import FlexCarousel, { FlexCarouselItem } from "@/components/reactbits/FlexCarousel";
import Iridescence from "@/components/reactbits/Iridescence";
import Threads from "@/components/reactbits/Threads";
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
  marquee: `${cat.name.toUpperCase()} · ${(cat.count || "").toUpperCase()} · ${cat.description.toUpperCase()}`,
  meta: cat.count || "",
}));

const BRAND_LOGOS: LogoItem[] = BRANDS_LIST.filter(
  (b, idx, arr) => arr.findIndex((x) => x.logo === b.logo) === idx
).map((b) => ({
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

const SHOWCASE_PRODUCT_IDS = ["p-22", "p-04", "p-05", "p-08", "p-13"];

const SHOWCASE_BRAND_COLORS: Record<string, string> = {
  Norton: "#17428C",
  "3M": "#FF0000",
  "Esdee Paints": "#E11D48",
  Greenovoc: "#10B981",
};

const SHOWCASE_PRODUCTS: ProductItem[] = SHOWCASE_PRODUCT_IDS.map((id) =>
  INITIAL_PRODUCTS.find((p) => p.id === id)
).filter((p): p is ProductItem => Boolean(p));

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
      <section className="relative bg-[#FAF9F7] text-[#0D0E14] overflow-hidden min-h-[304px] sm:min-h-[352px] lg:h-[calc(64vh-66px)] lg:min-h-[384px] lg:max-h-[480px] flex items-center border-b border-[#E6E4DF]">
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


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 w-full">
          <div className="max-w-2xl space-y-4">
            <div className="space-y-0.5">
              <BlurText
                text="Precision in Every Drop."
                delay={70}
                animateBy="words"
                direction="bottom"
                effect="blur"
                className="font-display text-2xl sm:text-[38px] lg:text-[43px] font-extrabold tracking-[-0.025em] leading-[1.06] text-[#0D0E14]"
              />
              <BlurText
                text="Perfection on Every Surface."
                delay={90}
                animateBy="words"
                direction="bottom"
                effect="zoom"
                className="font-display text-2xl sm:text-[38px] lg:text-[43px] font-extrabold tracking-[-0.025em] leading-[1.06] text-[#F36F21]"
              />
            </div>

            <p className="text-xs sm:text-[13px] text-[#525563] max-w-lg leading-relaxed font-medium">
              Authorized automotive &amp; industrial paint systems, abrasives, and computerized colour matching in Pune.
            </p>

            <div className="pt-1.5 flex flex-row flex-nowrap items-center gap-2 sm:gap-3">
              <Link href="/products" className="shrink-0">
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
                  className="font-bold !px-3.5 !py-2 sm:!px-[22px] sm:!py-[11px] !text-[10px] sm:!text-[11px] uppercase tracking-wider whitespace-nowrap"
                >
                  <span>Explore Catalogue</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </SpecularButton>
              </Link>

              <Link href="/request-a-quote" className="shrink-0">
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
                  className="font-bold !px-3.5 !py-2 sm:!px-[22px] sm:!py-[11px] !text-[10px] sm:!text-[11px] uppercase tracking-wider whitespace-nowrap"
                >
                  <span>Request Quotation</span>
                </SpecularButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CARDS SHOWCASE */}
      <section className="pt-0 pb-10 bg-[#FAF9F7] border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SHOWCASE_PRODUCTS.map((product) => {
              const brandColor = SHOWCASE_BRAND_COLORS[product.brand] || "#17479E";
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  aria-label={product.name}
                  className="group bg-white border border-[#E6E4DF] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out overflow-hidden relative flex flex-col"
                >
                  <div
                    className="relative p-5 flex items-center justify-center h-[200px] sm:h-[220px] overflow-hidden"
                    style={{
                      background: `radial-gradient(circle at 50% 55%, ${brandColor}14 0%, #F8FAFC 75%)`,
                    }}
                  >
                    <div className="w-full h-full relative flex items-center justify-center p-2">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={240}
                        height={180}
                        unoptimized
                        className="object-contain max-h-40 w-auto drop-shadow-sm group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300 ease-out"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. AUTHORIZED BRAND PRINCIPALS â€” REACT BITS LOGOLOOP */}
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

        {/* B2B 4-Brand Direct Storefront Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRANDS_LIST.map((b) => {
              const count = INITIAL_PRODUCTS.filter(
                (p) => p.brand.toLowerCase() === b.name.toLowerCase()
              ).length;
              const accent =
                b.slug === "norton"
                  ? "#17428C"
                  : b.slug === "3m"
                  ? "#FF0000"
                  : b.slug === "esdee-paints"
                  ? "#E11D48"
                  : "#10B981";
              return (
                <Link
                  key={b.slug}
                  href={`/brands/${b.slug}`}
                  className="group rounded-xl bg-[#FAF9F7] hover:bg-white p-5 transition-all duration-300 hover:shadow-md flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="h-10 w-24 relative flex items-center">
                      <Image
                        src={b.logo}
                        alt={`${b.name} Logo`}
                        width={96}
                        height={40}
                        unoptimized
                        className="object-contain max-h-9 w-auto"
                      />
                    </div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white"
                      style={{ backgroundColor: accent }}
                    >
                      {count} Products
                    </span>
                  </div>
                  <div>
                    <h3
                      className="text-base font-extrabold tracking-tight group-hover:underline"
                      style={{ color: accent }}
                    >
                      {b.name}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-1 line-clamp-2 leading-relaxed">
                      {b.tagline}
                    </p>
                  </div>
                  <div
                    className="text-xs font-bold flex items-center gap-1.5"
                    style={{ color: accent }}
                  >
                    <span>Shop {b.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. EXPLORE OUR SOLUTIONS — FULL-WIDTH DOTTED CANVAS + LEFT-TO-RIGHT SLIDER */}
      <section className="py-14 sm:py-16 bg-tcg-dotted text-[#0D0E14] border-b border-[#E6E4DF] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-[11px] font-bold text-[#F36F21] tracking-[0.18em] uppercase block mb-2">
                01 &mdash; Complete Systems
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0D0E14]">
                Explore Our Solutions
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-mono uppercase tracking-wider text-[#525563] hover:text-[#F36F21] inline-flex items-center gap-2 transition-colors shrink-0"
            >
              <span>Full Product Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="w-full divide-y divide-[#E6E4DF] border-y border-[#E6E4DF]">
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
                <div className="absolute inset-0 bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none shadow-sm" />

                {/* Left Accent Bar */}
                <span
                  className="absolute left-0 top-0 bottom-0 w-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                  style={{ backgroundColor: accent }}
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex items-center justify-between gap-6">
                  <div className="flex items-center gap-6 flex-1 min-w-0">
                    <span className="font-mono text-xs text-[#525563]/70 group-hover:text-[#0D0E14] transition-colors shrink-0">
                      0{idx + 1}
                    </span>

                    {/* Flip-Card Swap: Title vanishes, Description appears */}
                    <div className="relative flex-1 min-h-[2rem] flex items-center overflow-hidden">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D0E14] transition-all duration-400 ease-out group-hover:opacity-0 group-hover:-translate-y-4">
                        {cat.name}
                      </h3>
                      <p className="absolute inset-y-0 left-0 flex items-center text-xs sm:text-base font-medium text-[#0D0E14] opacity-0 translate-y-4 transition-all duration-400 ease-out group-hover:opacity-100 group-hover:translate-y-0 pr-4">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="font-mono text-xs text-[#525563] group-hover:text-[#F36F21] font-semibold transition-colors">
                      {cat.count}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[#525563] group-hover:text-[#0D0E14] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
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

        <div className="w-full relative h-[380px] sm:h-[460px] lg:h-[540px]">
          <FlexCarousel
            items={FEATURED_CAROUSEL_ITEMS}
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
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

      {/* 6. INDUSTRIES WE SERVE — COMPACT LIGHT GLARE BENTO STRIP */}
      <section className="py-10 sm:py-12 bg-[#FAF9F7] text-[#0D0E14] border-b border-[#E6E4DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#E6E4DF]">
            <div>
              <span className="font-mono text-[11px] font-bold text-[#532C8C] tracking-[0.18em] uppercase block mb-1">
                03 &mdash; Tailored Systems
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D0E14] tracking-tight">
                Industries &amp; Clients We Serve
              </h2>
            </div>
            <Link
              href="/industries-we-serve"
              className="text-xs font-mono uppercase tracking-wider text-[#525563] hover:text-[#F36F21] inline-flex items-center gap-1.5 transition-colors shrink-0"
            >
              <span>All Industries</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: "01",
                title: "Automotive Body Shops",
                desc: "2K putty, high-build surfacers, OEM basecoats & scratch-resistant clears.",
                href: "/industries-we-serve",
                tag: "Bodyshop Systems",
                color: "#F36F21",
                bg: "bg-[#FFF6F0]",
                border: "border-[#F36F21]/25",
                Icon: Car,
              },
              {
                num: "02",
                title: "Industrial Manufacturing",
                desc: "Structural epoxies, polyurethane finishes & anti-corrosive primers.",
                href: "/industrial-paints",
                tag: "Industrial Systems",
                color: "#0077C0",
                bg: "bg-[#EFF8FF]",
                border: "border-[#0077C0]/25",
                Icon: Factory,
              },
              {
                num: "03",
                title: "Detailing & Ceramic",
                desc: "Rubbing compounds, polishing pads, microfibres & gloss sealants.",
                href: "/polishing-finishing",
                tag: "Detailing Solutions",
                color: "#532C8C",
                bg: "bg-[#F5F0FC]",
                border: "border-[#532C8C]/25",
                Icon: RotaryBufferIcon,
              },
              {
                num: "04",
                title: "Workshops & Dealers",
                desc: "Bulk trade pricing, same-day Pune dispatch & spectro shade matching.",
                href: "/request-a-quote",
                tag: "Commercial Supply",
                color: "#E1251B",
                bg: "bg-[#FFF1F0]",
                border: "border-[#E1251B]/25",
                Icon: Wrench,
              },
            ].map((item) => {
              const Icon = item.Icon;
              return (
                <GlareHover
                  key={item.num}
                  width="100%"
                  height="auto"
                  background="#FFFFFF"
                  borderRadius="18px"
                  borderColor="#E6E4DF"
                  glareColor={item.color}
                  glareOpacity={0.22}
                  glareAngle={-35}
                  glareSize={220}
                  transitionDuration={650}
                  className="shadow-[0_2px_12px_-6px_rgba(13,14,20,0.06)] hover:shadow-[0_16px_32px_-12px_rgba(13,14,20,0.12)] transition-shadow"
                >
                  <Link
                    href={item.href}
                    className="w-full p-5 flex flex-col justify-between gap-4 text-left group"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-9 h-9 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center`}
                          style={{ color: item.color }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-mono text-[11px] font-bold text-[#525563]/60">
                          {item.num}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#0D0E14] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#525563] leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E6E4DF] flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#525563] group-hover:text-[#0D0E14] transition-colors">
                      <span>{item.tag}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </GlareHover>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA WITH DOTTED CANVAS & THREADS */}
      <section className="relative bg-tcg-dotted text-[#0D0E14] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-50">
          <Threads
            color="#532C8C"
            accentColor="#F36F21"
            amplitude={1.05}
            distance={0.24}
            enableMouseInteraction
          />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <KineticReveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#532C8C] font-bold block mb-3">
              Partner With The Colour Galaxy
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-[#0D0E14]">
              Ready to Streamline Your Paint &amp; Refinish Requirements?
            </h2>
            <p className="text-sm sm:text-base text-[#525563] max-w-2xl mx-auto mt-4 leading-relaxed font-medium">
              Contact our product specialists in Pimpri-Chinchwad today. Request quotes for specific parts or submit bulk requirement sheets.
            </p>
            <div className="pt-7 flex flex-wrap justify-center gap-4">
              <Link href="/request-a-quote">
                <SpecularButton
                  size="lg"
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
                  proximity={250}
                  className="font-bold text-xs uppercase tracking-wider"
                >
                  <Download className="w-4 h-4 text-[#0077C0]" />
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
