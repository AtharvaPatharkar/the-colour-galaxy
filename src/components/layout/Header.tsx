"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Search, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/92 backdrop-blur-xl shadow-[0_10px_30px_-15px_rgba(13,14,20,0.12)] border-b border-[#E6E4DF]"
          : "bg-white/98 backdrop-blur-md border-b border-[#E6E4DF]/80"
      } text-[#0D0E14]`}
    >
      {/* Top 3px TCG Logo Spectrum Accent */}
      <div className="h-[3px] w-full tcg-spectrum-bar" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group py-1">
            <BrandLogo
              className="h-12 sm:h-14 w-auto group-hover:scale-[1.03] transition-transform duration-300"
              width={165}
              height={72}
            />
          </Link>

          {/* Desktop Navigation */}
<<<<<<< HEAD
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-semibold tracking-tight text-[#272935]">
            <Link
              href="/"
              className="relative py-2 hover:text-[#532C8C] transition-colors after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#F36F21] hover:after:w-full after:transition-all after:duration-300"
            >
=======
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <Link href="/" className="text-white hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              Home
            </Link>

            {/* About Us Dropdown */}
            <div className="relative group py-2">
<<<<<<< HEAD
              <Link
                href="/about-us"
                className="flex items-center gap-1 hover:text-[#532C8C] transition-colors"
              >
=======
              <Link href="/about-us" className="flex items-center gap-1 hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#525563] group-hover:rotate-180 group-hover:text-[#F36F21] transition-all duration-200" />
              </Link>
<<<<<<< HEAD
              <div className="absolute top-full left-0 w-56 bg-white border border-[#E6E4DF] rounded-2xl shadow-[0_20px_40px_-15px_rgba(13,14,20,0.14)] py-2.5 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <Link href="/about-us" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#532C8C] transition">
                  Overview
                </Link>
                <Link href="/vision-mission" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#532C8C] transition">
                  Our Vision & Mission
                </Link>
                <Link href="/why-choose-us" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#532C8C] transition">
                  Why Choose Us
                </Link>
                <Link href="/infrastructure" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#532C8C] transition">
=======
              <div className="absolute top-full left-0 w-52 bg-[#171717] border border-[#2b2b2b] rounded-lg shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/about-us" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Overview
                </Link>
                <Link href="/vision-mission" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Our Vision & Mission
                </Link>
                <Link href="/why-choose-us" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Why Choose Us
                </Link>
                <Link href="/infrastructure" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                  Our Infrastructure
                </Link>
              </div>
            </div>

            {/* Products Mega Menu Trigger */}
            <div className="relative group py-2">
<<<<<<< HEAD
              <Link
                href="/products"
                className="flex items-center gap-1 hover:text-[#532C8C] transition-colors"
              >
=======
              <Link href="/products" className="flex items-center gap-1 text-white hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                <span>Products</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#525563] group-hover:rotate-180 group-hover:text-[#F36F21] transition-all duration-200" />
              </Link>

              {/* Mega Menu Overlay */}
              <div className="absolute top-full -left-24 w-[660px] bg-white border border-[#E6E4DF] rounded-2xl shadow-[0_28px_60px_-15px_rgba(13,14,20,0.18)] p-6 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="flex justify-between items-center pb-4 mb-4 border-b border-[#E6E4DF]">
                  <div>
                    <h4 className="text-[#0D0E14] font-display font-bold text-base">
                      Product Catalogue & Refinish Systems
                    </h4>
                    <p className="text-xs text-[#525563]">
                      Discover paints, abrasives, and detailing products
                    </p>
                  </div>
<<<<<<< HEAD
                  <Link
                    href="/products"
                    className="text-xs text-[#0077C0] hover:text-[#532C8C] flex items-center gap-1 font-bold transition-colors"
                  >
                    View Complete Catalogue <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link href="/automotive-paints" className="p-3.5 rounded-xl hover:bg-[#F5F0FC] border border-transparent hover:border-[#532C8C]/20 transition group/item">
                    <div className="font-bold text-[#0D0E14] group-hover/item:text-[#532C8C] text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#532C8C]" />
                      Automotive Paints
                    </div>
                    <p className="text-xs text-[#525563] mt-1 pl-4">Basecoats, clearcoats, primers, and OEM finishes.</p>
                  </Link>
                  <Link href="/industrial-paints" className="p-3.5 rounded-xl hover:bg-[#EFF8FF] border border-transparent hover:border-[#0077C0]/20 transition group/item">
                    <div className="font-bold text-[#0D0E14] group-hover/item:text-[#0077C0] text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#0077C0]" />
                      Industrial Paints
                    </div>
                    <p className="text-xs text-[#525563] mt-1 pl-4">Epoxy, polyurethane, anti-corrosive, and protective coatings.</p>
                  </Link>
                  <Link href="/automotive-refinish" className="p-3.5 rounded-xl hover:bg-[#FFF6F0] border border-transparent hover:border-[#F36F21]/25 transition group/item">
                    <div className="font-bold text-[#0D0E14] group-hover/item:text-[#F36F21] text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F36F21]" />
                      Automotive Refinish
                    </div>
                    <p className="text-xs text-[#525563] mt-1 pl-4">Professional body-shop materials and surface repair.</p>
                  </Link>
                  <Link href="/abrasives-sanding" className="p-3.5 rounded-xl hover:bg-[#F5F0FC] border border-transparent hover:border-[#532C8C]/20 transition group/item">
                    <div className="font-bold text-[#0D0E14] group-hover/item:text-[#532C8C] text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E1251B]" />
                      Abrasives & Sanding
                    </div>
                    <p className="text-xs text-[#525563] mt-1 pl-4">Sanding discs, abrasive sheets, rolls, and dry sanding.</p>
                  </Link>
                  <Link href="/polishing-finishing" className="p-3.5 rounded-xl hover:bg-[#FFF6F0] border border-transparent hover:border-[#F36F21]/25 transition group/item">
                    <div className="font-bold text-[#0D0E14] group-hover/item:text-[#F36F21] text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F7941D]" />
                      Polishing & Finishing
                    </div>
                    <p className="text-xs text-[#525563] mt-1 pl-4">Compounding, polishing pads, waxes, and ceramic solutions.</p>
                  </Link>
                  <Link href="/colour-matching-solutions" className="p-3.5 rounded-xl hover:bg-[#EFF8FF] border border-transparent hover:border-[#0077C0]/20 transition group/item">
                    <div className="font-bold text-[#0D0E14] group-hover/item:text-[#0077C0] text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#1FA2E0]" />
=======
                  <Link href="/products" className="text-xs text-[#17479E] hover:underline flex items-center gap-1 font-semibold">
                    View Complete Catalogue <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Link href="/automotive-paints" className="p-3 rounded-lg hover:bg-[#1f1f1f] border border-transparent hover:border-[#333333] transition group/item">
                    <div className="font-semibold text-white group-hover/item:text-[#17479E] text-sm">Automotive Paints</div>
                    <p className="text-xs text-gray-400 mt-1">Basecoats, clearcoats, primers, and OEM finishes.</p>
                  </Link>
                  <Link href="/industrial-paints" className="p-3 rounded-lg hover:bg-[#1f1f1f] border border-transparent hover:border-[#333333] transition group/item">
                    <div className="font-semibold text-white group-hover/item:text-[#17479E] text-sm">Industrial Paints</div>
                    <p className="text-xs text-gray-400 mt-1">Epoxy, polyurethane, anti-corrosive, and protective coatings.</p>
                  </Link>
                  <Link href="/automotive-refinish" className="p-3 rounded-lg hover:bg-[#1f1f1f] border border-transparent hover:border-[#333333] transition group/item">
                    <div className="font-semibold text-white group-hover/item:text-[#17479E] text-sm">Automotive Refinish</div>
                    <p className="text-xs text-gray-400 mt-1">Professional body-shop materials and surface repair.</p>
                  </Link>
                  <Link href="/abrasives-sanding" className="p-3 rounded-lg hover:bg-[#1f1f1f] border border-transparent hover:border-[#333333] transition group/item">
                    <div className="font-semibold text-white group-hover/item:text-[#17479E] text-sm">Abrasives & Sanding</div>
                    <p className="text-xs text-gray-400 mt-1">Sanding discs, abrasive sheets, rolls, and dry sanding.</p>
                  </Link>
                  <Link href="/polishing-finishing" className="p-3 rounded-lg hover:bg-[#1f1f1f] border border-transparent hover:border-[#333333] transition group/item">
                    <div className="font-semibold text-white group-hover/item:text-[#17479E] text-sm">Polishing & Finishing</div>
                    <p className="text-xs text-gray-400 mt-1">Compounding, polishing pads, waxes, and ceramic solutions.</p>
                  </Link>
                  <Link href="/colour-matching-solutions" className="p-3 rounded-lg hover:bg-[#1f1f1f] border border-transparent hover:border-[#333333] transition group/item">
                    <div className="font-semibold text-white group-hover/item:text-[#17479E] text-sm flex items-center gap-1.5">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                      Colour Matching
                    </div>
                    <p className="text-xs text-[#525563] mt-1 pl-4">Precision computerized shade creation and formulations.</p>
                  </Link>
                </div>
              </div>
            </div>

            {/* Brands Dropdown */}
            <div className="relative group py-2">
<<<<<<< HEAD
              <Link
                href="/brands"
                className="flex items-center gap-1 hover:text-[#532C8C] transition-colors"
              >
=======
              <Link href="/brands" className="flex items-center gap-1 hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                <span>Brands</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#525563] group-hover:rotate-180 group-hover:text-[#F36F21] transition-all duration-200" />
              </Link>
<<<<<<< HEAD
              <div className="absolute top-full left-0 w-52 bg-white border border-[#E6E4DF] rounded-2xl shadow-[0_20px_40px_-15px_rgba(13,14,20,0.14)] py-2.5 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <Link href="/brands" className="block px-4 py-2 text-sm font-bold text-[#532C8C] hover:bg-[#FAF9F7] transition border-b border-[#E6E4DF]">
                  All Brands
                </Link>
                <Link href="/brands/3m" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#F36F21] transition">
                  3M
                </Link>
                <Link href="/brands/norton" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#F36F21] transition">
                  Norton
                </Link>
                <Link href="/brands/esdee-paints" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#F36F21] transition">
                  Esdee Paints
                </Link>
                <Link href="/brands/jotun" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#F36F21] transition">
                  Jotun
                </Link>
                <Link href="/brands/asian-paints" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#F36F21] transition">
=======
              <div className="absolute top-full left-0 w-48 bg-[#171717] border border-[#2b2b2b] rounded-lg shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/brands" className="block px-4 py-2 font-semibold text-[#17479E] hover:bg-[#222222] transition border-b border-[#2b2b2b]">
                  All Brands
                </Link>
                <Link href="/brands/3m" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  3M
                </Link>
                <Link href="/brands/norton" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Norton
                </Link>
                <Link href="/brands/esdee-paints" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Esdee Paints
                </Link>
                <Link href="/brands/jotun" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Jotun
                </Link>
                <Link href="/brands/asian-paints" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                  Asian Paints
                </Link>
              </div>
            </div>

<<<<<<< HEAD
            <Link
              href="/industries-we-serve"
              className="relative py-2 hover:text-[#532C8C] transition-colors after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#0077C0] hover:after:w-full after:transition-all after:duration-300"
            >
              Industries
            </Link>

            <Link
              href="/applications"
              className="relative py-2 hover:text-[#532C8C] transition-colors after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#532C8C] hover:after:w-full after:transition-all after:duration-300"
            >
              Applications
            </Link>

            <Link
              href="/gallery"
              className="relative py-2 hover:text-[#532C8C] transition-colors after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#F36F21] hover:after:w-full after:transition-all after:duration-300"
            >
=======
            <Link href="/industries-we-serve" className="hover:text-[#17479E] transition">
              Industries
            </Link>

            <Link href="/applications" className="hover:text-[#17479E] transition">
              Applications
            </Link>

            <Link href="/gallery" className="hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              Gallery
            </Link>

            {/* Resources Dropdown */}
            <div className="relative group py-2">
<<<<<<< HEAD
              <span className="flex items-center gap-1 cursor-pointer hover:text-[#532C8C] transition-colors">
=======
              <span className="flex items-center gap-1 cursor-pointer hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                <span>Resources</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#525563] group-hover:rotate-180 group-hover:text-[#F36F21] transition-all duration-200" />
              </span>
<<<<<<< HEAD
              <div className="absolute top-full left-0 w-52 bg-white border border-[#E6E4DF] rounded-2xl shadow-[0_20px_40px_-15px_rgba(13,14,20,0.14)] py-2.5 opacity-0 invisible translate-y-1.5 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <Link href="/technical-resources" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#0077C0] transition">
                  Technical Resources
                </Link>
                <Link href="/blog" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#0077C0] transition">
                  Blog & Knowledge
                </Link>
                <Link href="/faqs" className="block px-4 py-2 text-sm hover:bg-[#FAF9F7] hover:text-[#0077C0] transition">
=======
              <div className="absolute top-full left-0 w-48 bg-[#171717] border border-[#2b2b2b] rounded-lg shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/technical-resources" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Technical Resources
                </Link>
                <Link href="/blog" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Blog & Knowledge
                </Link>
                <Link href="/faqs" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
                  FAQs
                </Link>
              </div>
            </div>

<<<<<<< HEAD
            <Link
              href="/contact-us"
              className="relative py-2 hover:text-[#532C8C] transition-colors after:absolute after:bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#0077C0] hover:after:w-full after:transition-all after:duration-300"
            >
=======
            <Link href="/contact-us" className="hover:text-[#17479E] transition">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              Contact
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/products"
              className="p-2.5 rounded-full text-[#525563] hover:text-[#532C8C] hover:bg-[#FAF9F7] border border-transparent hover:border-[#E6E4DF] transition-all"
              title="Search Products"
            >
              <Search className="w-4 h-4" />
            </Link>
            <Link
              href="/request-a-quote"
<<<<<<< HEAD
              className="group relative overflow-hidden px-5 py-2.5 rounded-full bg-[#0D0E14] text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:shadow-[0_10px_25px_-8px_rgba(243,111,33,0.5)] hover:-translate-y-0.5 inline-flex items-center gap-2"
=======
              className="px-5 py-2.5 rounded bg-[#17479E] hover:bg-[#01326F] text-white font-bold text-xs uppercase tracking-wider transition shadow-md"
>>>>>>> a792eaea43977728e011c00d47861980814207fb
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#532C8C] via-[#F36F21] to-[#0077C0] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10">Request a Quote</span>
              <ArrowRight className="relative z-10 w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/request-a-quote"
<<<<<<< HEAD
              className="px-3.5 py-1.5 rounded-full bg-[#F36F21] text-white font-bold text-xs shadow-sm"
=======
              className="px-3 py-1.5 rounded bg-[#17479E] text-white font-bold text-xs"
>>>>>>> a792eaea43977728e011c00d47861980814207fb
            >
              Quote
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#0D0E14] hover:bg-[#FAF9F7] border border-[#E6E4DF]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6E4DF] px-4 pt-3 pb-6 space-y-2.5 shadow-xl">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
<<<<<<< HEAD
            className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold"
=======
            className="block py-2 text-white hover:text-[#17479E] font-semibold"
>>>>>>> a792eaea43977728e011c00d47861980814207fb
          >
            Home
          </Link>

          <div>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
<<<<<<< HEAD
              className="w-full flex justify-between items-center py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold"
=======
              className="w-full flex justify-between items-center py-2 text-white hover:text-[#17479E] font-semibold"
>>>>>>> a792eaea43977728e011c00d47861980814207fb
            >
              <span>Products</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} />
            </button>
            {productsOpen && (
<<<<<<< HEAD
              <div className="pl-4 space-y-2 py-2 text-sm text-[#525563] border-l-2 border-[#F36F21] ml-2">
                <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#532C8C]">All Products</Link>
                <Link href="/automotive-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#532C8C]">Automotive Paints</Link>
                <Link href="/industrial-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#532C8C]">Industrial Paints</Link>
                <Link href="/automotive-refinish" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#532C8C]">Automotive Refinish</Link>
                <Link href="/abrasives-sanding" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#532C8C]">Abrasives & Sanding</Link>
                <Link href="/polishing-finishing" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#532C8C]">Polishing & Finishing</Link>
                <Link href="/colour-matching-solutions" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#532C8C]">Colour Matching</Link>
=======
              <div className="pl-4 space-y-2 py-2 text-sm text-gray-300 border-l-2 border-[#17479E] ml-2">
                <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">All Products</Link>
                <Link href="/automotive-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Automotive Paints</Link>
                <Link href="/industrial-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Industrial Paints</Link>
                <Link href="/automotive-refinish" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Automotive Refinish</Link>
                <Link href="/abrasives-sanding" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Abrasives & Sanding</Link>
                <Link href="/polishing-finishing" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Polishing & Finishing</Link>
                <Link href="/colour-matching-solutions" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Colour Matching</Link>
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setBrandsOpen(!brandsOpen)}
<<<<<<< HEAD
              className="w-full flex justify-between items-center py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold"
=======
              className="w-full flex justify-between items-center py-2 text-white hover:text-[#17479E] font-semibold"
>>>>>>> a792eaea43977728e011c00d47861980814207fb
            >
              <span>Brands</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${brandsOpen ? "rotate-180" : ""}`} />
            </button>
            {brandsOpen && (
<<<<<<< HEAD
              <div className="pl-4 space-y-2 py-2 text-sm text-[#525563] border-l-2 border-[#0077C0] ml-2">
                <Link href="/brands" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#0077C0]">All Brands</Link>
                <Link href="/brands/3m" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#0077C0]">3M</Link>
                <Link href="/brands/norton" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#0077C0]">Norton</Link>
                <Link href="/brands/esdee-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#0077C0]">Esdee Paints</Link>
                <Link href="/brands/jotun" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#0077C0]">Jotun</Link>
                <Link href="/brands/asian-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#0077C0]">Asian Paints</Link>
=======
              <div className="pl-4 space-y-2 py-2 text-sm text-gray-300 border-l-2 border-[#17479E] ml-2">
                <Link href="/brands" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">All Brands</Link>
                <Link href="/brands/3m" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">3M</Link>
                <Link href="/brands/norton" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Norton</Link>
                <Link href="/brands/esdee-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Esdee Paints</Link>
                <Link href="/brands/jotun" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Jotun</Link>
                <Link href="/brands/asian-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Asian Paints</Link>
>>>>>>> a792eaea43977728e011c00d47861980814207fb
              </div>
            )}
          </div>

<<<<<<< HEAD
          <Link href="/about-us" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
            About Us
          </Link>
          <Link href="/industries-we-serve" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
            Industries We Serve
          </Link>
          <Link href="/applications" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
            Applications
          </Link>
          <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
            Gallery & Projects
          </Link>
          <Link href="/technical-resources" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
            Technical Resources
          </Link>
          <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
            Blog & Knowledge
          </Link>
          <Link href="/faqs" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
            FAQs
          </Link>
          <Link href="/contact-us" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-[#0D0E14] hover:text-[#532C8C] font-semibold">
=======
          <Link href="/about-us" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
            About Us
          </Link>
          <Link href="/industries-we-serve" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
            Industries We Serve
          </Link>
          <Link href="/applications" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
            Applications
          </Link>
          <Link href="/gallery" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
            Gallery & Projects
          </Link>
          <Link href="/technical-resources" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
            Technical Resources
          </Link>
          <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
            Blog & Knowledge
          </Link>
          <Link href="/faqs" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
            FAQs
          </Link>
          <Link href="/contact-us" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-white hover:text-[#17479E] font-semibold">
>>>>>>> a792eaea43977728e011c00d47861980814207fb
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
