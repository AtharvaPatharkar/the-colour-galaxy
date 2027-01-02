import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight, Lock } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Footer() {
  return (
    <footer className="bg-[#FAF9F7] text-[#0D0E14] border-t border-[#E6E4DF] relative overflow-hidden">
      {/* Top 3px TCG Spectrum Rule */}
      <div className="h-[3px] w-full tcg-spectrum-bar" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-[#E6E4DF]">
          {/* Col 1: Company Profile */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <div className="inline-flex items-center">
              <BrandLogo className="h-12 w-auto" width={150} height={64} variant="footer" />
            </div>
            <p className="text-sm text-[#525563] leading-relaxed">
              Your trusted partner for automotive refinish systems, industrial coatings, high-grade abrasives, polishing products, and precision colour matching solutions.
            </p>
            <div className="pt-1 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-[#F36F21]" />
              <span className="text-xs uppercase tracking-wider text-[#272935] font-mono">
                Pimpri-Chinchwad, Pune &middot; MH
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0D0E14] border-b border-[#E6E4DF] pb-2.5">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#525563]">
              <li>
                <Link href="/" className="hover:text-[#F36F21] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#F36F21] transition-colors">About Our Company</Link>
              </li>
              <li>
                <Link href="/vision-mission" className="hover:text-[#F36F21] transition-colors">Vision &amp; Mission</Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="hover:text-[#F36F21] transition-colors">Why Choose Us</Link>
              </li>
              <li>
                <Link href="/infrastructure" className="hover:text-[#F36F21] transition-colors">Our Infrastructure</Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#F36F21] transition-colors">Projects &amp; Gallery</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Products & Brands */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0D0E14] border-b border-[#E6E4DF] pb-2.5">
              Products &amp; Brands
            </h4>
            <ul className="space-y-2.5 text-sm text-[#525563]">
              <li>
                <Link href="/automotive-paints" className="hover:text-[#0077C0] transition-colors">Automotive Paints</Link>
              </li>
              <li>
                <Link href="/industrial-paints" className="hover:text-[#0077C0] transition-colors">Industrial Coatings</Link>
              </li>
              <li>
                <Link href="/automotive-refinish" className="hover:text-[#0077C0] transition-colors">Automotive Refinish</Link>
              </li>
              <li>
                <Link href="/abrasives-sanding" className="hover:text-[#0077C0] transition-colors">Abrasives &amp; Sanding</Link>
              </li>
              <li>
                <Link href="/polishing-finishing" className="hover:text-[#0077C0] transition-colors">Polishing Solutions</Link>
              </li>
              <li>
                <Link href="/colour-matching-solutions" className="hover:text-[#0077C0] transition-colors">Colour Matching</Link>
              </li>
              <li>
                <Link href="/brands/3m" className="hover:text-[#0077C0] transition-colors">3M Products</Link>
              </li>
              <li>
                <Link href="/brands/norton" className="hover:text-[#0077C0] transition-colors">Norton Abrasives</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Enquiries */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-[#0D0E14] border-b border-[#E6E4DF] pb-2.5">
              Contact &amp; Enquiries
            </h4>
            <div className="space-y-3 text-sm text-[#525563]">
              <a
                href="https://maps.google.com/?q=The+Colour+Galaxy+Pride+Plaza+Pimpri+Pune+411018"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#0D0E14] hover:underline transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#F36F21] shrink-0 mt-1" />
                <span>Shop No. 10, Pride Plaza, Pimpri Chowk, behind Ambedkar Statue, Pimpri, Pune, Maharashtra 411018</span>
              </a>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0077C0] shrink-0" />
                <a href="tel:+918956410826" className="hover:text-[#0D0E14] transition-colors">+91 89564 10826</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#532C8C] shrink-0" />
                <a href="mailto:thecolourgalaxy27@gmail.com" className="hover:text-[#0D0E14] transition-colors">thecolourgalaxy27@gmail.com</a>
              </div>
              <div className="pt-2">
                <Link
                  href="/request-a-quote"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F36F21] to-[#E1251B] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider transition shadow-md"
                >
                  Request a Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#525563]">
          <div>
            &copy; {new Date().getFullYear()} The Colour Galaxy. Designed and developed by{" "}
            <a
              href="https://www.jisnudigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F36F21] underline underline-offset-2 transition-colors"
            >
              www.jisnudigital.com
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[#525563]">
            <Link href="/privacy-policy" className="hover:text-[#F36F21] transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#F36F21] transition-colors">Terms &amp; Conditions</Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E6E4DF] bg-white hover:bg-[#532C8C] hover:text-white hover:border-[#532C8C] text-[#0D0E14] font-bold text-xs transition-colors shadow-xs"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Panel</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
