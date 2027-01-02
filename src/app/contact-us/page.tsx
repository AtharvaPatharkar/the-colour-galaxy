"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  Send,
  CheckCircle2,
  ChevronRight,
  Building,
  Navigation
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp, WhatsAppIcon } from "@/components/shared/FloatingWhatsApp";

export default function ContactUsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    company: "",
    city: "Pimpri-Chinchwad",
    subject: "General Product Enquiry",
    message: ""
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
          source: "contact",
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email,
          company: formData.company,
          city: formData.city,
          subject: formData.subject,
          message: formData.message,
        }),
      });
      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !payload.success) {
        setSubmitError(payload.message || "Could not send message. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while sending message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner */}
      <SubpageHero
        eyebrow="The Colour Galaxy"
        title="Contact The Colour Galaxy"

        description="Reach our commercial sales desk, technical shade laboratory, and customer support team in Pimpri-Chinchwad, Pune."
        breadcrumb={[{ "label": "Contact Us" }]}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-16 animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Contact Details & Timings */}
          <div className="lg:col-span-5 space-y-8 animate-fade-in-up delay-100">
            <div className="space-y-3">
              <span className="text-xs font-bold text-[#532C8C] uppercase tracking-wider">
                Direct Channels
              </span>
              <h2 className="text-2xl font-extrabold text-[#0D0E14]">
                Get in Touch With Our Team
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed">
                Whether you need automotive basecoat shade matching, technical datasheet verification, or a wholesale quotation for your body shop, our team is at your disposal.
              </p>
            </div>

            {/* Contact Information Cards */}
            <div className="space-y-4 text-xs">
              {/* Address */}
              <div className="p-5 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#F36F21] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0D0E14]">Commercial Premises</h3>
                  <p className="text-gray-600 mt-1 leading-relaxed">
                    Shop No. 10, Pride Plaza, Pimpri Chowk, behind Ambedkar Statue, Pimpri, Pune, Maharashtra 411018
                  </p>
                  <span className="text-[11px] text-[#F36F21] font-semibold mt-1 inline-block">
                    Serving Pune, Pimpri, Chakan & Pan-Maharashtra
                  </span>
                </div>
              </div>

              {/* Phone & Hotline */}
              <div className="p-5 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0077C0] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0D0E14]">Phone & Enquiry Hotline</h3>
                  <p className="text-gray-600 mt-1">
                    <a href="tel:+918956410826" className="hover:text-[#532C8C] font-semibold text-black text-sm block">
                      +91 89564 10826
                    </a>
                    <span className="text-gray-500">Available Monday to Saturday, 9:30 AM - 6:30 PM</span>
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#532C8C] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0D0E14]">Official Email Address</h3>
                  <p className="text-gray-600 mt-1">
                    <a href="mailto:thecolourgalaxy27@gmail.com" className="hover:text-[#532C8C] font-medium block">
                      thecolourgalaxy27@gmail.com
                    </a>
                    <span className="text-gray-500">Quotations & Commercial Enquiries</span>
                  </p>
                </div>
              </div>

              {/* WhatsApp Quick Link */}
              <div className="p-5 rounded-xl border border-[#532C8C]/20 bg-[#F5F0FC]/50 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">Direct WhatsApp Assistance</h3>
                  <p className="text-gray-600 mt-1">
                    Send paint codes, images of panel damage, or part lists directly to our WhatsApp support.
                  </p>
                  <a
                    href="https://wa.me/918956410826?text=Hello%20The%20Colour%20Galaxy,%20I%20have%20an%20enquiry."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-xs font-bold text-blue-800 hover:underline"
                  >
                    Open WhatsApp Chat &rarr;
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="p-5 rounded-xl border border-[#E5E5E5] bg-[#F9F9F9] flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#0D0E14] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#0D0E14]">Business Operating Hours</h3>
                  <div className="text-gray-600 mt-1 space-y-0.5">
                    <div className="flex justify-between gap-4">
                      <span>Monday – Saturday:</span>
                      <strong className="text-black">9:30 AM – 6:30 PM</strong>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Sunday:</span>
                      <strong className="text-gray-500">Closed (Online Enquiries Open)</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 animate-fade-in-up delay-200">
            <div className="bg-white border border-[#E5E5E5] rounded-2xl shadow-lg p-6 sm:p-10">
              <div className="mb-6 pb-4 border-b border-gray-100">
                <span className="text-xs font-bold text-[#532C8C] uppercase tracking-wider">
                  Online Messaging
                </span>
                <h3 className="text-xl font-extrabold text-[#0D0E14] mt-1">
                  Send Us a Direct Message
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Fill in your requirements below. Our commercial sales desk will get back to you promptly.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-xl bg-[#F9F9F9] border border-[#532C8C] text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#532C8C] text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-extrabold text-[#0D0E14]">Message Sent Successfully</h4>
                  <p className="text-xs text-gray-600 leading-relaxed max-w-md mx-auto">
                    Thank you, <strong>{formData.name}</strong>. Your message has been received by our Pimpri-Chinchwad sales office. We will get in touch with you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded bg-tcg-dotted text-[#0D0E14] border-t border-[#E6E4DF] font-bold text-xs uppercase"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Anand Kulkarni"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-3 rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-gray-700 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +91 89564 10826"
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        className="w-full p-3 rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-gray-700 mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. anand@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-3 rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-gray-700 mb-1">
                        Company / Workshop (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Kulkarni Motors"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full p-3 rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-gray-700 mb-1">
                        City / Location *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Pimpri-Chinchwad, Pune"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full p-3 rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-gray-700 mb-1">
                        Subject
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full p-3 rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] bg-white"
                      >
                        <option value="General Product Enquiry">General Product Enquiry</option>
                        <option value="Automotive Refinish Supply">Automotive Refinish Supply</option>
                        <option value="Industrial Coating Requirement">Industrial Coating Requirement</option>
                        <option value="Colour Matching Consultation">Colour Matching Consultation</option>
                        <option value="Bulk Workshop Supply">Bulk Workshop Supply</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block font-semibold text-gray-700 mb-1">
                        Your Message / Requirement *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Please describe your enquiry, quantities needed, or vehicle paint details..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full p-3 rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C]"
                      />
                    </div>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] disabled:opacity-60 text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 mt-4 cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> {submitting ? "Sending..." : "Send Message"}
                  </button>
                  <p className="text-[11px] text-gray-500 text-center">
                    All enquiries are stored securely and addressed by our authorized sales team.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Map Section (Document 04, Page 24) */}
        <div className="space-y-4 animate-fade-in-up delay-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <span className="text-xs font-bold text-[#532C8C] uppercase tracking-wider">
                Interactive Map
              </span>
              <h3 className="text-xl font-extrabold text-[#0D0E14]">
                Our Location in Pimpri-Chinchwad, Pune
              </h3>
            </div>
            <a
              href="https://maps.google.com/?q=The+Colour+Galaxy+Pride+Plaza+Pimpri+Pune+411018"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-tcg-dotted text-[#0D0E14] border-t border-[#E6E4DF] hover:bg-black text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5 text-[#532C8C]" /> Get Directions on Google Maps
            </a>
          </div>

          <div className="w-full h-80 rounded-2xl overflow-hidden border border-[#E5E5E5] bg-[#F3F3F3] relative shadow-inner group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.838229627073!2d73.80422547523993!3d18.626344582487633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b857cadcb92d%3A0x86635e81397a2300!2sThe%20Colour%20Galaxy!5e0!3m2!1sen!2sin!4v1798905646233!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The Colour Galaxy Location Map"
              className="w-full h-full pointer-events-none"
              tabIndex={-1}
            />
            <a
              href="https://maps.google.com/?q=The+Colour+Galaxy+Pride+Plaza+Pimpri+Pune+411018"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open The Colour Galaxy location in Google Maps"
              className="absolute inset-0 z-10 cursor-pointer flex items-end justify-end p-4 bg-black/0 group-hover:bg-black/10 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/95 text-[#0D0E14] text-xs font-bold shadow-md border border-[#E5E5E5] group-hover:bg-[#532C8C] group-hover:text-white group-hover:border-[#532C8C] transition-colors">
                <Navigation className="w-3.5 h-3.5 text-[#532C8C] group-hover:text-white transition-colors" />
                Open in Google Maps
              </span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
