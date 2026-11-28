"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronRight, 
  Send, 
  FileText, 
  CheckCircle2, 
  Phone, 
  MessageCircle,
  Building,
  User,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  PackageCheck,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { CATEGORIES_LIST } from "@/data/catalogue";

export default function RequestAQuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    company: "",
    city: "Pimpri-Chinchwad",
    category: "Automotive Paints",
    requirement: "",
    isBulk: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Header Banner */}
      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#10B981] font-semibold">Request a Quote</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#10B981]/20 border border-[#10B981] text-[#10B981] text-xs font-bold tracking-wider uppercase">
            Official Commercial Enquiry
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Official Quotation & Enquiry Request
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Submit your individual product or bulk requirement details. Our commercial sales desk in Pimpri-Chinchwad will prepare a verified quotation with authorized pricing.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        {submitted ? (
          <div className="p-10 rounded-2xl border border-[#10B981] bg-[#F9F9F9] text-center space-y-4 max-w-xl mx-auto shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#10B981] text-black flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#111111]">Enquiry Received Successfully!</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Thank you, <strong className="text-black">{formData.name}</strong>. Our team in Pimpri-Chinchwad has received your requirements. An official quotation will be shared with you shortly.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded bg-[#111111] text-white font-bold text-xs uppercase"
              >
                Submit Another Request
              </button>
              <Link
                href="/products"
                className="px-6 py-2.5 rounded bg-[#10B981] text-black font-bold text-xs uppercase"
              >
                Browse Catalogue
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Side: Commercial Information, Assurance & Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#10B981]">
                  Direct Trade Desk
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  Commercial Pricing & Workshop Supply
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  We supply genuine automotive paints, high-solid 2K clearcoats, heavy-duty epoxy primers, and 3M/Norton abrasives with official trade discounts and tax invoices.
                </p>
              </div>

              {/* Benefits / Guarantees Highlights */}
              <div className="space-y-6 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] text-[#10B981] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">100% Genuine Branded Stock</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      Direct factory supply from authorized manufacturers including Esdee, 3M, Norton, Asian Paints, and Jotun.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] text-[#10B981] flex items-center justify-center shrink-0">
                    <PackageCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Direct Wholesale Tier Pricing</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      Competitive slab pricing tailored for authorized body shops, detailing centers, and industrial facilities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] text-[#10B981] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Swift Quotation Turnaround</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      Verified rate sheets and delivery schedules issued within 2 hours during normal business operating hours.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="p-6 rounded-2xl bg-[#111111] text-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                    Immediate Assistance
                  </span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Have an urgent requirement or need assistance identifying the right formulation or abrasive grit?
                </p>
                <div className="pt-2 border-t border-gray-800 space-y-2 text-xs">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#10B981]" />
                    <a href="tel:+919876543210" className="hover:text-[#10B981] font-semibold transition">
                      +91 98765 43210
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#10B981]" />
                    <span className="text-gray-400">Pimpri-Chinchwad, Pune, Maharashtra</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Attractive Quotation Request Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E5E5E5] rounded-2xl shadow-xl p-6 sm:p-10">
                <div className="mb-6 pb-4 border-b border-gray-100">
                  <span className="text-xs font-bold text-[#10B981] uppercase tracking-wider">
                    RFQ Form
                  </span>
                  <h3 className="text-xl font-extrabold text-[#111111] mt-1">
                    Requirement & Contact Details
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Fill out your specs below. Our commercial sales desk will contact you with a verified quotation.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Customer Contact Information */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#10B981]" />
                      Contact & Business Details
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Mobile Number (WhatsApp Preferred) *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={formData.mobile}
                          onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. rahul@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Company / Workshop Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Precision Bodyshop"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] transition"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          City / Location *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Pimpri-Chinchwad, Pune"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] transition"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Requirement Details */}
                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-[#10B981]" />
                      Product Requirement
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Primary Category *
                        </label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] bg-white transition"
                        >
                          {CATEGORIES_LIST.map((c) => (
                            <option key={c.slug} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center sm:pt-6">
                        <label className="flex items-center gap-2.5 text-xs font-semibold text-gray-800 cursor-pointer bg-gray-50 px-3.5 py-3 rounded-lg border border-gray-200 hover:border-gray-300 w-full transition">
                          <input
                            type="checkbox"
                            checked={formData.isBulk}
                            onChange={(e) => setFormData({ ...formData, isBulk: e.target.checked })}
                            className="rounded border-gray-300 text-[#10B981] focus:ring-[#10B981] w-4 h-4"
                          />
                          <span>Bulk / Multi-Product Order</span>
                        </label>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Requirement Details, Product Names, Quantity or Shade Code *
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Please list the products, quantities (e.g. 10 litres 2K Clearcoat, 20 boxes Norton Sanding Discs P320), or specific shade code..."
                          value={formData.requirement}
                          onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] transition"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" /> Submit Quotation Request
                    </button>
                    <p className="text-[11px] text-gray-500 text-center mt-3">
                      No public payment or cart. All enquiries are addressed personally with authorized rates.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
