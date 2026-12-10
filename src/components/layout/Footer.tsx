import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#080808] text-white border-t border-[#1f1f1f] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#222222]">
          {/* Col 1: Company Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo className="h-12 w-auto bg-white/5 p-1 rounded-lg" width={150} height={66} variant="footer" />
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your trusted partner for automotive refinish systems, industrial coatings, high-grade abrasives, polishing products, and precision colour matching solutions.
            </p>
            <div className="pt-2">
              <span className="text-xs uppercase tracking-wider text-[#17479E] font-semibold">
                Pimpri-Chinchwad, Pune, Maharashtra
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-[#2b2b2b] pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-[#17479E] transition">Home</Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#17479E] transition">About Our Company</Link>
              </li>
              <li>
                <Link href="/vision-mission" className="hover:text-[#17479E] transition">Vision & Mission</Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="hover:text-[#17479E] transition">Why Choose Us</Link>
              </li>
              <li>
                <Link href="/infrastructure" className="hover:text-[#17479E] transition">Our Infrastructure</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#17479E] transition">Projects & Gallery</Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#17479E] transition">Careers</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Products & Brands */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-[#2b2b2b] pb-2">
              Products & Brands
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/automotive-paints" className="hover:text-[#17479E] transition">Automotive Paints</Link>
              </li>
              <li>
                <Link href="/industrial-paints" className="hover:text-[#17479E] transition">Industrial Coatings</Link>
              </li>
              <li>
                <Link href="/automotive-refinish" className="hover:text-[#17479E] transition">Automotive Refinish</Link>
              </li>
              <li>
                <Link href="/abrasives-sanding" className="hover:text-[#17479E] transition">Abrasives & Sanding</Link>
              </li>
              <li>
                <Link href="/polishing-finishing" className="hover:text-[#17479E] transition">Polishing Solutions</Link>
              </li>
              <li>
                <Link href="/colour-matching-solutions" className="hover:text-[#17479E] transition">Colour Matching</Link>
              </li>
              <li>
                <Link href="/brands/3m" className="hover:text-[#17479E] transition">3M Products</Link>
              </li>
              <li>
                <Link href="/brands/norton" className="hover:text-[#17479E] transition">Norton Abrasives</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Enquiries */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-[#2b2b2b] pb-2">
              Contact & Enquiries
            </h4>
            <div className="space-y-2.5 text-sm text-gray-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#17479E] shrink-0 mt-1" />
                <span>Pimpri-Chinchwad, Pune, Maharashtra 411019, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#17479E] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition">+91 98765 43210</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#17479E] shrink-0" />
                <a href="mailto:info@thecolourgalaxy.com" className="hover:text-white transition">info@thecolourgalaxy.com</a>
              </div>
              <div className="pt-2">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#17479E] hover:bg-[#01326F] text-white font-bold text-xs uppercase tracking-wide transition shadow"
                >
                  Request a Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} The Colour Galaxy. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-4 text-gray-400">
            <Link href="/privacy-policy" className="hover:text-[#17479E] transition">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#17479E] transition">Terms & Conditions</Link>
            <Link href="/disclaimer" className="hover:text-[#17479E] transition">Disclaimer</Link>
            <Link href="/cookie-policy" className="hover:text-[#17479E] transition">Cookie Policy</Link>
            <Link href="/contact-us" className="hover:text-[#17479E] transition">Data Protection</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
