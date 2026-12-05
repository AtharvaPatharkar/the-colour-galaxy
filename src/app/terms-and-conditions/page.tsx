import Link from "next/link";
import { ChevronRight, FileCheck2, Scale, AlertCircle } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Terms & Conditions | The Colour Galaxy | Pune",
  description: "Commercial terms, warranty disclaimers, and shade approval conditions for The Colour Galaxy in Pimpri-Chinchwad, Pune.",
};

export default function TermsPage() {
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
            <span className="text-[#10B981] font-semibold">Terms &amp; Conditions</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Scale className="w-3.5 h-3.5 text-[#10B981]" />
            Commercial Terms
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-light">
            Commercial guidelines governing material supply, computerized shade approvals, delivery timelines, and warranty policies.
          </p>
        </div>
      </section>

      {/* Main Terms Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-10 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">1. Computerized Shade Formulations &amp; Test Cards</h2>
          <p>
            While our computerized spectrophotometer and calibrated scales deliver over 99.8% precision against OEM manufacturer formulas, batch variations in aging vehicle finishes may require manual tint adjustments. Bodyshops must spray a test card (spray-out panel) with complete 2K clearcoat application and inspect under daylight before full vehicle refinishing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">2. Product Storage &amp; Application Guidelines</h2>
          <p>
            Polyurethane 2K clearcoats, epoxy hardeners, and reactive thinners must be stored in cool, dry conditions between 18°C and 25°C away from direct sunlight. All products must be mixed strictly as per the specified Technical Data Sheet (TDS) ratios.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">3. Quotations, Pricing &amp; Dispatches</h2>
          <p>
            Quotations provided via our portal or WhatsApp are valid for 15 days from generation date. Same-day local dispatch across Pune and Pimpri-Chinchwad is subject to warehouse stock confirmation and order confirmation before 2:00 PM.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">4. Returns &amp; Replacement</h2>
          <p>
            Standard unopened packaging of branded consumables (3M pads, Norton discs, masking tapes) may be returned within 7 days. Custom-tinted paint batches mixed to client-specified OEM codes cannot be returned or cancelled once mixing has commenced.
          </p>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
