"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronDown, 
  Search, 
  Menu, 
  X, 
  ArrowRight
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#111111]/95 backdrop-blur-md border-b border-[#262626] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-3 group py-1">
            <BrandLogo className="h-12 sm:h-14 w-auto drop-shadow-md group-hover:scale-105 transition-transform duration-300" width={160} height={70} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <Link href="/" className="text-white hover:text-[#17479E] transition">
              Home
            </Link>

            {/* About Us Dropdown */}
            <div className="relative group py-2">
              <Link href="/about-us" className="flex items-center gap-1 hover:text-[#17479E] transition">
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
              </Link>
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
                  Our Infrastructure
                </Link>
              </div>
            </div>

            {/* Products Mega Menu Trigger */}
            <div className="relative group py-2">
              <Link href="/products" className="flex items-center gap-1 text-white hover:text-[#17479E] transition">
                <span>Products</span>
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
              </Link>

              {/* Mega Menu Overlay */}
              <div className="absolute top-full -left-20 w-[640px] bg-[#141414] border border-[#262626] rounded-xl shadow-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="flex justify-between items-center pb-4 mb-4 border-b border-[#262626]">
                  <div>
                    <h4 className="text-white font-bold text-sm">Product Catalogue & Refinish Systems</h4>
                    <p className="text-xs text-gray-400">Discover paints, abrasives, and detailing products</p>
                  </div>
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
                      Colour Matching
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Precision computerized shade creation and formulations.</p>
                  </Link>
                </div>
              </div>
            </div>

            {/* Brands Dropdown */}
            <div className="relative group py-2">
              <Link href="/brands" className="flex items-center gap-1 hover:text-[#17479E] transition">
                <span>Brands</span>
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
              </Link>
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
                  Asian Paints
                </Link>
              </div>
            </div>

            <Link href="/industries-we-serve" className="hover:text-[#17479E] transition">
              Industries
            </Link>

            <Link href="/applications" className="hover:text-[#17479E] transition">
              Applications
            </Link>

            <Link href="/gallery" className="hover:text-[#17479E] transition">
              Gallery
            </Link>

            {/* Resources Dropdown */}
            <div className="relative group py-2">
              <span className="flex items-center gap-1 cursor-pointer hover:text-[#17479E] transition">
                <span>Resources</span>
                <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
              </span>
              <div className="absolute top-full left-0 w-48 bg-[#171717] border border-[#2b2b2b] rounded-lg shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link href="/technical-resources" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Technical Resources
                </Link>
                <Link href="/blog" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  Blog & Knowledge
                </Link>
                <Link href="/faqs" className="block px-4 py-2 hover:bg-[#222222] hover:text-[#17479E] transition">
                  FAQs
                </Link>
              </div>
            </div>

            <Link href="/contact-us" className="hover:text-[#17479E] transition">
              Contact
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/products"
              className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-[#222222] transition"
              title="Search Products"
            >
              <Search className="w-5 h-5" />
            </Link>
            <Link
              href="/request-a-quote"
              className="px-5 py-2.5 rounded bg-[#17479E] hover:bg-[#01326F] text-white font-bold text-xs uppercase tracking-wider transition shadow-md"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <Link
              href="/request-a-quote"
              className="px-3 py-1.5 rounded bg-[#17479E] text-white font-bold text-xs"
            >
              Quote
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded text-gray-300 hover:text-white hover:bg-[#222222]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#141414] border-b border-[#262626] px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-white hover:text-[#17479E] font-semibold"
          >
            Home
          </Link>

          <div>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="w-full flex justify-between items-center py-2 text-white hover:text-[#17479E] font-semibold"
            >
              <span>Products</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} />
            </button>
            {productsOpen && (
              <div className="pl-4 space-y-2 py-2 text-sm text-gray-300 border-l-2 border-[#17479E] ml-2">
                <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">All Products</Link>
                <Link href="/automotive-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Automotive Paints</Link>
                <Link href="/industrial-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Industrial Paints</Link>
                <Link href="/automotive-refinish" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Automotive Refinish</Link>
                <Link href="/abrasives-sanding" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Abrasives & Sanding</Link>
                <Link href="/polishing-finishing" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Polishing & Finishing</Link>
                <Link href="/colour-matching-solutions" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Colour Matching</Link>
              </div>
            )}
          </div>

          <div>
            <button
              onClick={() => setBrandsOpen(!brandsOpen)}
              className="w-full flex justify-between items-center py-2 text-white hover:text-[#17479E] font-semibold"
            >
              <span>Brands</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${brandsOpen ? "rotate-180" : ""}`} />
            </button>
            {brandsOpen && (
              <div className="pl-4 space-y-2 py-2 text-sm text-gray-300 border-l-2 border-[#17479E] ml-2">
                <Link href="/brands" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">All Brands</Link>
                <Link href="/brands/3m" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">3M</Link>
                <Link href="/brands/norton" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Norton</Link>
                <Link href="/brands/esdee-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Esdee Paints</Link>
                <Link href="/brands/jotun" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Jotun</Link>
                <Link href="/brands/asian-paints" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#17479E]">Asian Paints</Link>
              </div>
            )}
          </div>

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
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
