import Link from "next/link";
import { ChevronRight, ShieldAlert, Info } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Disclaimer & Legal Notice | The Colour Galaxy | Pune",
  description: "Product disclaimer, brand trademark notices, and technical data guidelines for The Colour Galaxy.",
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#10B981] font-semibold">Disclaimer</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <ShieldAlert className="w-3.5 h-3.5 text-[#10B981]" />
            Legal Notice
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Disclaimer
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-light">
            Trademark acknowledgements, technical representation notices, and safety guidelines.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-10 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">1. Brand Trademarks &amp; Authorised Dealership</h2>
          <p>
            All brand names, logos, and trademarks displayed on this site—including 3M, Norton (Saint-Gobain), Esdee Paints, Jotun, and Asian Paints—are the registered trademarks of their respective owners. The Colour Galaxy distributes genuine OEM and refinish materials as an authorized stockist and dealer in Pune, Maharashtra.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">2. Technical &amp; Safety Compliance</h2>
          <p>
            Technical Data Sheets (TDS) and Material Safety Data Sheets (MSDS) provided on this portal are for informational purposes based on manufacturer laboratory specs. Spray booth operators must wear certified organic vapour respirators and eye protection when handling solvent-borne 2K isocyanates.
          </p>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
