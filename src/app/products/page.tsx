"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  RotateCcw,
  Layers,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ComparisonTray } from "@/components/catalogue/ComparisonTray";
import {
  INITIAL_PRODUCTS,
  ProductItem,
  BRANDS_LIST,
  CATEGORIES_LIST,
} from "@/data/catalogue";
import { STRUCTURED_BRAND_PAGES } from "@/data/brand-pages";

type CatalogueEntry =
  | {
      kind: "standard";
      id: string;
      name: string;
      brand: string;
      category: string;
      searchText: string;
      product: ProductItem;
    }
  | {
      kind: "structured";
      id: string;
      name: string;
      brand: string;
      brandSlug: string;
      brandLogo: string;
      accentColor: string;
      category: string;
      categoryId: string;
      subtitle?: string;
      application?: string;
      description?: string;
      priorityBadge?: string;
      searchText: string;
    };

const STRUCTURED_BRAND_ORDER = [
  "ppg-asian-paints",
  "asian-paints-ppg",
  "sigma",
];

const ORDERED_STRUCTURED_BRANDS = STRUCTURED_BRAND_ORDER.map((slug) =>
  STRUCTURED_BRAND_PAGES.find((b) => b.slug === slug)
).filter((b): b is (typeof STRUCTURED_BRAND_PAGES)[number] => Boolean(b));

const ALL_FILTER_BRANDS = [
  ...BRANDS_LIST.map((b) => ({ slug: b.slug, name: b.name })),
  ...ORDERED_STRUCTURED_BRANDS.map((b) => ({ slug: b.slug, name: b.name })),
];

const ALL_FILTER_CATEGORIES = Array.from(
  new Set([
    ...CATEGORIES_LIST.map((c) => c.name),
    ...ORDERED_STRUCTURED_BRANDS.flatMap((b) =>
      b.categories.map((cat) => cat.title)
    ),
  ])
);

