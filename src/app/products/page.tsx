"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  RotateCcw, 
  Layers, 
  ChevronRight,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  CheckCircle2,
  Boxes,
  Zap,
  Tag
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ComparisonTray } from "@/components/catalogue/ComparisonTray";
import { INITIAL_PRODUCTS, ProductItem, BRANDS_LIST, CATEGORIES_LIST } from "@/data/catalogue";

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return INITIAL_PRODUCTS.filter((prod) => {
      const matchesSearch =
        searchTerm === "" ||
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.category.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesBrand =
        selectedBrand === "all" || prod.brand.toLowerCase() === selectedBrand.toLowerCase();

      const matchesCategory =
        selectedCategory === "all" ||
        prod.category.toLowerCase().replace(/[^a-z0-9]/g, "") ===
          selectedCategory.toLowerCase().replace(/[^a-z0-9]/g, "");

      return matchesSearch && matchesBrand && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      return 0;
    });
  }, [searchTerm, selectedBrand, selectedCategory, sortBy]);

  const handleToggleCompare = (product: ProductItem) => {
    setComparedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        alert("Maximum 4 products can be compared simultaneously.");
        return prev;
      }
      return [...prev, product];
    });
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedBrand("all");
    setSelectedCategory("all");
    setSortBy("name-asc");
  };

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Kinetic Text & Glow */}
      <SubpageHero
        eyebrow="OEM Formulations Â· Commercial Systems Â· Batch Stock"
        title="Product Catalogue &"
        highlight="Solutions"
        description="Explore our trade portfolio of automotive refinish paints, high-performance protective coatings, precision abrasives, and computerized shade formulation systems."
        breadcrumb={[{"label":"Products Catalogue"}]}
      />

      {/* Main Catalogue Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="p-6 rounded-2xl border border-slate-200/90 bg-slate-50/80 backdrop-blur-sm space-y-6 shadow-sm sticky top-28">
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <h3 className="font-bold text-sm text-[#F36F21] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#532C8C]" />
                  Filters &amp; Refinements
                </h3>
                <button
                  onClick={handleClearFilters}
                  className="text-xs text-slate-500 hover:text-black flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3 h-3 text-[#532C8C]" /> Reset
                </button>
              </div>

              {/* Search filter input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                  <span>Search</span>
                  {searchTerm && (
                    <span className="text-[10px] text-blue-700 font-semibold lowercase">filtering</span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search product, code, or brand..."
                    className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white transition-all shadow-sm"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Brand filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Partner Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white transition-all shadow-sm font-medium"
                >
                  <option value="all">All Brands ({BRANDS_LIST.length})</option>
                  {BRANDS_LIST.map((b) => (
                    <option key={b.slug} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Product Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white transition-all shadow-sm font-medium"
                >
                  <option value="all">All Categories ({CATEGORIES_LIST.length})</option>
                  {CATEGORIES_LIST.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bulk Enquiry Direct Banner */}
              <div className="p-5 rounded-2xl bg-[#F36F21] text-white space-y-3.5 border border-slate-800 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center gap-2 text-[#532C8C] font-bold text-xs uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>Bulk Trade Quotes</span>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed">
                  Looking for regular workshop supply, factory wholesale, or multi-item schedules?
                </p>

                <Link
                  href="/request-a-quote?bulk=true"
                  className="block text-center py-2.5 px-3 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-600/25"
                >
                  Submit Bulk Schedule
                </Link>
              </div>
            </div>
          </aside>

          {/* Products Grid Area */}
          <main className="lg:col-span-3 space-y-6">
            {/* Top Bar Sort and Results Count */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#532C8C] animate-pulse" />
                <span className="text-xs text-slate-600 font-medium">
                  Showing <strong className="text-black font-extrabold">{filteredProducts.length}</strong> active formulations
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">Sort Order:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-2 rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] bg-white text-xs font-semibold shadow-sm"
                >
                  <option value="name-asc">Product Name (A - Z)</option>
                  <option value="name-desc">Product Name (Z - A)</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    isCompared={comparedProducts.some((p) => p.id === prod.id)}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 px-6 border-2 border-dashed border-slate-300 rounded-3xl space-y-4 bg-slate-50">
                <div className="w-12 h-12 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-800">No matching formulations found</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  We could not find products matching &ldquo;{searchTerm}&rdquo;. Try resetting your active category or brand filters.
                </p>
                <button
                  onClick={handleClearFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] text-white font-extrabold text-xs uppercase tracking-wider shadow-md transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
      <FloatingWhatsApp />
      <ComparisonTray
        items={comparedProducts}
        onRemove={(id) => setComparedProducts((prev) => prev.filter((p) => p.id !== id))}
        onClear={() => setComparedProducts([])}
      />
    </div>
  );
}
