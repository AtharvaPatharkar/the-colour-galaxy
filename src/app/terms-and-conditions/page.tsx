import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Terms & Conditions | The Colour Galaxy | Pune",
  description:
    "Review the terms and conditions governing the use of The Colour Galaxy website, product catalogue, colour matching requests, and commercial quotations.",
};

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By accessing or using The Colour Galaxy website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using the website.",
    ],
  },
  {
    title: "2. Enquiry-Only Catalogue & Pricing Policy",
    content: [
      "This website serves as an informational product catalogue and enquiry platform. No public prices are displayed and no online shopping cart or direct checkout is offered.",
      "All prices, bulk trade discounts, GST, packaging options, and delivery terms are provided strictly through formal quotations issued by our commercial sales desk and remain subject to change based on manufacturer revisions and stock availability.",
    ],
  },
  {
    title: "3. Product Specifications & Availability",
    content: [
      "We strive to keep product listings, descriptions, images, and technical highlights accurate and up to date. However, packaging designs, formulations, grit options, and shade availability may be updated by manufacturers without prior notice.",
      "Always verify the official manufacturer Technical Data Sheet (TDS) and Safety Data Sheet (SDS) before commercial or industrial application.",
    ],
  },
  {
    title: "4. Colour Matching & Shade Accuracy",
    content: [
      "Digital screens display colours differently from real-world painted surfaces. Colour samples, swatch previews, and computerized shade matches are intended as guidance only. For critical refinish jobs, we recommend checking a physical spray-out test panel under appropriate lighting before full application.",
    ],
  },
  {
    title: "5. Orders, Dispatch & Delivery",
    content: [
      "All confirmed orders are subject to written acceptance, material availability, and agreed payment terms. Dispatch timelines for Pimpri-Chinchwad, Pune, and surrounding industrial hubs are confirmed at the time of quotation.",
    ],
  },
  {
    title: "6. Brand Names & Trademarks",
    content: [
      "All third-party brand names, logos, product names, and trademarks displayed on this website (including 3M, Norton Saint-Gobain, Esdee Paints, Greenovoc, PPG Asian Paints, Asian Paints PPG, and Sigma) are the property of their respective owners and are used solely for product identification and authorized supply representation.",
    ],
  },
  {
    title: "7. Website Content & Acceptable Use",
    content: [
      "You agree not to misuse this website, submit false or misleading enquiry information, attempt unauthorized access to restricted administrative routes, or copy site content and visual assets for commercial redistribution without written permission.",
    ],
  },
  {
    title: "8. Limitation of Liability",
    content: [
      "To the fullest extent permitted by applicable law, The Colour Galaxy is not liable for indirect, incidental, or consequential damages resulting from reliance on website information, temporary unavailability, or improper application of coating products outside manufacturer guidelines.",
    ],
  },
  {
    title: "9. Changes to Terms & Governing Law",
    content: [
      "We may update these Terms & Conditions periodically, and continued use of the website constitutes acceptance of the revised terms. These terms are governed by the laws of India, with jurisdiction in Pune, Maharashtra.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      <SubpageHero
        eyebrow="Legal & Compliance"
        title="Terms &"
        highlight="Conditions"
        description="Terms governing website use, enquiry-only product quotations, brand trademarks, colour matching accuracy, and commercial supply from The Colour Galaxy."
        breadcrumb={[{ label: "Terms & Conditions" }]}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-8">
        <div className="rounded-2xl bg-white border border-[#E6E4DF] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E6E4DF]">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#532C8C] uppercase tracking-wider font-mono">
              <FileText className="w-4 h-4" />
              <span>The Colour Galaxy · Pimpri-Chinchwad, Pune</span>
            </div>
            <span className="text-xs font-mono text-[#525563]">
              Last updated: January 2027
            </span>
          </div>

          <p className="text-sm text-[#272935] leading-relaxed">
            Welcome to The Colour Galaxy. Please read these Terms &amp; Conditions
            carefully before browsing our product catalogue or submitting an
            enquiry for automotive, refinish, or industrial coating systems.
          </p>

          <div className="space-y-7">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2.5">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0D0E14] tracking-tight">
                  {section.title}
                </h2>
                {section.content.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-[#525563] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E6E4DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#525563] space-y-1">
              <p className="font-bold text-[#0D0E14]">
                Need clarification on our Terms &amp; Conditions?
              </p>
              <p>
                Email{" "}
                <a
                  href="mailto:thecolourgalaxy27@gmail.com"
                  className="text-[#532C8C] font-semibold hover:underline"
                >
                  thecolourgalaxy27@gmail.com
                </a>{" "}
                or call{" "}
                <a
                  href="tel:+918956410826"
                  className="text-[#0077C0] font-semibold hover:underline"
                >
                  +91 89564 10826
                </a>
                .
              </p>
            </div>
            <Link
              href="/request-a-quote"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F36F21] hover:bg-[#532C8C] text-white text-xs font-bold uppercase tracking-wider transition shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
