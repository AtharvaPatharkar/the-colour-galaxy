import Link from "next/link";
import { 
  Building2, 
  MapPin, 
  Layers, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight,
  ShieldCheck,
  Palette,
  Truck,
  PackageCheck,
  Sparkles,
  Clock,
  Mail,
  Phone,
  Navigation
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

export const metadata = {
  title: "Our Infrastructure | The Colour Galaxy | Pune",
  description: "Explore the facilities, warehousing, and computerized shade formulation studio of The Colour Galaxy in Pimpri-Chinchwad, Pune.",
};

export default function InfrastructurePage() {
  const facilities = [
    {
      title: "Computerized Shade Matching Studio",
      icon: Palette,
      badge: "COLOR LAB",
      metric: "Delta-E < 0.3",
      description: "Dedicated mixing facility equipped with computerized paint formulation software, precision digital scales, and spectrophotometer colour verification."
    },
    {
      title: "Temperature-Regulated Inventory Storage",
      icon: PackageCheck,
      badge: "STORAGE",
      metric: "Climate Controlled",
      description: "Carefully organized warehousing preserving basecoats, 2K isocyanate hardeners, clearcoats, and epoxy primers from moisture and thermal degradation."
    },
    {
      title: "Abrasives & Sanding Consumables Depo",
      icon: Layers,
      badge: "CONSUMABLES",
      metric: "P60 to P3000 Ready",
      description: "Substantial ready-stock of 3M and Norton hook & loop discs, compounding pastes, foam pads, and masking materials for rapid order dispatch."
    },
    {
      title: "Dedicated B2B Customer Interaction Desk",
      icon: Building2,
      badge: "CONSULTATION",
      metric: "Same-Day Dispatch",
      description: "Consultation space where bodyshops, car enthusiasts, and industrial procurement managers can inspect shade cards and discuss bulk quotation needs."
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
            <span className="text-[#10B981] font-semibold">Our Infrastructure</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Facilities, Technology &amp; Technical Capabilities
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 animate-text-shimmer">Infrastructure</span>
          </h1>

          <p className="text-base sm:text-lg text-gray-200 max-w-3xl font-light leading-relaxed">
            Strategically located in Pimpri-Chinchwad, Pune — climate-controlled chemical storage, automated shade matching laboratory, and prompt regional dispatch logistics.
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
          <Link href="/why-choose-us" className="px-4 py-2 rounded-lg hover:bg-white text-gray-700 hover:text-black hover:border-gray-300 border border-transparent transition-all">
            Why Choose Us
          </Link>
          <Link href="/infrastructure" className="px-4 py-2 rounded-lg bg-[#0F172A] text-[#10B981] shadow-sm">
            Our Infrastructure
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-20">
        {/* Intro */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold text-[#10B981] tracking-widest uppercase">
            Facility Overview &amp; Rigor
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Designed for Precision, Safety &amp; Immediate Availability
          </h2>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Handling high-grade automotive basecoats, reactive isocyanate hardeners, and heavy industrial primers requires stringent quality discipline. Our premises in <strong className="text-black">Pimpri-Chinchwad</strong> are engineered to eliminate contamination, prevent chemical spoilage, and execute instantaneous dispatch for commercial coaters.
          </p>
        </div>

        {/* Infrastructure Highlights Grid: Interactive 3D Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <InteractiveTiltCard key={idx} delayIndex={idx}>
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-[#10B981] group-hover:scale-110 group-hover:bg-emerald-50 transition-all duration-300">
                      <Icon className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold tracking-wider group-hover:bg-emerald-100 group-hover:text-emerald-800 transition-colors">
                        {fac.badge}
                      </span>
                      <span className="text-[10px] font-bold text-[#10B981] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        {fac.metric}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-bold text-lg sm:text-xl text-[#111111] mb-2 group-hover:text-[#10B981] transition-colors tracking-tight">
                    {fac.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {fac.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-[#059669] font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" /> Certified Operational Standard
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </InteractiveTiltCard>
            );
          })}
        </div>

        {/* Location & Visiting Details Card with Kinetic Depth */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0F172A] text-white border-l-4 border-[#10B981] shadow-2xl space-y-8 relative overflow-hidden group hover:border-emerald-400 transition-colors">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md text-[#6EE7B7] flex items-center justify-center font-bold shadow-lg border border-white/20">
                <MapPin className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#6EE7B7] uppercase tracking-wider block">
                  Regional Central Hub
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Visit Our Pimpri-Chinchwad Facility
                </h3>
              </div>
            </div>

            <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/20 text-[#6EE7B7] border border-emerald-500/40 font-bold backdrop-blur-md self-start sm:self-auto">
              OPEN FOR TRADE VISITS
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 max-w-3xl leading-relaxed relative z-10">
            We welcome workshop owners, paint technicians, and industrial procurement managers to inspect our shade library, review OEM formulation samples, and verify batch certificates in person.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-gray-300 pt-6 border-t border-white/15 relative z-10">
            <div className="space-y-1.5 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-[#6EE7B7] font-bold">
                <Navigation className="w-4 h-4" />
                <span>Physical Location</span>
              </div>
              <p className="text-gray-300 font-normal">Pimpri-Chinchwad, Pune, Maharashtra 411019</p>
            </div>

            <div className="space-y-1.5 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-[#6EE7B7] font-bold">
                <Clock className="w-4 h-4" />
                <span>Operating Hours</span>
              </div>
              <p className="text-gray-300 font-normal">Monday – Saturday: 9:30 AM to 7:30 PM</p>
            </div>

            <div className="space-y-1.5 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 text-[#6EE7B7] font-bold">
                <Phone className="w-4 h-4" />
                <span>Trade Desk Contact</span>
              </div>
              <p className="text-gray-300 font-normal">+91 98765 43210 / info@thecolourgalaxy.com</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-4 relative z-10">
            <Link
              href="/contact-us"
              className="px-7 py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] active:scale-95 text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-500/20"
            >
              Get Directions &amp; Contact Desk
            </Link>
            <Link
              href="/request-a-quote"
              className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/20 text-xs font-bold uppercase tracking-wider transition-all"
            >
              Submit Trade Enquiry
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
