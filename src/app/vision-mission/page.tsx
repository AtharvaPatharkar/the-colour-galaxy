import Link from "next/link";
import { 
  Target, 
  Eye, 
  Award, 
  HeartHandshake, 
  ChevronRight, 
  ArrowRight,
  ShieldCheck, 
  CheckCircle2,
  Sparkles,
  Zap,
  Leaf,
  Layers,
  Check
} from "lucide-react";
import { SpectroShadeIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

export const metadata = {
  title: "Vision & Mission | The Colour Galaxy | Pune",
  description: "Read the long-term vision, mission, and core values of The Colour Galaxy — setting the standard for automotive refinish and industrial coatings.",
};

export default function VisionMissionPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <section className="bg-fluid-banner text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <Link href="/about-us" className="hover:text-[#10B981] transition">About Us</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[#10B981] font-semibold">Vision &amp; Mission</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Purpose, Responsibility &amp; Forward Vision
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Our Vision, Mission &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 animate-text-shimmer">Values</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
            Guiding principles engineered around technical excellence, sustainable surface protection, zero-defect formulations, and transparent commercial partnerships across Maharashtra.
          </p>
        </div>
      </section>

      {/* Sub-Navigation */}
      <div className="bg-[#F9F9F9] border-b border-[#E5E5E5] sticky top-20 z-30 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-3 text-xs font-bold uppercase tracking-wider">
          <Link href="/about-us" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Overview
          </Link>
          <Link href="/vision-mission" className="px-4 py-2 rounded-lg bg-[#0F172A] text-[#10B981] shadow-sm">
            Vision &amp; Mission
          </Link>
          <Link href="/why-choose-us" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Why Choose Us
          </Link>
          <Link href="/infrastructure" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Our Infrastructure
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-20">
        {/* Dual Cards: Vision & Mission with Kinetic Floating Hover Elevation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-emerald-500/15 border-2 border-slate-200/80 hover:border-emerald-500/60 group hover:-translate-y-2.5 transition-all duration-350 ease-out">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F2027] via-[#203A43] to-[#2C5364]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/85 backdrop-blur-[2px]" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />

            <div className="relative z-10 p-8 sm:p-10 text-white space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md text-[#6EE7B7] border border-white/20 flex items-center justify-center font-bold shadow-lg group-hover:scale-110 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/40 transition-all duration-300">
                  <Eye className="w-7 h-7 text-[#6EE7B7]" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#10B981]/25 text-[#6EE7B7] border border-[#10B981]/50 font-bold backdrop-blur-md">
                  VISION · 2030
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-[#6EE7B7] uppercase tracking-widest block">
                  Sustainable Long-Term Aspiration
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 drop-shadow tracking-tight">
                  Our Vision
                </h2>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed font-normal">
                To stand as the most dependable and technically sophisticated provider of automotive refinish systems, eco-conscious industrial coatings, and colour formulation engineering in Western India — celebrated for rigorous material authenticity, environmental consciousness, and trade craftsmanship.
              </p>

              <ul className="space-y-3 text-xs text-gray-200 pt-5 border-t border-white/15">
                <li className="flex items-center gap-3 group/item">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-[#6EE7B7] flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="group-hover/item:text-white transition-colors">Empowering workshops with global low-VOC and water-based standards</span>
                </li>
                <li className="flex items-center gap-3 group/item">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-[#6EE7B7] flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="group-hover/item:text-white transition-colors">Strict zero-compromise authenticity in materials and precision abrasives</span>
                </li>
                <li className="flex items-center gap-3 group/item">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-[#6EE7B7] flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="group-hover/item:text-white transition-colors">Engineering multi-substrate durability for industrial infrastructure</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Mission Card */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-emerald-500/15 border-2 border-slate-200/80 hover:border-emerald-500/60 group hover:-translate-y-2.5 transition-all duration-350 ease-out">
            <div className="absolute inset-0 bg-gradient-to-br from-[#2C5364] via-[#203A43] to-[#0F2027]" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/85 backdrop-blur-[2px]" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />

            <div className="relative z-10 p-8 sm:p-10 text-white space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md text-[#6EE7B7] border border-white/20 flex items-center justify-center font-bold shadow-lg group-hover:scale-110 group-hover:bg-emerald-500/20 group-hover:border-emerald-400/40 transition-all duration-300">
                  <Target className="w-7 h-7 text-[#6EE7B7]" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#10B981]/25 text-[#6EE7B7] border border-[#10B981]/50 font-bold backdrop-blur-md">
                  MISSION · ACTION
                </span>
              </div>

              <div>
                <span className="text-xs font-bold text-[#6EE7B7] uppercase tracking-widest block">
                  Everyday Operational Commitment
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 drop-shadow tracking-tight">
                  Our Mission
                </h2>
              </div>

              <p className="text-sm text-gray-200 leading-relaxed font-normal">
                To equip body shops, industrial coaters, and detailing specialists with rapid, on-demand access to certified surface systems, spectrophotometer shade matching, and technical troubleshooting — enabling every partner to execute flawless, long-lasting surface protection.
              </p>

              <ul className="space-y-3 text-xs text-gray-200 pt-5 border-t border-white/15">
                <li className="flex items-center gap-3 group/item">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-[#6EE7B7] flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="group-hover/item:text-white transition-colors">Same-day turnaround for automated vehicle shade dispensation</span>
                </li>
                <li className="flex items-center gap-3 group/item">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-[#6EE7B7] flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="group-hover/item:text-white transition-colors">Transparent quotation-based trade pricing tailored to production volumes</span>
                </li>
                <li className="flex items-center gap-3 group/item">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-[#6EE7B7] flex items-center justify-center shrink-0 border border-emerald-500/30">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className="group-hover/item:text-white transition-colors">Continuous stocking and batch consistency for industrial coating lines</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values Section: 3D Interactive Tilt & Moving Cards */}
        <div className="space-y-10 pt-10 border-t border-[#E5E5E5]">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">The Pillars of Our Business</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
              Core Principles &amp; Standards
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
              Our operational code balances technical precision with dependable commercial ethics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <InteractiveTiltCard delayIndex={0}>
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                  <ShieldCheck className="w-6 h-6 text-[#10B981]" />
                </div>
                <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                  Integrity &amp; Authenticity
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  We supply 100% genuine products directly sourced from certified manufacturers. Guaranteed zero adulterated or counterfeit batches.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
                <span>Verified Stock</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </InteractiveTiltCard>

            <InteractiveTiltCard delayIndex={1}>
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                  <SpectroShadeIcon className="w-6 h-6 text-[#10B981]" />
                </div>
                <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                  Precision &amp; Accuracy
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Whether formulating complex pearlescent automotive metallics or calculating substrate DFT specs, precision is our absolute benchmark.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
                <span>Delta-E Standard</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </InteractiveTiltCard>

            <InteractiveTiltCard delayIndex={2}>
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                  <HeartHandshake className="w-6 h-6 text-[#10B981]" />
                </div>
                <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                  Customer Commitment
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  We collaborate alongside paint technicians and manufacturing engineers with on-ground mixing ratios, flash-off times, and technical assistance.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
                <span>On-Ground Support</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </InteractiveTiltCard>

            <InteractiveTiltCard delayIndex={3}>
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] mb-5 group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                  <Award className="w-6 h-6 text-[#10B981]" />
                </div>
                <h3 className="font-bold text-base text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors">
                  Reliable Partnership
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Fast quotation response, volume-indexed invoicing, and immediate Pune inventory availability preventing expensive workshop downtime.
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-[#10B981] transition-colors">
                <span>Zero Downtime</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </InteractiveTiltCard>
          </div>
        </div>

        {/* CTA Banner with Gradient Accent & Micro-Bounces */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981] shadow-2xl relative overflow-hidden group hover:border-emerald-400 transition-colors">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 relative z-10 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Experience Our Quality &amp; Precision Standard
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Submit your specific product specifications or connect with our technical paint team in Pimpri-Chinchwad.
            </p>
          </div>
          <Link
            href="/request-a-quote"
            className="px-7 py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] active:scale-95 text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 shrink-0 relative z-10"
          >
            Request Quotation
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
