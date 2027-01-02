"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { 
  ChevronRight, 
  Send, 
  FileText, 
  CheckCircle2, 
  Phone, 
  MessageCircle,
  Building,
  User,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  PackageCheck,
  ArrowRight,
  Search,
  ChevronDown,
  X
} from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { CATEGORIES_LIST, INITIAL_PRODUCTS } from "@/data/catalogue";
import { STRUCTURED_BRAND_PAGES } from "@/data/brand-pages";

interface QuoteProductOption {
  id: string;
  name: string;
  brand: string;
  category: string;
}

const ALL_QUOTE_PRODUCTS: QuoteProductOption[] = [
  ...INITIAL_PRODUCTS.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    category: p.category,
  })),
  ...STRUCTURED_BRAND_PAGES.flatMap((brand) =>
    brand.categories.flatMap((cat) =>
      cat.products.map((prod) => ({
        id: `${brand.slug}-${cat.id}-${prod.name}`,
        name: prod.name,
        brand: brand.name,
        category: cat.title,
      }))
    )
  ),
];

const ALL_QUOTE_CATEGORIES: string[] = Array.from(
  new Set([
    ...CATEGORIES_LIST.map((c) => c.name),
    ...STRUCTURED_BRAND_PAGES.flatMap((brand) =>
      brand.categories.map((cat) => cat.title)
    ),
  ])
);

