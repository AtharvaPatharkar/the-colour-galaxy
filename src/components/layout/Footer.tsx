import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#0D0E14] text-white relative overflow-hidden">
      {/* Top 3px TCG Spectrum Rule */}
      <div className="h-[3px] w-full tcg-spectrum-bar" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Company Profile */}
          <div className="space-y-4">
            <div className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 shadow-sm">
              <BrandLogo className="h-11 w-auto" width={145} height={62} variant="footer" />
            </div>
            <p className="text-sm text-white/65 leading-relaxed">
              Your trusted partner for automotive refinish systems, industrial coatings, high-grade abrasives, polishing products, and precision colour matching solutions.
            </p>
<<<<<<< HEAD
            <div className="pt-1 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F36F21]" />
              <span className="text-xs uppercase tracking-wider text-white/80 font-mono">
                Pimpri-Chinchwad, Pune · MH
=======
            <div className="pt-2">
              <span className="text-xs uppercase tracking-wider text-[#17479E] font-semibold">
                Pimpri-Chinchwad, Pune, Maharashtra
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white/90 border-b border-white/10 pb-2.5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
<<<<<<< HEAD
                <Link href="/" className="hover:text-[#F36F21] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#F36F21] transition-colors">About Our Company</Link>
              </li>
              <li>
                <Link href="/vision-mission" className="hover:text-[#F36F21] transition-colors">Vision & Mission</Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="hover:text-[#F36F21] transition-colors">Why Choose Us</Link>
              </li>
              <li>
                <Link href="/infrastructure" className="hover:text-[#F36F21] transition-colors">Our Infrastructure</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#F36F21] transition-colors">Projects & Gallery</Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-[#F36F21] transition-colors">Careers</Link>
=======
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
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              </li>
            </ul>
          </div>

          {/* Col 3: Products & Brands */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white/90 border-b border-white/10 pb-2.5">
              Products & Brands
            </h4>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li>
<<<<<<< HEAD
                <Link href="/automotive-paints" className="hover:text-[#1FA2E0] transition-colors">Automotive Paints</Link>
              </li>
              <li>
                <Link href="/industrial-paints" className="hover:text-[#1FA2E0] transition-colors">Industrial Coatings</Link>
              </li>
              <li>
                <Link href="/automotive-refinish" className="hover:text-[#1FA2E0] transition-colors">Automotive Refinish</Link>
              </li>
              <li>
                <Link href="/abrasives-sanding" className="hover:text-[#1FA2E0] transition-colors">Abrasives & Sanding</Link>
              </li>
              <li>
                <Link href="/polishing-finishing" className="hover:text-[#1FA2E0] transition-colors">Polishing Solutions</Link>
              </li>
              <li>
                <Link href="/colour-matching-solutions" className="hover:text-[#1FA2E0] transition-colors">Colour Matching</Link>
              </li>
              <li>
                <Link href="/brands/3m" className="hover:text-[#1FA2E0] transition-colors">3M Products</Link>
              </li>
              <li>
                <Link href="/brands/norton" className="hover:text-[#1FA2E0] transition-colors">Norton Abrasives</Link>
=======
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
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Enquiries */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white/90 border-b border-white/10 pb-2.5">
              Contact & Enquiries
            </h4>
            <div className="space-y-3 text-sm text-white/70">
              <div className="flex items-start gap-2.5">
<<<<<<< HEAD
                <MapPin className="w-4 h-4 text-[#F36F21] shrink-0 mt-1" />
                <span>Pimpri-Chinchwad, Pune, Maharashtra 411019, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#1FA2E0] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition">+91 98765 43210</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#7846C4] shrink-0" />
=======
                <MapPin className="w-4 h-4 text-[#17479E] shrink-0 mt-1" />
                <span>Pimpri-Chinchwad, Pune, Maharashtra 411019, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#17479E] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition">+91 98765 43210</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#17479E] shrink-0" />
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                <a href="mailto:info@thecolourgalaxy.com" className="hover:text-white transition">info@thecolourgalaxy.com</a>
              </div>
              <div className="pt-2">
                <Link
                  href="/request-a-quote"
<<<<<<< HEAD
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F36F21] to-[#E1251B] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg"
=======
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-[#17479E] hover:bg-[#01326F] text-white font-bold text-xs uppercase tracking-wide transition shadow"
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                >
                  Request a Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/45">
          <div>
            &copy; {new Date().getFullYear()} The Colour Galaxy. All rights reserved.
          </div>
<<<<<<< HEAD
          <div className="flex flex-wrap gap-5 text-white/55">
            <Link href="/privacy-policy" className="hover:text-[#F36F21] transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#F36F21] transition-colors">Terms & Conditions</Link>
            <Link href="/disclaimer" className="hover:text-[#F36F21] transition-colors">Disclaimer</Link>
            <Link href="/cookie-policy" className="hover:text-[#F36F21] transition-colors">Cookie Policy</Link>
            <Link href="/contact-us" className="hover:text-[#F36F21] transition-colors">Data Protection</Link>
=======
          <div className="flex flex-wrap gap-4 text-gray-400">
            <Link href="/privacy-policy" className="hover:text-[#17479E] transition">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#17479E] transition">Terms & Conditions</Link>
            <Link href="/disclaimer" className="hover:text-[#17479E] transition">Disclaimer</Link>
            <Link href="/cookie-policy" className="hover:text-[#17479E] transition">Cookie Policy</Link>
            <Link href="/contact-us" className="hover:text-[#17479E] transition">Data Protection</Link>
>>>>>>> a792eaea43977728e011c00d47861980814207fb
          </div>
        </div>
      </div>
    </footer>
  );
}
