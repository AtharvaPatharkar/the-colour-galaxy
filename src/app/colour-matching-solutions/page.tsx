"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Send, MessageCircle, Clock, Phone, MapPin, Palette, ArrowRight, Eye, ShieldCheck, Check } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { InteractiveTiltCard } from "@/components/home/InteractiveTiltCard";
import { InteractiveShadeStudio } from "@/components/home/InteractiveShadeStudio";

export default function ColourMatchingSolutionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    vehicle: "",
    shadeCode: "",
    quantity: "1 Litre",
    notes: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "colour-matching",
          name: formData.name,
          mobile: formData.mobile,
          category: "Colour Matching Solutions",
          subject: "Colour Matching Request",
          vehicle: formData.vehicle,
          shadeCode: formData.shadeCode,
          quantity: formData.quantity,
          message: formData.notes,
        }),
      });
      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !payload.success) {
        setSubmitError(payload.message || "Could not submit request. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while submitting request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const steps = [
    {
      title: "Automated OEM Code Search",
      badge: "DATABASE",
      description: "Direct reference against international vehicle paint databases covering Maruti, Hyundai, Tata, Mahindra, Toyota, Honda, and luxury imports."
    },
    {
      title: "Spectrophotometer Surface Scan",
      badge: "OPTICAL LAB",
      description: "Multi-angle optical sensor measurement of vehicle fuel lids or panel fragments to accurately capture aged and weathered hue variations."
    },
    {
      title: "Precision Micro-Dispensation",
      badge: "TEST SPRAY-OUT",
      description: "Computerized micro-gram pigment scaling with trial spray-out card comparisons under daylight D65 lamps to guarantee 100% panel blend accuracy."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text Animations */}
      <SubpageHero
        eyebrow="Computerized Tinting Â· Spectrophotometer Lab Â· Zero Mismatch"
        title="Automotive & Industrial"
        highlight="Colour Matching"
        description="Eliminate panel mismatch in crash repairs. Precision computerized shade formulations calibrated against OEM global paint codes and physical customer samples in Pimpri-Chinchwad."
        breadcrumb={[{"label":"Products","href":"/products"},{"label":"Colour Matching Solutions"}]}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16">
        {/* Interactive Shade Studio (Live Pigment Lab) */}
        <section>
          <InteractiveShadeStudio />
        </section>

        {/* Interactive 3D Architecture Spec Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item, idx) => (
            <a
              key={idx}
              href="#lab-booking-form"
              className="block group"
            >
              <InteractiveTiltCard delayIndex={idx}>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#532C8C] bg-[#F5F0FC] px-2.5 py-0.5 rounded-full border border-[#532C8C]/20">
                      PHASE 0{idx + 1}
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
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#F36F21] font-semibold">
                  <span>Book Shade Matching</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </InteractiveTiltCard>
            </a>
          ))}
        </section>

        {/* Two-Column Interactive Request Form & Consultation Card */}
        <div id="lab-booking-form" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-1 border-b border-slate-200 pb-4">
              <span className="text-xs font-bold text-[#532C8C] tracking-widest uppercase">Direct Lab Booking</span>
              <h2 className="text-2xl font-extrabold text-[#0D0E14] tracking-tight">Submit Shade Formulation Request</h2>
              <p className="text-xs text-gray-600">Provide vehicle info or paint code. We mix sample test cards within 2-4 hours.</p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#F5F0FC] border border-[#532C8C]/20 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#F5F0FC] text-blue-700 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h3 className="text-lg font-bold text-blue-950">Shade Formulation Request Received!</h3>
                <p className="text-xs text-blue-800 max-w-md mx-auto">
                  Our computerized mixing lab in Pimpri-Chinchwad will review your code &amp; contact you shortly to confirm sample matching.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 uppercase tracking-wider">Contact Person / Bodyshop Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Motors / Rohit Sharma"
                      className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 uppercase tracking-wider">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      placeholder="e.g. +91 89564 10826"
                      className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 uppercase tracking-wider">Vehicle Make &amp; Model *</label>
                    <input
                      type="text"
                      required
                      value={formData.vehicle}
                      onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                      placeholder="e.g. Hyundai Creta / Tata Nexon White"
                      className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-slate-700 uppercase tracking-wider">OEM Shade Code (If Known)</label>
                    <input
                      type="text"
                      value={formData.shadeCode}
                      onChange={(e) => setFormData({ ...formData, shadeCode: e.target.value })}
                      placeholder="e.g. B6 / 1D4 / NH-731P"
                      className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 uppercase tracking-wider">Estimated Quantity</label>
                  <select
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white font-medium"
                  >
                    <option value="500ml">500 ml (Touch-up / Small Panel)</option>
                    <option value="1 Litre">1 Litre (Bumper / Fender / Door)</option>
                    <option value="2-3 Litres">2 - 3 Litres (Full Quarter Re-spray)</option>
                    <option value="5+ Litres">5+ Litres (Full Car / Fleet Bulk Batch)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-700 uppercase tracking-wider">Special Requests / Sample Availability</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Specify if sending a fuel lid, requiring 2K clearcoat recommendations, or metallic flake matching."
                    className="w-full p-3 rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white"
                  />
                </div>

                {submitError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] disabled:opacity-60 active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" /> {submitting ? "Submitting..." : "Submit Colour Matching Request"}
                </button>
              </form>
            )}
          </div>

          {/* Right Side Info Pods */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#F36F21] text-white border-l-4 border-[#532C8C] shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
              <div className="space-y-2 relative z-10">
                <span className="text-[10px] font-bold text-[#6EE7B7] uppercase tracking-wider block">Lab Guidelines</span>
                <h3 className="text-xl font-bold text-white tracking-tight">How to Get 100% Accurate Shade Matching</h3>
              </div>

              <div className="space-y-4 text-xs text-gray-300 relative z-10 divide-y divide-white/10">
                <div className="pt-3 first:pt-0 space-y-1">
                  <strong className="text-white block font-semibold">1. Bring Clean Fuel Lid or Panel Sample</strong>
                  <p className="text-gray-400">Allows our spectrophotometer to calibrate for sun fading and pigment aging.</p>
                </div>

                <div className="pt-3 space-y-1">
                  <strong className="text-white block font-semibold">2. Note Down Vehicle VIN Plate Code</strong>
                  <p className="text-gray-400">Located on passenger door pillar or engine firewall for the exact OEM code.</p>
                </div>

                <div className="pt-3 space-y-1">
                  <strong className="text-white block font-semibold">3. Same-Day Mixing &amp; Test Cards</strong>
                  <p className="text-gray-400">We produce sprayed test cards for you to hold against the car in natural daylight.</p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/15 relative z-10 flex items-center justify-between text-xs">
                <span className="text-gray-300">Direct Lab Phone:</span>
                <span className="text-[#6EE7B7] font-mono font-bold">+91 89564 10826</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