const ALL_CATALOGUE_ITEMS: CatalogueEntry[] = [
  ...INITIAL_PRODUCTS.map((prod): CatalogueEntry => ({
    kind: "standard",
    id: prod.id,
    name: prod.name,
    brand: prod.brand,
    category: prod.category,
    searchText: `${prod.name} ${prod.shortDescription} ${prod.brand} ${prod.category}`.toLowerCase(),
    product: prod,
  })),
  ...ORDERED_STRUCTURED_BRANDS.flatMap((brand) =>
    brand.categories.flatMap((cat) =>
      cat.products.map((prod): CatalogueEntry => ({
        kind: "structured",
        id: `${brand.slug}-${cat.id}-${prod.name}`,
        name: prod.name,
        brand: brand.name,
        brandSlug: brand.slug,
        brandLogo: brand.logo,
        accentColor: brand.accentColor,
        category: prod.categoryLabel || cat.title,
        categoryId: cat.id,
        subtitle: prod.subtitle,
        application: prod.application,
        description: prod.description,
        priorityBadge: prod.priorityBadge,
        searchText: `${prod.name} ${prod.subtitle || ""} ${prod.application || ""} ${prod.description || ""} ${brand.name} ${cat.title} ${prod.categoryLabel || ""}`.toLowerCase(),
      }))
    )
  ),
];

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc");
  const [comparedProducts, setComparedProducts] = useState<ProductItem[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedBrand !== "all" ||
    selectedCategory !== "all";

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const brandFilter = selectedBrand.toLowerCase();
    const categoryFilter = selectedCategory
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    return ALL_CATALOGUE_ITEMS.filter((item) => {
      const matchesSearch = query === "" || item.searchText.includes(query);

      const matchesBrand =
        selectedBrand === "all" || item.brand.toLowerCase() === brandFilter;

      const matchesCategory =
        selectedCategory === "all" ||
        item.category.toLowerCase().replace(/[^a-z0-9]/g, "") ===
          categoryFilter;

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

      {/* Hero Banner */}
      <SubpageHero
        eyebrow="OEM Formulations · Commercial Systems · Batch Stock"
        title="Product Catalogue &"
        highlight="Solutions"
        description="Explore our trade portfolio of automotive refinish paints, high-performance protective coatings, precision abrasives, and computerized shade formulation systems."
        breadcrumb={[{ label: "Products Catalogue" }]}
      />

      {/* Main Catalogue Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1 space-y-4">
            {/* Mobile Filter Icon Toggle */}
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

              {/* Search filter input */}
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

              {/* Brand filter */}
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
                    All Brands ({ALL_FILTER_BRANDS.length})
                  </option>
                  {ALL_FILTER_BRANDS.map((b) => (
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
                  <option value="all">
                    All Categories ({ALL_FILTER_CATEGORIES.length})
                  </option>
                  {ALL_FILTER_CATEGORIES.map((categoryName) => (
                    <option key={categoryName} value={categoryName}>
                      {categoryName}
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

            {/* Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((item, idx) => (
                  <div
                    key={item.id}
                    className="[content-visibility:auto] [contain-intrinsic-size:430px]"
                  >
                    {item.kind === "standard" ? (
                      <ProductCard
                        product={item.product}
                        priority={idx < 3}
                        isCompared={comparedProducts.some(
                          (p) => p.id === item.product.id
                        )}
                        onToggleCompare={handleToggleCompare}
                      />
                    ) : (
                      <div className="group h-full rounded-none bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between overflow-hidden relative">
                        <div
                          className="h-1 w-full"
                          style={{ backgroundColor: item.accentColor }}
                        />

                        <div
                          className="relative p-6 flex items-center justify-center min-h-[220px] overflow-hidden"
                          style={{
                            background: `radial-gradient(circle at 50% 55%, ${item.accentColor}14 0%, #F8FAFC 75%)`,
                          }}
                        >
                          <span
                            className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[11px] font-bold tracking-wider uppercase z-10 shadow-sm"
                            style={{ backgroundColor: item.accentColor }}
                          >
                            {item.brand}
                          </span>

                          {item.priorityBadge && (
                            <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] text-[#F36F21] font-bold z-10 bg-[#FFF6F0] border border-[#F36F21]/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                              <Star className="w-3 h-3 fill-[#F36F21]" />
                              {item.priorityBadge}
                            </span>
                          )}

                          <div className="w-full h-40 relative flex items-center justify-center p-4">
                            <Image
                              src={item.brandLogo}
                              alt={`${item.brand} Logo`}
                              width={200}
                              height={72}
                              unoptimized
                              className="object-contain max-h-20 w-auto drop-shadow-sm group-hover:scale-105 transition-transform duration-300 ease-out"
                            />
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                              <span
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: item.accentColor }}
                              />
                              <span
                                className="text-[10px] font-bold uppercase tracking-wider truncate"
                                style={{ color: item.accentColor }}
                              >
                                {item.brand} · {item.category}
                              </span>
                            </div>
                            <h3 className="text-base font-bold text-[#111111] group-hover:underline transition-colors line-clamp-2">
                              <Link
                                href={`/brands/${item.brandSlug}#${item.categoryId}`}
                              >
                                {item.name}
                              </Link>
                            </h3>
                            {(item.description ||
                              item.application ||
                              item.subtitle) && (
                              <p className="text-xs text-[#555555] mt-2 line-clamp-2 leading-relaxed">
                                {item.description ||
                                  item.application ||
                                  item.subtitle}
                              </p>
                            )}
                          </div>

                          <div className="pt-4 mt-4 border-t border-[#F0F0F0]">
                            <Link
                              href={`/request-a-quote?product=${encodeURIComponent(item.name)}&brand=${encodeURIComponent(item.brand)}`}
                              className="block w-full py-2 px-3 rounded text-white font-bold text-xs tracking-wider uppercase text-center transition shadow-sm hover:opacity-90"
                              style={{ backgroundColor: item.accentColor }}
                            >
                              Get Best Price
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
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
                  We could not find products matching &ldquo;{searchTerm}
                  &rdquo;. Try resetting your active category or brand filters.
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
        onRemove={(id) =>
          setComparedProducts((prev) => prev.filter((p) => p.id !== id))
        }
        onClear={() => setComparedProducts([])}
      />
    </div>
  );
}
