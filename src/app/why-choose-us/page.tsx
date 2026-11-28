import Link from "next/link";
import { 
  ShieldCheck, 
  Layers, 
  DollarSign, 
  Truck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  Headphones,
  Award,
  Sparkles,
  Zap,
  Check,
  X
} from "lucide-react";
import { SpectroShadeIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

export const metadata = {
  title: "Why Choose Us | The Colour Galaxy | Pune",
  description: "Discover why automotive workshops and industrial fabricators choose The Colour Galaxy for paints, abrasives, and refinishing supplies.",
};

export default function WhyChooseUsPage() {
  const differentiators = [
    {
      icon: ShieldCheck,
      badge: "AUTHENTICITY",
      title: "100% Genuine Branded Inventory",
      description: "Direct certified partnerships with brands like 3M, Norton, Esdee, and Jotun. Every batch is factory-sealed with verified material pedigree."
    },
    {
      icon: SpectroShadeIcon,
      badge: "COLOR LAB",
      title: "Automated Precision Colour Matching",
      description: "Equipped with automated tinting dispensations and spectrophotometer analysis to formulate exact OEM solid, metallic, and pearl coats."
    },
    {
      icon: DollarSign,
      badge: "TRANSPARENCY",
      title: "Transparent Quotation-Based B2B Rates",
      description: "No inflated retail markups. We provide custom commercial quotations engineered around your production volume and ongoing requirements."
    },
    {
      icon: Layers,
      badge: "ALL-IN-ONE",
      title: "Comprehensive Surface Systems",
      description: "From P80 rough shaping abrasives to 2K surfacers, OEM basecoats, scratch-resistant clearcoats, compounding pastes, and masking solutions."
    },
    {
      icon: Truck,
      badge: "RAPID SUPPLY",
      title: "Fast Local Pune & Pimpri Dispatch",
      description: "Strategically located in Pimpri-Chinchwad to ensure rapid material turnaround so your paint booths and lines never sit idle."
    },
    {
      icon: Headphones,
      badge: "CONSULTING",
      title: "Practical Technical Guidance",
      description: "Our team provides on-ground technical parameters: grit progression, flash-off times, nozzle pressures, and curing requirements."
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
            <Link href="/about-us" className="hover:text-[#10B981] transition">About Us</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[#10B981] font-semibold">Why Choose Us</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Proven Differentiators &amp; Engineering Edge
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 animate-text-shimmer">The Colour Galaxy</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
            Your single-point destination for professional-grade automotive paints, heavy industrial coatings, high-precision sanding supplies, and technical application support.
          </p>
        </div>
      </section>

      {/* Sub-Navigation */}
      <div className="bg-[#F9F9F9] border-b border-[#E5E5E5] sticky top-20 z-30 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2 py-3 text-xs font-bold uppercase tracking-wider">
          <Link href="/about-us" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Overview
          </Link>
          <Link href="/vision-mission" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Vision &amp; Mission
          </Link>
          <Link href="/why-choose-us" className="px-4 py-2 rounded-lg bg-[#0F172A] text-[#10B981] shadow-sm">
            Why Choose Us
          </Link>
          <Link href="/infrastructure" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Our Infrastructure
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-20">
        {/* Core Value Props: 3D Interactive Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, idx) => {
            const Icon = item.icon;
            return (
              <InteractiveTiltCard key={idx} delayIndex={idx}>
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold tracking-wider group-hover:bg-emerald-100 group-hover:text-emerald-800 transition-colors">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-bold text-lg text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-[#059669] font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Verified Quality Standard
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </InteractiveTiltCard>
            );
          })}
        </div>

        {/* Comparison: The Colour Galaxy vs Generic Outlets */}
        <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto space-y-2 relative z-10">
            <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">The Professional Advantage</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
              How We Compare Against General Stores
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Why commercial automotive bodyshops and engineering plants choose a specialized distributor.
            </p>
          </div>

          <div className="overflow-x-auto relative z-10">
            <table className="w-full text-left text-xs bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <thead className="bg-[#0F172A] text-white">
                <tr>
                  <th className="p-4 sm:p-5 w-1/3 text-xs font-bold uppercase tracking-wider">Feature / Capability</th>
                  <th className="p-4 sm:p-5 text-[#10B981] w-1/3 text-xs font-bold uppercase tracking-wider bg-slate-900/90">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#10B981]" /> The Colour Galaxy
                    </span>
                  </th>
                  <th className="p-4 sm:p-5 text-gray-400 w-1/3 text-xs font-bold uppercase tracking-wider">Generic Paint Outlets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-gray-700">
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 sm:p-5 font-semibold text-black">Product Focus</td>
                  <td className="p-4 sm:p-5 font-bold text-black bg-emerald-50/30">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      Automotive Refinishing &amp; Industrial Coatings Specialized
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-gray-500">Primarily home decorative paints</td>
                </tr>

                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 sm:p-5 font-semibold text-black">Colour Matching</td>
                  <td className="p-4 sm:p-5 font-bold text-black bg-emerald-50/30">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      Computerized OEM Auto Code &amp; Custom Spectro Matching
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-gray-500">Basic manual visual approximations</td>
                </tr>

                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 sm:p-5 font-semibold text-black">Trade Quotation System</td>
                  <td className="p-4 sm:p-5 font-bold text-black bg-emerald-50/30">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      Formal, decimal-safe GST quotation with volume tiers
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-gray-500">Retail counter pricing only</td>
                </tr>

                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 sm:p-5 font-semibold text-black">Abrasive &amp; Refinish Line</td>
                  <td className="p-4 sm:p-5 font-bold text-black bg-emerald-50/30">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      Full 3M, Norton dry sanding discs &amp; compounding liquids
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-gray-500">Limited generic emery paper</td>
                </tr>

                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 sm:p-5 font-semibold text-black">Technical Support</td>
                  <td className="p-4 sm:p-5 font-bold text-black bg-emerald-50/30">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full bg-emerald-100 text-[#059669] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      On-ground advice on mixing ratios, curing times &amp; prep
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-gray-500">Basic sales counter only</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA Banner with Gradient Accent & Micro-Bounces */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0F172A] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981] shadow-2xl relative overflow-hidden group hover:border-emerald-400 transition-colors">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="space-y-2 relative z-10 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Need a Dedicated Surface Solutions Partner?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 max-w-xl">
              Contact our sales desk to set up regular workshop deliveries, volume contracts, or custom quotation schedules.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="px-7 py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] active:scale-95 text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20 shrink-0 relative z-10"
          >
            Contact Our Team
          </Link>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
