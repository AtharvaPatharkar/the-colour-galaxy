import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";

export const metadata = {
  title: "Privacy Policy | The Colour Galaxy | Pune",
  description:
    "Read how The Colour Galaxy collects, uses, stores, and protects customer enquiry information submitted through our website.",
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    content: [
      "When you submit a quotation request, contact message, or colour matching enquiry on The Colour Galaxy website, we may collect your full name, mobile number (including WhatsApp contact), email address, company or workshop name, city or location, product or category of interest, vehicle/shade code details, estimated quantities, and any notes you choose to share.",
      "We do not collect online payment card details or bank credentials through this website, as all orders are handled via official enquiry and quotation.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    bullets: [
      "To respond to your product, bulk supply, and colour matching enquiries with accurate trade quotations.",
      "To coordinate formulation details, stock availability, and delivery schedules across Pimpri-Chinchwad, Pune, and Maharashtra.",
      "To maintain internal enquiry records so our sales and technical teams can follow up reliably.",
      "To improve our product catalogue, technical resources, and customer service experience.",
    ],
  },
  {
    title: "3. Email Notifications & Data Storage",
    content: [
      "Enquiries submitted through our forms are stored in our restricted internal administration panel and forwarded to our business enquiry email via a secure SMTP relay so our team can respond promptly.",
      "Access to submitted enquiries is restricted to authorized staff through authenticated login credentials. We never sell, rent, or trade your personal or business contact details to third-party marketers.",
    ],
  },
  {
    title: "4. Cookies & Session Storage",
    content: [
      "Our public website uses only essential browser functionality required for smooth navigation and interactive features (such as comparing selected products).",
      "Administrative sessions use secure, HTTP-only cookies strictly for authentication and access control within the admin panel.",
    ],
  },
  {
    title: "5. External Links & Third-Party Services",
    content: [
      "Our website may link to external services such as Google Maps, WhatsApp, or manufacturer resources. Once you leave our website, the privacy practices of those third-party platforms apply. We encourage you to review their respective privacy policies.",
    ],
  },
  {
    title: "6. Data Security & Retention",
    content: [
      "We apply reasonable administrative and technical safeguards to protect enquiry submissions from unauthorized access, alteration, or disclosure. Enquiry records are retained only as long as reasonably necessary for quotation follow-ups, commercial record-keeping, or legal compliance.",
    ],
  },
  {
    title: "7. Your Rights & Contact for Privacy Requests",
    content: [
      "You may request access to, correction of, or deletion of the contact information you submitted to us by reaching out directly through our contact details below.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      <SubpageHero
        eyebrow="Legal & Compliance"
        title="Privacy"
        highlight="Policy"
        description="How The Colour Galaxy collects, uses, stores, and protects information submitted through our website enquiry and quotation forms."
        breadcrumb={[{ label: "Privacy Policy" }]}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full space-y-8">
        <div className="rounded-2xl bg-white border border-[#E6E4DF] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E6E4DF]">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#532C8C] uppercase tracking-wider font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>The Colour Galaxy · Pimpri-Chinchwad, Pune</span>
            </div>
            <span className="text-xs font-mono text-[#525563]">
              Last updated: January 2027
            </span>
          </div>

          <p className="text-sm text-[#272935] leading-relaxed">
            The Colour Galaxy respects your privacy and is committed to protecting
            the contact and business details you share with us when browsing our
            catalogue or submitting an enquiry.
          </p>

          <div className="space-y-7">
            {SECTIONS.map((section) => (
              <section key={section.title} className="space-y-2.5">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#0D0E14] tracking-tight">
                  {section.title}
                </h2>
                {section.content?.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-[#525563] leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pl-5 list-disc text-sm text-[#525563] leading-relaxed">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-[#E6E4DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#525563] space-y-1">
              <p className="font-bold text-[#0D0E14]">
                Questions about this Privacy Policy?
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
              href="/contact-us"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] text-white text-xs font-bold uppercase tracking-wider transition shrink-0"
            >
              <span>Contact Us</span>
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
