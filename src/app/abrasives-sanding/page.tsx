import Link from "next/link";
import { ChevronRight, ArrowRight, Layers, ShieldCheck, CheckCircle2, Disc, Zap } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { listManagedProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Abrasives & Sanding Products | The Colour Galaxy | Pune",
  description: "Norton and 3M sanding discs, dry sanding rolls, abrasive sheets, and foam interfaces in Pune.",
};

export default async function AbrasivesSandingPage() {
  const products = await listManagedProducts({
    category: "Abrasives & Sanding",
  });

  const pillars = [
    {
      title: "Dry Machine Multi-Air Discs",
      badge: "P80 â€“ P800",
      description: "Ceramic grain self-sharpening abrasive discs engineered for maximum stock removal, anti-clogging stearate coatings, and dust-free sanding.",
      link: "/products?category=Abrasives+%26+Sanding"
    },
    {
      title: "Precision Waterproof Microfinishing Sheets",
      badge: "P1000 â€“ P3000",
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
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <SubpageHero
        eyebrow="Surface Preparation Â· 3M & Norton Saint-Gobain"
        title="Abrasives &"
        highlight="Sanding Solutions"
        description="High-efficiency hook-and-loop sanding discs, multi-hole dust extraction systems, ceramic grain abrasives, and waterproof sanding papers from Norton and 3M."
        breadcrumb={[{"label":"Products","href":"/products"},{"label":"Abrasives &amp; Sanding"}]}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Interactive 3D Architecture Spec Cards (Fully Clickable) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <Link key={idx} href={item.link} className="block h-full cursor-pointer focus:outline-none">
              <InteractiveTiltCard delayIndex={idx} className="h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#532C8C] bg-[#F5F0FC] px-2.5 py-0.5 rounded-full border border-[#532C8C]/20">
                      0{idx + 1} Â· GRIT
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0D0E14] mb-2 group-hover:text-[#532C8C] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#F36F21] font-semibold">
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
              <span className="text-xs font-bold text-[#532C8C] tracking-widest uppercase block">Sanding Inventory</span>
              <h2 className="text-2xl font-extrabold text-[#0D0E14]">Abrasive Discs, Sheets &amp; Rolls</h2>
            </div>
            <Link href="/products" className="text-xs font-bold text-[#F36F21] hover:text-[#532C8C] flex items-center gap-1.5 transition group">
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
        <div className="p-8 sm:p-10 rounded-2xl bg-[#F36F21] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#532C8C] shadow-2xl relative overflow-hidden group">
          <div className="space-y-2 text-center sm:text-left relative z-10">
            <h3 className="text-xl font-bold text-white tracking-tight">Need Bulk Box Rates on Norton &amp; 3M Abrasives?</h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              We supply carton packaging of 50-disc boxes and full 50m rolls directly to manufacturing factories and repair shops.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="px-6 py-3.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shrink-0 relative z-10"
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