export default function RequestAQuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [quoteProducts, setQuoteProducts] =
    useState<QuoteProductOption[]>(ALL_QUOTE_PRODUCTS);
  const [productSearch, setProductSearch] = useState("");
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const productPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then((res) => res.json())
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          const mapped: QuoteProductOption[] = json.data.map(
            (p: {
              id: string;
              name: string;
              brand: string;
              category: string;
              subCategory?: string;
            }) => ({
              id: p.id,
              name: p.name,
              brand: p.brand,
              category: p.subCategory || p.category,
            })
          );
          setQuoteProducts(mapped);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const quoteCategories = useMemo(
    () =>
      Array.from(
        new Set([
          ...ALL_QUOTE_CATEGORIES,
          ...quoteProducts.map((p) => p.category),
        ])
      ),
    [quoteProducts]
  );

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    company: "",
    city: "Pimpri-Chinchwad",
    category: "All Categories",
    product: "",
    requirement: "",
    isBulk: false
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramProduct = params.get("product");
    const paramBrand = params.get("brand");
    const paramRequirement = params.get("requirement");

    if (paramProduct || paramBrand || paramRequirement) {
      const matched = paramProduct
        ? ALL_QUOTE_PRODUCTS.find(
            (p) => p.name.toLowerCase() === paramProduct.toLowerCase()
          )
        : undefined;

      if (paramProduct) {
        setProductSearch(paramProduct);
      }

      setFormData((prev) => ({
        ...prev,
        product: matched ? matched.name : paramProduct || prev.product,
        category: matched ? matched.category : prev.category,
        requirement:
          paramRequirement ||
          (paramProduct
            ? `Enquiry for ${paramProduct}${paramBrand ? ` (${paramBrand})` : ""}`
            : paramBrand
            ? `Enquiry for ${paramBrand} products`
            : prev.requirement),
      }));
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        productPickerRef.current &&
        !productPickerRef.current.contains(event.target as Node)
      ) {
        setProductDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProducts = useMemo(() => {
    const query = productSearch.trim().toLowerCase();
    return quoteProducts.filter((item) => {
      const matchesCategory =
        formData.category === "All Categories" ||
        item.category === formData.category;
      if (!query) return matchesCategory;
      const matchesQuery =
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [formData.category, productSearch, quoteProducts]);

  const handleSelectProduct = (item: QuoteProductOption) => {
    setProductSearch(item.name);
    setFormData((prev) => ({
      ...prev,
      product: item.name,
      category: item.category,
      requirement: prev.requirement.trim()
        ? prev.requirement
        : `Enquiry for ${item.name} (${item.brand})`,
    }));
    setProductDropdownOpen(false);
  };

  const handleClearProduct = () => {
    setProductSearch("");
    setFormData((prev) => ({ ...prev, product: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "quote",
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email,
          company: formData.company,
          city: formData.city,
          category: formData.category,
          product: formData.product || productSearch.trim(),
          subject: formData.isBulk ? "Bulk Quotation Request" : "Product Quotation Request",
          message: formData.requirement,
          isBulk: formData.isBulk,
        }),
      });
      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
      };
      if (!response.ok || !payload.success) {
        setSubmitError(
          payload.message || "Could not submit quotation request. Please try again."
        );
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Network error while submitting request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Header Banner */}
      <SubpageHero
        eyebrow="The Colour Galaxy"
        title="Official Quotation & Enquiry Request"
        
        description="Submit your individual product or bulk requirement details. Our commercial sales desk in Pimpri-Chinchwad will prepare a verified quotation with authorized pricing."
        breadcrumb={[{"label":"Request a Quote"}]}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex-1 w-full">
        {submitted ? (
          <div className="p-10 rounded-2xl border border-[#532C8C] bg-[#F9F9F9] text-center space-y-4 max-w-xl mx-auto shadow-xl">
            <div className="w-16 h-16 rounded-full bg-[#532C8C] text-white flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0D0E14]">Enquiry Received Successfully!</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Thank you, <strong className="text-black">{formData.name}</strong>. Our team in Pimpri-Chinchwad has received your requirements
              {formData.product ? (
                <>
                  {" "}for <strong className="text-black">{formData.product}</strong>
                </>
              ) : null}
              . An official quotation will be shared with you shortly.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded bg-tcg-dotted text-[#0D0E14] border-t border-[#E6E4DF] font-bold text-xs uppercase"
              >
                Submit Another Request
              </button>
              <Link
                href="/products"
                className="px-6 py-2.5 rounded bg-[#532C8C] text-white font-bold text-xs uppercase"
              >
                Browse Catalogue
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Side: Commercial Information, Assurance & Details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#532C8C]">
                  Direct Trade Desk
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D0E14] tracking-tight">
                  Commercial Pricing & Workshop Supply
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed font-light">
                  We supply genuine automotive paints, high-solid 2K clearcoats, heavy-duty epoxy primers, and 3M/Norton abrasives with official trade discounts and tax invoices.
                </p>
              </div>

              {/* Benefits / Guarantees Highlights */}
              <div className="space-y-6 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] text-[#532C8C] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0D0E14]">100% Genuine Branded Stock</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      Direct factory supply from authorized manufacturers including Esdee, 3M, Norton, Asian Paints, and Jotun.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] text-[#532C8C] flex items-center justify-center shrink-0">
                    <PackageCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0D0E14]">Direct Wholesale Tier Pricing</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      Competitive slab pricing tailored for authorized body shops, detailing centers, and industrial facilities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] text-[#532C8C] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0D0E14]">Swift Quotation Turnaround</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      Verified rate sheets and delivery schedules issued within 2 hours during normal business operating hours.
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="p-6 rounded-2xl bg-tcg-dotted text-[#0D0E14] border-t border-[#E6E4DF] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#532C8C]">
                    Immediate Assistance
                  </span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Have an urgent requirement or need assistance identifying the right formulation or abrasive grit?
                </p>
                <div className="pt-2 border-t border-gray-800 space-y-2 text-xs">
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#532C8C]" />
                    <a href="tel:+918956410826" className="hover:text-[#532C8C] font-semibold transition">
                      +91 89564 10826
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#532C8C]" />
                    <span className="text-gray-400">Pimpri-Chinchwad, Pune, Maharashtra</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Attractive Quotation Request Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E5E5E5] rounded-2xl shadow-xl p-6 sm:p-10">
                <div className="mb-6 pb-4 border-b border-gray-100">
                  <span className="text-xs font-bold text-[#532C8C] uppercase tracking-wider">
                    RFQ Form
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0D0E14] mt-1">
                    Requirement & Contact Details
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Fill out your specs below. Our commercial sales desk will contact you with a verified quotation.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Customer Contact Information */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#532C8C]" />
                      Contact & Business Details
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Mobile Number (WhatsApp Preferred) *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 89564 10826"
                          value={formData.mobile}
                          onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. rahul@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Company / Workshop Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Precision Bodyshop"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] transition"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          City / Location *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Pimpri-Chinchwad, Pune"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] transition"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Requirement Details */}
                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-[#532C8C]" />
                      Product Requirement
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Primary Category *
                        </label>
                        <select
                          required
                          value={formData.category}
                          onChange={(e) => {
                            const nextCat = e.target.value;
                            setFormData((prev) => ({
                              ...prev,
                              category: nextCat,
                            }));
                            setProductDropdownOpen(true);
                          }}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] bg-white transition"
                        >
                          <option value="All Categories">All Categories (Search All Products)</option>
                          {quoteCategories.map((categoryName) => (
                            <option key={categoryName} value={categoryName}>
                              {categoryName}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center sm:pt-6">
                        <label className="flex items-center gap-2.5 text-xs font-semibold text-gray-800 cursor-pointer bg-gray-50 px-3.5 py-3 rounded-lg border border-gray-200 hover:border-gray-300 w-full transition">
                          <input
                            type="checkbox"
                            checked={formData.isBulk}
                            onChange={(e) => setFormData({ ...formData, isBulk: e.target.checked })}
                            className="rounded border-gray-300 text-[#532C8C] focus:ring-[#532C8C] w-4 h-4"
                          />
                          <span>Bulk / Multi-Product Order</span>
                        </label>
                      </div>

                      {/* Searchable Product Name Picker */}
                      <div className="sm:col-span-2 relative" ref={productPickerRef}>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-semibold text-gray-700">
                            Search &amp; Select Product Name
                          </label>
                          <span className="text-[10px] font-mono text-gray-500">
                            {filteredProducts.length} of {ALL_QUOTE_PRODUCTS.length} products
                          </span>
                        </div>
                        <div className="relative">
                          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            type="text"
                            placeholder="Search by product name, brand (3M, Norton, Esdee, Greenovoc, PPG, Sigma)..."
                            value={productSearch}
                            onFocus={() => setProductDropdownOpen(true)}
                            onKeyDown={(e) => {
                              if (e.key === "Escape") {
                                setProductDropdownOpen(false);
                              }
                            }}
                            onChange={(e) => {
                              const value = e.target.value;
                              setProductSearch(value);
                              setFormData((prev) => ({
                                ...prev,
                                product: value,
                              }));
                              setProductDropdownOpen(true);
                            }}
                            className="w-full pl-9 pr-16 p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] bg-white transition"
                          />
                          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                            {productSearch && (
                              <button
                                type="button"
                                onClick={handleClearProduct}
                                aria-label="Clear selected product"
                                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setProductDropdownOpen((prev) => !prev)}
                              aria-label="Toggle product list"
                              className="p-1 text-gray-400 hover:text-[#532C8C] cursor-pointer"
                            >
                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${
                                  productDropdownOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        {productDropdownOpen && (
                          <div className="absolute z-30 left-0 right-0 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-[#E6E4DF] bg-white shadow-xl divide-y divide-gray-100">
                            {filteredProducts.length > 0 ? (
                              filteredProducts.map((item) => {
                                const isSelected =
                                  formData.product.toLowerCase() ===
                                  item.name.toLowerCase();
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleSelectProduct(item)}
                                    className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 transition cursor-pointer ${
                                      isSelected
                                        ? "bg-[#F5F0FC] text-[#532C8C]"
                                        : "hover:bg-[#FAF9F7] text-[#0D0E14]"
                                    }`}
                                  >
                                    <div className="min-w-0">
                                      <div className="text-xs font-bold truncate">
                                        {item.name}
                                      </div>
                                      <div className="text-[11px] text-gray-500 truncate">
                                        {item.brand} · {item.category}
                                      </div>
                                    </div>
                                    {isSelected && (
                                      <CheckCircle2 className="w-4 h-4 text-[#532C8C] shrink-0" />
                                    )}
                                  </button>
                                );
                              })
                            ) : (
                              <div className="px-4 py-5 text-center space-y-2">
                                <p className="text-xs text-gray-500">
                                  No matching products in <strong>{formData.category}</strong>.
                                </p>
                                {formData.category !== "All Categories" && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setFormData((prev) => ({
                                        ...prev,
                                        category: "All Categories",
                                      }))
                                    }
                                    className="text-xs font-bold text-[#532C8C] hover:text-[#F36F21] underline cursor-pointer"
                                  >
                                    Search across all categories
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Requirement Details, Product Names, Quantity or Shade Code *
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Please list the products, quantities (e.g. 10 litres 2K Clearcoat, 20 boxes Norton Sanding Discs P320), or specific shade code..."
                          value={formData.requirement}
                          onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                          className="w-full p-3 text-xs rounded-lg border border-[#D1D5DB] focus:outline-none focus:border-[#532C8C] transition"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-2 space-y-3">
                    {submitError && (
                      <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                        {submitError}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] disabled:opacity-60 text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />{" "}
                      {submitting ? "Submitting..." : "Submit Quotation Request"}
                    </button>
                    <p className="text-[11px] text-gray-500 text-center">
                      No public payment or cart. All enquiries are addressed personally with authorized rates.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
