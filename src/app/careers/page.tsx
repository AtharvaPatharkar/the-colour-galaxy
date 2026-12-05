import Link from "next/link";
import { ChevronRight, ArrowRight, Briefcase, MapPin, CheckCircle2, Clock, Mail } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";

export const metadata = {
  title: "Careers & Opportunities | The Colour Galaxy | Pune",
  description: "Join our expanding team at The Colour Galaxy in Pimpri-Chinchwad, Pune. Openings in computerized colour matching, technical counter sales, and warehouse operations.",
};

export default function CareersPage() {
  const openings = [
    {
      title: "Computerized Colour Matcher / Lab Technician",
      department: "Technical Lab",
      type: "Full-Time",
      location: "Pimpri-Chinchwad, Pune",
      experience: "2-4 Years",
      desc: "Operating spectrophotometer systems, computerized shade dispensaries, and mixing OEM metallic, solid, and pearl formulations for passenger cars.",
      skills: ["Spectrophotometer Operation", "Automotive Shade Tinting", "2K Basecoat Formulations"]
    },
    {
      title: "Technical Counter Sales Executive",
      department: "Commercial & Counter",
      type: "Full-Time",
      location: "Pimpri-Chinchwad, Pune",
      experience: "1-3 Years",
      desc: "Handling bodyshop clients, paint distributors, and industrial orders for abrasives, primers, clearcoats, and masking consumables.",
      skills: ["Client Relationship", "Product Recommendation", "Billing & Dispatch Coordination"]
    },
    {
      title: "Warehouse & Inventory Dispatch Associate",
      department: "Logistics",
      type: "Full-Time",
      location: "Pimpri-Chinchwad, Pune",
      experience: "1-2 Years",
      desc: "Inventory management of 3M, Norton, and OEM paints, lot numbering, temperature storage compliance, and same-day courier dispatch.",
      skills: ["Inventory Auditing", "Safe Chemical Handling", "Stock Replenishment"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981] relative overflow-hidden">
        <div className="absolute top-1/2 right-12 -translate-y-1/2 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-4 relative z-10 animate-fade-in-up">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[#10B981] font-semibold">Careers</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Briefcase className="w-3.5 h-3.5 text-[#10B981] animate-pulse" />
            Join Our Team
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-4xl">
            Build Your Career at{" "}
            <span className="animate-text-shimmer bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400 bg-[200%_auto] bg-clip-text text-transparent">
              The Colour Galaxy
            </span>
          </h1>

          <p className="text-sm sm:text-base text-gray-200 max-w-3xl font-light leading-relaxed">
            We are looking for passionate individuals skilled in automotive paint chemistry, computerized tinting, customer support, and warehouse operations in Pimpri-Chinchwad, Pune.
          </p>
        </div>
      </section>

      {/* Main Careers Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#10B981] uppercase tracking-widest block">Current Opportunities</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A]">Open Positions</h2>
          <p className="text-xs sm:text-sm text-gray-600">Explore openings across our laboratory, front counter, and warehouse dispatch facility.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {openings.map((job, idx) => (
            <div key={idx} className="h-full">
              <InteractiveTiltCard delayIndex={idx} className="h-full flex flex-col justify-between border-slate-200 bg-white">
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-mono font-bold text-[#10B981] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      {job.department}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                      {job.type}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                      {job.experience}
                    </span>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-normal pt-2 border-t border-slate-100">
                    {job.desc}
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider block">Key Capabilities:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {job.skills.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-700 font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    href={`/contact-us?subject=${encodeURIComponent(`Job Application: ${job.title}`)}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 group-hover:bg-[#10B981] text-white group-hover:text-black font-bold text-xs uppercase tracking-wider text-center transition flex items-center justify-center gap-2"
                  >
                    <span>Apply for Position</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </InteractiveTiltCard>
            </div>
          ))}
        </div>

        {/* General Application Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0F172A] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981] shadow-2xl relative overflow-hidden">
          <div className="space-y-2 text-center sm:text-left">
            <span className="text-xs font-mono font-bold text-[#10B981] uppercase tracking-widest">Spontaneous Inquiries</span>
            <h3 className="text-xl font-bold text-white tracking-tight">Don&apos;t see your profile listed above?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              We are constantly seeking motivated paint technicians and store supervisors. Send your resume and portfolio directly to our management desk.
            </p>
          </div>
          <a
            href="mailto:careers@thecolourgalaxy.com?subject=Job%20Inquiry%20at%20The%20Colour%20Galaxy"
            className="px-6 py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition shadow-lg shrink-0 flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Send Resume</span>
          </a>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
