import Link from "next/link";
import { ChevronRight, ArrowRight, Layers, ShieldCheck, CheckCircle2, Sparkles, Disc, Zap } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { INITIAL_PRODUCTS } from "@/data/catalogue";

export const metadata = {
  title: "Abrasives & Sanding Products | The Colour Galaxy | Pune",
  description: "Norton and 3M sanding discs, dry sanding rolls, abrasive sheets, and foam interfaces in Pune.",
};

export default function AbrasivesSandingPage() {
  const products = INITIAL_PRODUCTS.filter((p) => p.category === "Abrasives & Sanding");

  const pillars = [
    {
      title: "Dry Machine Multi-Air Discs",
      badge: "P80 – P800",
      description: "Ceramic grain self-sharpening abrasive discs engineered for maximum stock removal, anti-clogging stearate coatings, and dust-free sanding.",
      link: "/products?category=Abrasives+%26+Sanding"
    },
    {
      title: "Precision Waterproof Microfinishing Sheets",
      badge: "P1000 – P3000",
      description: "Silicon carbide latex-backed waterproof paper for wet sanding clearcoats, nib removal, and seamless clearcoat blend lines.",
      link: "/products?category=Abrasives+%26+Sanding"
    },
    {
      title: "Soft Interface & Foam Contour Pads",
      badge: "BODY LINES",
      description: "Pressure-equalizing soft interface pads that prevent hard burn-through on vehicle body styling lines, contours, and edges.",
      link: "/request-a-quote?category=foam-pads"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <section className="bg-fluid-banner text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <Link href="/products" className="hover:text-[#10B981] transition">Products</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[#10B981] font-semibold">Abrasives &amp; Sanding</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Disc className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Surface Preparation · 3M &amp; Norton Saint-Gobain
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Abrasives &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 animate-text-shimmer">Sanding Solutions</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
            High-efficiency hook-and-loop sanding discs, multi-hole dust extraction systems, ceramic grain abrasives, and waterproof sanding papers from Norton and 3M.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Interactive 3D Architecture Spec Cards (Fully Clickable) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <Link key={idx} href={item.link} className="block h-full cursor-pointer focus:outline-none">
              <InteractiveTiltCard delayIndex={idx} className="h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#10B981] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      0{idx + 1} · GRIT
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#059669] font-semibold">
                  <span>Explore {item.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </InteractiveTiltCard>
            </Link>
          ))}
        </section>

        {/* Product Grid Area */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase block">Sanding Inventory</span>
              <h2 className="text-2xl font-extrabold text-[#111111]">Abrasive Discs, Sheets &amp; Rolls</h2>
            </div>
            <Link href="/products" className="text-xs font-bold text-[#0F172A] hover:text-[#10B981] flex items-center gap-1.5 transition group">
              <span>View Full Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        {/* Dynamic CTA Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981] shadow-2xl relative overflow-hidden group">
          <div className="space-y-2 text-center sm:text-left relative z-10">
            <h3 className="text-xl font-bold text-white tracking-tight">Need Bulk Box Rates on Norton &amp; 3M Abrasives?</h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              We supply carton packaging of 50-disc boxes and full 50m rolls directly to manufacturing factories and repair shops.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="px-6 py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] active:scale-95 text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shrink-0 relative z-10"
          >
            Get Bulk Abrasive Pricing
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
