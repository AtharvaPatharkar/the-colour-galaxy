import Link from "next/link";
import { ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { listManagedProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Paint Accessories & Allied Consumables | The Colour Galaxy | Pune",
  description: "Masking tapes, paint strainers, mixing cups, spray gun accessories, and surface cleaners in Pune.",
};

export default async function PaintAccessoriesPage() {
  const products = await listManagedProducts({
    category: "Paint Accessories",
  });
  const accessories = [
    { title: "High-Temperature Masking Tapes", desc: "Automotive automotive crepe tapes resistant to 120°C booth bake cycles with clean peel and zero adhesive residue." },
    { title: "Graduated Mixing Cups & Sticks", desc: "Solvent-resistant PP cups calibrated with 2:1, 4:1, and 5:1 volume scales for error-free hardener mixing." },
    { title: "Nylon Mesh Paint Strainers", desc: "Fine 125 & 190 micron cone strainers removing micro dust and agglomerations before gun filling." },
    { title: "Anti-Static Tack Rags", desc: "Tacky lint-free cloth picking up airborne dust particles and sanding residues prior to basecoat spraying." },
    { title: "Booth Protection Films", desc: "Electrostatic cling masking sheeting with paint absorption coating to prevent overspray flaking." },
    { title: "Degreasers & Wax Removers", desc: "Fast-evaporating solvent and waterborne cleaners eliminating silicones, road grime, and fingerprint grease." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      <SubpageHero
        eyebrow="The Colour Galaxy"
        title="Paint Accessories & Allied Consumables"
        
        description="High-reliability body shop accessories that prevent contamination, ensure accurate mixing ratios, and maintain paint booth cleanliness."
        breadcrumb={[{"label":"Products","href":"/products"},{"label":"Paint Accessories"}]}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-16">
        {/* Interactive 3D Architecture Consumable Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessories.map((item, idx) => (
            <Link
              key={idx}
              href={`/products?category=${encodeURIComponent("Paint Accessories")}`}
              className="block group"
            >
              <InteractiveTiltCard delayIndex={idx} className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#532C8C] bg-[#F5F0FC] px-2.5 py-0.5 rounded-full border border-[#532C8C]/20">
                      0{idx + 1} · CONSUMABLE
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      OEM Grade
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0D0E14] mb-2 group-hover:text-[#532C8C] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#F36F21] font-semibold">
                  <span>View Stock &amp; Packaging</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </InteractiveTiltCard>
            </Link>
          ))}
        </section>

        {products.length > 0 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-4 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold text-[#532C8C] tracking-widest uppercase block">
                  Available Accessories
                </span>
                <h2 className="text-2xl font-extrabold text-[#0D0E14]">
                  Paint Accessories &amp; Thinners
                </h2>
              </div>
              <Link
                href="/products?category=Paint+Accessories"
                className="text-xs font-bold text-[#F36F21] hover:text-[#532C8C] flex items-center gap-1.5 transition group"
              >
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
        )}

        <div className="p-8 rounded-2xl bg-tcg-dotted text-[#0D0E14] border-t border-[#E6E4DF] flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#532C8C]">
          <div>
            <h3 className="text-lg font-bold">Bundle Accessories with Your Paint Order</h3>
            <p className="text-xs text-gray-300 mt-1">Combine masking tapes, cups, and strainers with your bulk paint shipment.</p>
          </div>
          <Link href="/request-a-quote?category=Paint+Accessories" className="px-6 py-3 rounded bg-[#532C8C] hover:bg-[#F36F21] text-white font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Consumables Quote
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
