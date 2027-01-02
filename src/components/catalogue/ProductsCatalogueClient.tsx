"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  RotateCcw,
  Layers,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ComparisonTray } from "@/components/catalogue/ComparisonTray";
import { ProductItem } from "@/data/catalogue";
import type { ManagedProduct } from "@/lib/product-store";

interface ProductsCatalogueClientProps {
  products: ManagedProduct[];
  initialBrand?: string;
  initialCategory?: string;
}

const DEFAULT_BRAND_NAMES = [
  "3M",
  "Norton",
  "Esdee Paints",
  "Greenovoc",
  "PPG Asian Paints",
  "Asian Paints PPG",
  "Sigma",
];

const DEFAULT_CATEGORY_NAMES = [
  "Automotive Paints",
  "Industrial Paints",
  "Automotive Refinish",
  "Abrasives & Sanding",
  "Polishing & Finishing",
  "Paint Accessories",
  "Colour Matching",
];

export function ProductsCatalogueClient({
  products,
  initialBrand = "all",
  initialCategory = "all",
}: ProductsCatalogueClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState("name-asc");
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filterBrands = useMemo(
    () =>
      Array.from(
        new Set([...DEFAULT_BRAND_NAMES, ...products.map((p) => p.brand)])
      ),
    [products]
  );

  const filterCategories = useMemo(
    () =>
      Array.from(
        new Set([
          ...DEFAULT_CATEGORY_NAMES,
          ...products.map((p) => p.category),
        ])
      ),
    [products]
  );

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedBrand !== "all" ||
    selectedCategory !== "all";

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const brandFilter = selectedBrand.toLowerCase();
    const categoryFilter = selectedCategory
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    return products
      .filter((item) => {
        const searchText = [
          item.name,
          item.sku,
          item.shortDescription,
          item.description,
          item.brand,
          item.category,
          item.subCategory,
          ...(item.applications || []),
        ]
          .join(" ")
          .toLowerCase();

        const matchesSearch = query === "" || searchText.includes(query);
        const matchesBrand =
          selectedBrand === "all" || item.brand.toLowerCase() === brandFilter;
        const matchesCategory =
          selectedCategory === "all" ||
          item.category.toLowerCase().replace(/[^a-z0-9]/g, "") ===
            categoryFilter ||
          item.subCategory.toLowerCase().replace(/[^a-z0-9]/g, "") ===
            categoryFilter;

        return matchesSearch && matchesBrand && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "name-asc") return a.name.localeCompare(b.name);
        if (sortBy === "name-desc") return b.name.localeCompare(a.name);
        return 0;
      });
  }, [products, searchTerm, selectedBrand, selectedCategory, sortBy]);

  const handleToggleCompare = (product: ProductItem) => {
    setComparedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) return prev.filter((p) => p.id !== product.id);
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
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-4">
            <div className="lg:hidden flex items-center justify-end">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                aria-label={mobileFiltersOpen ? "Close filters" : "Open filters"}
                aria-expanded={mobileFiltersOpen}
                className="relative inline-flex items-center justify-center p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm text-[#532C8C] hover:border-[#532C8C] hover:bg-[#F5F0FC] transition cursor-pointer"
              >
                {mobileFiltersOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <SlidersHorizontal className="w-5 h-5" />
                )}
                {hasActiveFilters && !mobileFiltersOpen && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F36F21]" />
                )}
              </button>
            </div>

            <div
              className={`${
                mobileFiltersOpen ? "block" : "hidden"
              } lg:block p-6 rounded-2xl border border-slate-200/90 bg-slate-50/80 backdrop-blur-sm space-y-6 shadow-sm lg:sticky lg:top-28`}
            >
              <div className="flex justify-between items-center pb-4 border-b border-slate-200">
                <h3 className="font-bold text-sm text-[#F36F21] flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#532C8C]" />
                  Filters &amp; Refinements
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleClearFilters}
                    className="text-xs text-slate-500 hover:text-black flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3 text-[#532C8C]" /> Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className="lg:hidden p-1 rounded-lg text-slate-500 hover:text-black hover:bg-slate-200/70 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-between">
                  <span>Search</span>
                  {searchTerm && (
                    <span className="text-[10px] text-blue-700 font-semibold lowercase">
                      filtering
                    </span>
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

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Partner Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white transition-all shadow-sm font-medium"
                >
                  <option value="all">
                    All Brands ({filterBrands.length})
                  </option>
                  {filterBrands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Product Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#532C8C] focus:ring-2 focus:ring-blue-600/20 bg-white transition-all shadow-sm font-medium"
                >
                  <option value="all">
                    All Categories ({filterCategories.length})
                  </option>
                  {filterCategories.map((categoryName) => (
                    <option key={categoryName} value={categoryName}>
                      {categoryName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="p-5 rounded-2xl bg-[#F36F21] text-white space-y-3.5 border border-slate-800 shadow-xl relative overflow-hidden group">
                <div className="flex items-center gap-2 text-[#532C8C] font-bold text-xs uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>Bulk Trade Quotes</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Looking for regular workshop supply, factory wholesale, or multi-item schedules?
                </p>
                <Link
                  href="/request-a-quote?bulk=true"
                  className="block text-center py-2.5 px-3 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] active:scale-95 text-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-md"
                >
                  Submit Bulk Schedule
                </Link>
              </div>
            </div>
          </aside>

          {/* Products Grid Area */}
          <main className="lg:col-span-3 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#532C8C] animate-pulse" />
                <span className="text-xs text-slate-600 font-medium">
                  Showing{" "}
                  <strong className="text-black font-extrabold">
                    {filteredProducts.length}
                  </strong>{" "}
                  active formulations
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

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, idx) => (
                  <div
                    key={product.id}
                    className="[content-visibility:auto] [contain-intrinsic-size:430px]"
                  >
                    <ProductCard
                      product={product}
                      priority={idx < 3}
                      isCompared={comparedProducts.some(
                        (p) => p.id === product.id
                      )}
                      onToggleCompare={handleToggleCompare}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 px-6 border-2 border-dashed border-slate-300 rounded-3xl space-y-4 bg-slate-50">
                <div className="w-12 h-12 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center mx-auto">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-800">
                  No matching formulations found
                </h3>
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

      <ComparisonTray
        items={comparedProducts}
        onRemove={(id) =>
          setComparedProducts((prev) => prev.filter((p) => p.id !== id))
        }
        onClear={() => setComparedProducts([])}
      />
    </>
  );
}
