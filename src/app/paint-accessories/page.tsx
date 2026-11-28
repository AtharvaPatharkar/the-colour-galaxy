import Link from "next/link";
import { ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

export const metadata = {
  title: "Paint Accessories & Allied Consumables | The Colour Galaxy | Pune",
  description: "Masking tapes, paint strainers, mixing cups, spray gun accessories, and surface cleaners in Pune.",
};

export default function PaintAccessoriesPage() {
  const accessories = [
    { title: "High-Temperature Masking Tapes", desc: "Automotive automotive crepe tapes resistant to 120°C booth bake cycles with clean peel and zero adhesive residue." },
    { title: "Graduated Mixing Cups & Sticks", desc: "Solvent-resistant PP cups calibrated with 2:1, 4:1, and 5:1 volume scales for error-free hardener mixing." },
    { title: "Nylon Mesh Paint Strainers", desc: "Fine 125 & 190 micron cone strainers removing micro dust and agglomerations before gun filling." },
    { title: "Anti-Static Tack Rags", desc: "Tacky lint-free cloth picking up airborne dust particles and sanding residues prior to basecoat spraying." },
    { title: "Booth Protection Films", desc: "Electrostatic cling masking sheeting with paint absorption coating to prevent overspray flaking." },
    { title: "Degreasers & Wax Removers", desc: "Fast-evaporating solvent and waterborne cleaners eliminating silicones, road grime, and fingerprint grease." }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-[#10B981] transition">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#10B981] font-semibold">Paint Accessories</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#10B981]/20 border border-[#10B981] text-[#10B981] text-xs font-bold tracking-wider uppercase">
            Essential Consumables
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Paint Accessories & Allied Consumables
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            High-reliability body shop accessories that prevent contamination, ensure accurate mixing ratios, and maintain paint booth cleanliness.
          </p>
        </div>
      </section>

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
                    <span className="font-mono text-xs font-bold text-[#10B981] bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      0{idx + 1} · CONSUMABLE
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      OEM Grade
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#059669] font-semibold">
                  <span>View Stock &amp; Packaging</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </InteractiveTiltCard>
            </Link>
          ))}
        </section>

        <div className="p-8 rounded-2xl bg-[#111111] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981]">
          <div>
            <h3 className="text-lg font-bold">Bundle Accessories with Your Paint Order</h3>
            <p className="text-xs text-gray-300 mt-1">Combine masking tapes, cups, and strainers with your bulk paint shipment.</p>
          </div>
          <Link href="/request-a-quote?category=Paint+Accessories" className="px-6 py-3 rounded bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition shrink-0">
            Request Consumables Quote
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
