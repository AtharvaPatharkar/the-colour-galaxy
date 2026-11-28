"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  HelpCircle, 
  ChevronRight, 
  ChevronDown, 
  Search, 
  ArrowRight,
  Phone,
  MessageCircle
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp, WhatsAppIcon } from "@/components/shared/FloatingWhatsApp";

const FAQS_LIST = [
  {
    category: "Pricing & Orders",
    question: "Why are product prices not displayed on the website?",
    answer: "The Colour Galaxy operates on a B2B and trade-focused commercial model. Paint pricing varies significantly based on order quantity, custom batch volumes, and ongoing workshop contract tiers. To guarantee the most competitive rates without retail markups, we provide customized, decimal-safe quotations upon enquiry."
  },
  {
    category: "Pricing & Orders",
    question: "Can I place an online order with credit card or UPI directly on the site?",
    answer: "No. The website is an enquiry-based product catalogue and quotation platform, not a retail e-commerce site. Once you submit an individual or bulk requirement, our sales team prepares an official quotation and arranges payment via verified bank transfer or authorized commercial settlement."
  },
  {
    category: "Shade Matching",
    question: "How does your custom colour matching service work?",
    answer: "You can provide your vehicle's OEM paint code (found on the door jamb or engine VIN plate) or bring a physical sample (such as a fuel filler flap). We utilize automated formulation systems and spectrophotometer analysis to formulate an exact 1K or 2K batch matching the weathered condition of your vehicle."
  },
  {
    category: "Products & Brands",
    question: "Are your 3M and Norton products original and certified?",
    answer: "Yes, 100%. We supply only genuine, factory-sealed abrasives, compounding liquids, and tapes directly from authorized distributor channels. Every item carries full batch traceability."
  },
  {
    category: "Delivery & Logistics",
    question: "Do you offer delivery in Pune and Pimpri-Chinchwad?",
    answer: "Yes. We provide scheduled and prompt dispatches across the entire Pune metropolitan area, including Pimpri, Chinchwad, Bhosari, Chakan, Talegaon, and surrounding industrial hubs."
  },
  {
    category: "Bulk Requirements",
    question: "How do I request a bulk quote for my workshop or factory?",
    answer: "You can use our 'Request a Quote' form and check the 'Bulk / Multi-Product Requirement' box, or simply message our sales hotline on WhatsApp with your monthly requirements list."
  }
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFaqs = FAQS_LIST.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <section className="bg-fluid-banner text-white py-16 px-4 sm:px-6 lg:px-8 border-b-2 border-[#10B981]">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#10B981] transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#10B981] font-semibold">FAQs</span>
          </div>
          <span className="inline-block px-3 py-1 rounded bg-[#10B981]/20 border border-[#10B981] text-[#10B981] text-xs font-bold tracking-wider uppercase">
            Frequently Asked Questions
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl font-light leading-relaxed">
            Find answers to common questions about our quotation model, shade matching turnaround, brand authenticity, and local Pune deliveries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-12">
        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions (e.g. colour matching, quotation, bulk)..."
            className="w-full pl-11 pr-4 py-3.5 text-xs sm:text-sm rounded-xl border border-[#D1D5DB] focus:outline-none focus:border-[#10B981] shadow-sm bg-white hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-[#10B981] transition-all duration-350 ease-out"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
        </div>

        {/* Accordion FAQ Items */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-[#E5E5E5] rounded-xl overflow-hidden transition-all bg-white"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 bg-white hover:bg-[#F9F9F9] transition"
                >
                  <span className="font-bold text-sm sm:text-base text-[#111111]">
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-[#10B981] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#FAFAFA]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#111111] text-white flex flex-col sm:flex-row justify-between items-center gap-6 border-l-4 border-[#10B981]">
          <div>
            <h3 className="text-xl font-bold text-white">Still have questions?</h3>
            <p className="text-xs text-gray-300 mt-1">
              Contact our sales desk directly via phone or WhatsApp for instant answers.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="/contact-us"
              className="px-5 py-2.5 rounded bg-[#10B981] hover:bg-[#059669] text-black font-extrabold text-xs uppercase tracking-wider transition shadow-md"
            >
              Contact Us
            </Link>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider transition flex items-center gap-2 shadow"
            >
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
