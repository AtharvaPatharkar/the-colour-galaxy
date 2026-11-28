import Link from "next/link";
import { 
  Building2, 
  Target, 
  ShieldCheck, 
  ChevronRight, 
  ArrowRight, 
  Layers,
  MapPin,
  CheckCircle2,
  Phone,
  Compass,
  Award,
  Sparkles,
  Zap,
  TrendingUp,
  Check
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

export const metadata = {
  title: "About Us | The Colour Galaxy | Paint & Refinish Solutions Pune",
  description: "Learn about The Colour Galaxy, premier supplier of automotive refinish, industrial paints, abrasives, and precision colour matching in Pimpri-Chinchwad, Pune.",
};

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <section className="bg-fluid-banner text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[#10B981] font-semibold">About Us</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-[#10B981]" style={{ animationDuration: '8s' }} />
            Corporate Profile &amp; Heritage
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 animate-text-shimmer">The Colour Galaxy</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
            Leading distributor & solution provider for Automotive Refinishing, Industrial Protective Coatings, Precision Sanding Abrasives, and Computerized Colour Matching in Pune.
          </p>
        </div>
      </section>

      {/* Quick Sub-Navigation with Smooth Active States */}
      <div className="bg-[#F9F9F9] border-b border-[#E5E5E5] sticky top-20 z-30 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-3 text-xs font-bold uppercase tracking-wider">
          <Link href="/about-us" className="px-4 py-2 rounded-lg bg-[#0F172A] text-[#10B981] shadow-sm">
            Overview
          </Link>
          <Link href="/vision-mission" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Vision & Mission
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
        {/* Section 1: Narrative & Corporate Panel */}
        <div className="relative">
          <div className="absolute -top-10 left-1/4 w-96 h-96 bg-gradient-to-tr from-emerald-500/10 via-teal-500/10 to-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch relative z-10">
            {/* Left Narrative Flow with Card Hover Motion */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                  <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">
                    Who We Are
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] leading-tight tracking-tight">
                  A Passion for Surface Perfection &amp; Professional Paint Systems
                </h2>

                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  Based in the industrial automotive heart of <strong className="text-black">Pimpri-Chinchwad, Pune</strong>, The Colour Galaxy was founded to bridge the gap between frontier paint technology and local automotive workshops, commercial refinishers, and industrial coaters.
                </p>

                <p className="text-sm text-gray-600 leading-relaxed">
                  We supply genuine automotive paints, high-solid 2K clearcoats, heavy-duty epoxy primers, dry sanding abrasives, rubbing compounds, and custom shade matching. Operating as an authorized technical partner, we elevate refinish quality and application productivity across the region.
                </p>
              </div>

              {/* 4 Interactive Animated Pillar Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="group p-5 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full inline-block">Pillar 01</span>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">Authorized Genuine Sourcing</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">100% factory-sealed original inventory direct from OEM manufacturing partners.</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center text-[11px] font-semibold text-blue-600 opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Direct Factory Supply</span>
                  </div>
                </div>

                <div className="group p-5 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded-full inline-block">Pillar 02</span>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">Precision Shade Formulations</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">Automated tinting dispensations with computerized spectrophotometer OEM matching.</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center text-[11px] font-semibold text-[#10B981] opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Computerized Accuracy</span>
                  </div>
                </div>

                <div className="group p-5 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full inline-block">Pillar 03</span>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">Wholesale &amp; Workshop Pricing</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">Competitive commercial bulk and tier rates engineered for bodyshops and fabricators.</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center text-[11px] font-semibold text-teal-600 opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Direct Trade Tier</span>
                  </div>
                </div>

                <div className="group p-5 rounded-xl border border-slate-200/80 bg-white hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full inline-block">Pillar 04</span>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">Expert Application Support</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">On-ground refinish guidance, technical data sheets, and surface prep troubleshooting.</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center text-[11px] font-semibold text-purple-600 opacity-80 group-hover:opacity-100 transition-opacity">
                    <span>Dedicated Assistance</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Highlights Panel */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-2xl border-2 border-[#10B981]/50 hover:border-[#10B981] transition-all duration-500 group">
              {/* Background Fluid Artwork */}
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('/assets/background/corporate_highlights.jpg')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/50 to-black/80 backdrop-blur-[2px]" />

              <div className="relative z-10 h-full w-full text-white p-7 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/20">
                    <div>
                      <span className="text-[10px] font-bold text-[#6EE7B7] uppercase tracking-wider block">
                        Enterprise DNA
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white drop-shadow">
                        Corporate Highlights
                      </h3>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#10B981]/30 text-[#6EE7B7] border border-[#10B981]/60 font-bold backdrop-blur-md">
                      TCG PUNE
                    </span>
                  </div>

                  {/* Flowing Information Stream */}
                  <div className="divide-y divide-white/15 text-xs">
                    <div className="py-3 flex items-start gap-3 hover:translate-x-1.5 transition-transform duration-200">
                      <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-md text-[#6EE7B7] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Strategic Location</span>
                        <p className="text-gray-200 mt-0.5 font-normal">Pimpri-Chinchwad, Pune, Maharashtra, India</p>
                      </div>
                    </div>

                    <div className="py-3 flex items-start gap-3 hover:translate-x-1.5 transition-transform duration-200">
                      <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-md text-[#6EE7B7] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Principal Brand Portfolio</span>
                        <p className="text-gray-200 mt-0.5 font-normal">3M, Norton Saint-Gobain, Esdee Paints, Jotun, Asian Paints PPG</p>
                      </div>
                    </div>

                    <div className="py-3 flex items-start gap-3 hover:translate-x-1.5 transition-transform duration-200">
                      <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-md text-[#6EE7B7] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <Compass className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Trade Business Model</span>
                        <p className="text-gray-200 mt-0.5 font-normal">Technical Consultation, Enquiry-Based Supply, Batch Bulk Rates</p>
                      </div>
                    </div>

                    <div className="py-3 flex items-start gap-3 hover:translate-x-1.5 transition-transform duration-200">
                      <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-md text-[#6EE7B7] border border-white/20 flex items-center justify-center shrink-0 font-bold shadow">
                        <Layers className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-bold text-white block text-xs drop-shadow-sm">Core Capabilities</span>
                        <p className="text-gray-200 mt-0.5 font-normal">Automotive 2K Systems, Heavy Anti-Corrosive Epoxies, Spectrophotometer Matching</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/request-a-quote"
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#10B981] via-[#6EE7B7] to-[#10B981] hover:brightness-110 active:scale-95 text-black font-black text-xs uppercase tracking-wider text-center block transition-all shadow-xl"
                >
                  Request a Trade Quotation
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Interactive Target Sectors with Row Motion */}
        <div className="space-y-10 pt-10 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">
                Target Sectors
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] mt-1 tracking-tight">
                Who Relies on Our Paint &amp; Refinish Systems
              </h2>
            </div>
            <Link
              href="/industries-we-serve"
              className="text-xs font-bold text-[#111111] hover:text-[#10B981] flex items-center gap-1.5 transition group"
            >
              <span>Explore All Industries</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Interactive Animated Sector Rows */}
          <div className="divide-y divide-gray-100">
            {/* Sector 1: Automobile Body Shops */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4 row-sweep-hover px-4 rounded-xl group">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-bold text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded">
                  01
                </span>
                <h3 className="text-lg font-bold text-[#111111] group-hover:text-[#10B981] transition-colors">
                  Automobile Body Shops
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                OEM paint supplies, high-build surfacers, quick-dry putties, and scratch-resistant clears for accident repairs and full restorations.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#automotive-body-shops"
                  className="text-xs font-semibold text-[#111111] group-hover:text-[#10B981] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Sector 2: Industrial Fabricators */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4 row-sweep-hover px-4 rounded-xl group">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-bold text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded">
                  02
                </span>
                <h3 className="text-lg font-bold text-[#111111] group-hover:text-[#10B981] transition-colors">
                  Industrial Fabricators
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                High-performance epoxy and polyurethane primers for pipelines, manufacturing machinery, structural steel, and plant assets.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#industrial-coatings"
                  className="text-xs font-semibold text-[#111111] group-hover:text-[#10B981] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Sector 3: Detailing Studios */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4 row-sweep-hover px-4 rounded-xl group">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-bold text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded">
                  03
                </span>
                <h3 className="text-lg font-bold text-[#111111] group-hover:text-[#10B981] transition-colors">
                  Detailing Studios
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                Professional 3M compounding liquids, polishing pads, microfinishing abrasives, and high-gloss paint protection accessories.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#detailing-studios"
                  className="text-xs font-semibold text-[#111111] group-hover:text-[#10B981] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Sector 4: Commercial Fleet Operators */}
            <div className="py-7 flex flex-col md:flex-row md:items-baseline justify-between gap-4 row-sweep-hover px-4 rounded-xl group">
              <div className="flex items-baseline gap-4 md:w-1/3 shrink-0">
                <span className="font-mono text-sm font-bold text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded">
                  04
                </span>
                <h3 className="text-lg font-bold text-[#111111] group-hover:text-[#10B981] transition-colors">
                  Commercial Fleet Operators
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed md:w-1/2">
                Durable polyurethane topcoats, weathering-resistant primers, and fast-turnaround batch supply for buses, trucks, and fleets.
              </p>
              <div className="md:w-1/6 md:text-right shrink-0">
                <Link
                  href="/industries-we-serve#commercial-fleets"
                  className="text-xs font-semibold text-[#111111] group-hover:text-[#10B981] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Animated Call-to-Action Bar */}
        <div className="rounded-2xl p-8 sm:p-10 bg-gradient-to-r from-[#0F2027] via-[#203A43] to-[#2C5364] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden border border-white/10 hover:border-emerald-500/40 transition-all duration-300">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 text-center md:text-left relative z-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Need a Custom Formulation or Bulk Trade Quotation?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Connect with our technical paint team in Pimpri-Chinchwad for computerized shade matching and direct batch supply rates.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0 relative z-10">
            <Link
              href="/colour-matching-solutions"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/20 text-xs font-bold uppercase tracking-wider transition-all"
            >
              Shade Matching
            </Link>
            <Link
              href="/request-a-quote"
              className="px-6 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] active:scale-95 text-black text-xs font-extrabold uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20"
            >
              Request Quotation
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
