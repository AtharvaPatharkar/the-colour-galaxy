import Link from "next/link";
import { ChevronRight, Cookie, Check } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Cookie Policy | The Colour Galaxy | Pune",
  description: "Information regarding cookie usage and site analytics for The Colour Galaxy.",
};

export default function CookiePolicyPage() {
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
            <span className="text-[#10B981] font-semibold">Cookie Policy</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/60 text-[#10B981] text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
            <Cookie className="w-3.5 h-3.5 text-[#10B981]" />
            Browsing Preferences
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Cookie Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-light">
            How The Colour Galaxy uses essential cookies to retain session filters, compare preferences, and improve website speed.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-10 text-xs sm:text-sm text-slate-700 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">1. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored locally on your device by your web browser. They help our website remember your filter selections (such as catalogue categories and product compare items) across visits without tracking your personal browsing outside our domain.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#0F172A] border-b border-slate-200 pb-2">2. Types of Cookies Used</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="font-bold text-[#0F172A] block">Essential Functional Cookies</span>
              <p className="text-slate-600 text-xs">Used for storing temporary cart items, compare list selections, and quote draft forms.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="font-bold text-[#0F172A] block">Performance &amp; Speed Cookies</span>
              <p className="text-slate-600 text-xs">Used by Next.js to prefetch and cache pages for instant route transitions.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
