import Link from "next/link";
import { ChevronRight, ArrowRight, Wrench, ShieldCheck, CheckCircle2, Layers } from "lucide-react";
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
  title: "Automotive Refinish Systems | The Colour Galaxy | Pune",
  description: "Body fillers, 2K surfacers, thinners, and crash repair refinishing solutions in Pimpri-Chinchwad, Pune.",
};

export default async function AutomotiveRefinishPage() {
  const products = await listManagedProducts({
    categories: ["Automotive Refinish", "Automotive Paints"],
  });

  const pillars = [
    {
      title: "Lightweight Polyester Body Fillers",
      badge: "FINE CONTOURING",
      description: "Soft-spreading, pinhole-resistant polyester body fillers for deep crash repair dent leveling, rapid feathering, and fine sculpting.",
      link: "/products?category=Automotive+Refinish"
    },
    {
      title: "Plastic Adhesion Promoters",
      badge: "SUBSTRATE BOND",
      description: "Specialized 1K adhesion primers providing permanent covalent bonding on PP, EPDM, and ABS automotive bumpers and trim plastics.",
      link: "/products?category=Automotive+Refinish"
    },
    {
      title: "Precision Refinish 2K Thinners",
      badge: "ATOMIZATION",
      description: "Graded reactive thinners engineered for high-temperature flow control, orange peel elimination, and optimal spray gun transfer efficiency.",
      link: "/request-a-quote?category=thinners"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <SubpageHero
        eyebrow="Crash Repair · Body Fillers · Leveling"
        title="Automotive"
        highlight="Refinishing Systems"
        description="Engineered materials for professional vehicle crash repair: lightweight polyester putties, high-build primer surfacers, plastic adhesion promoters, and specialty thinners."
        breadcrumb={[{"label":"Products","href":"/products"},{"label":"Automotive Refinish"}]}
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
                      0{idx + 1} · REPAIR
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
              <span className="text-xs font-bold text-[#532C8C] tracking-widest uppercase block">Repair Inventory</span>
              <h2 className="text-2xl font-extrabold text-[#0D0E14]">Refinishing &amp; Surface Repair Products</h2>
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
            <h3 className="text-xl font-bold text-white tracking-tight">Supplying Bodyshops Across Pimpri-Chinchwad &amp; Pune</h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Partner with us for weekly shop inventory replenishment, technician demos, and trade account discounts.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="px-6 py-3.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shrink-0 relative z-10"
          >
            Setup Workshop Account
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
