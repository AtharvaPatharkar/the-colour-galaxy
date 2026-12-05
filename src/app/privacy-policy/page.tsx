import Link from "next/link";
import { ChevronRight, ShieldCheck, FileText, Lock, CheckCircle2 } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Privacy Policy | The Colour Galaxy | Pune",
  description: "Privacy policy and client data protection practices for The Colour Galaxy in Pimpri-Chinchwad, Pune.",
};

export default function PrivacyPolicyPage() {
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
            <span className="text-[#10B981] font-semibold">Privacy Policy</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Lock className="w-3.5 h-3.5 text-[#10B981]" />
            Data Protection
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-light">
            Last updated: November 2026. How The Colour Galaxy collects, protects, and handles customer quotation and transaction records.
          </p>
        </div>
      </section>

      {/* Main Legal Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-10 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">1. Information We Collect</h2>
          <p>
            When you request quotations, computerized shade formulations, technical TDS documents, or contact our sales desk via online forms, WhatsApp, or phone, we collect information including:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-600">
            <li>Contact details (Name, Bodyshop/Company name, phone number, email address, delivery city/address).</li>
            <li>Vehicle specifications (Paint code, make, model, manufacturing year, and required batch volume).</li>
            <li>Invoicing details (GSTIN, company billing information for commercial dispatch).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">2. How Your Data Is Used</h2>
          <p>
            The Colour Galaxy uses your submitted information strictly for commercial fulfillment, technical shade consultation, order delivery, and customer support. We do not sell, rent, or lease client lists to third-party marketing companies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">3. Storage &amp; Security</h2>
          <p>
            All shade formulas, mixing records, and transactional invoices are safely archived within our secured enterprise system in Pimpri-Chinchwad, Pune. Only authorized laboratory technicians and billing staff retain access to transactional records.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">4. Contact Our Desk</h2>
          <p>
            For questions regarding this privacy policy or to request removal of your contact details from our promotional broadcast list, please contact:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 space-y-1">
            <p><strong>The Colour Galaxy</strong></p>
            <p>Pimpri-Chinchwad, Pune, Maharashtra 411019, India</p>
            <p>Email: info@thecolourgalaxy.com | Tel: +91 98765 43210</p>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
