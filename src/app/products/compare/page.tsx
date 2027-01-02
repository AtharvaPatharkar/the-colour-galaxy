"use client";

import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { INITIAL_PRODUCTS, ProductItem } from "@/data/catalogue";

const BRAND_COLORS: Record<string, string> = {
  Norton: "#17428C",
  "3M": "#FF0000",
  "Esdee Paints": "#E11D48",
  Greenovoc: "#10B981",
  "PPG Asian Paints": "#0072CE",
  "Asian Paints PPG": "#E1251B",
  Sigma: "#0B3B6E",
};

function CompareContent() {
  const searchParams = useSearchParams();
  const ids = searchParams.get("ids")?.split(",") || [];
  const [allProducts, setAllProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then((res) => res.json())
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          setAllProducts(json.data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const selectedProducts = allProducts.filter((p) => ids.includes(p.id));

  // Collect all unique specification keys
  const specKeys = Array.from(
    new Set(selectedProducts.flatMap((p) => Object.keys(p.specs || {})))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-black mb-8 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Products Catalogue
      </Link>

      <div className="mb-8">
        <span className="text-xs font-bold text-[#17479E] uppercase tracking-wider">
          Side-by-Side Comparison
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0D0E14] mt-1">
          Comparing {selectedProducts.length} Selected Products
        </h1>
        <p className="text-xs text-neutral-500 mt-1">
          Review specifications, applications, and recommended use cases. All products available on quotation enquiry.
        </p>
      </div>

      {selectedProducts.length > 0 ? (
        <div className="overflow-x-auto border border-neutral-200 bg-white">
          <table className="w-full text-left text-xs min-w-[700px]">
            {/* Header: Product Overview */}
            <thead>
              <tr className="bg-[#FAF9F7] text-[#0D0E14] border-b border-neutral-200">
                <th className="p-5 w-48 text-neutral-500 font-bold uppercase tracking-wider text-[11px] align-bottom">
                  Feature / Product
                </th>
                {selectedProducts.map((p) => {
                  const brandColor = BRAND_COLORS[p.brand] || "#17479E";
                  return (
                    <th key={p.id} className="p-5 w-64 align-top">
                      <div className="h-28 w-full flex items-center justify-center mb-3">
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={120}
                          height={96}
                          unoptimized
                          className="object-contain max-h-24 w-auto"
                        />
                      </div>
                      <span
                        className="inline-block px-2 py-0.5 rounded-full text-[10px] text-white font-bold uppercase tracking-wider"
                        style={{ backgroundColor: brandColor }}
                      >
                        {p.brand}
                      </span>
                      <Link
                        href={`/products/${p.slug}`}
                        className="text-sm font-bold text-[#0D0E14] hover:underline block mt-1.5"
                      >
                        {p.name}
                      </Link>
                      <Link
                        href={`/request-a-quote?product=${encodeURIComponent(p.name)}`}
                        className="inline-block mt-3 px-3.5 py-1.5 rounded text-white font-bold text-[10px] uppercase tracking-wide hover:opacity-90 transition"
                        style={{ backgroundColor: brandColor }}
                      >
                        Get Best Price
                      </Link>
                    </th>
                  );
                })}
              </tr>
            </thead>

            {/* Specs & Attributes */}
            <tbody className="divide-y divide-gray-100 text-gray-700">
              <tr className="bg-[#F9F9F9]">
                <td className="p-4 font-bold text-black">Category</td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-4 font-semibold text-gray-800">{p.category}</td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-black">Description</td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-4 leading-relaxed text-gray-600">{p.shortDescription}</td>
                ))}
              </tr>

              <tr className="bg-[#F9F9F9]">
                <td className="p-4 font-bold text-black">Applications</td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {p.applications.map((app) => (
                        <span key={app} className="px-2 py-0.5 rounded bg-gray-200 text-gray-800 text-[10px]">
                          {app}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {specKeys.map((key) => (
                <tr key={key}>
                  <td className="p-4 font-semibold text-gray-900">{key}</td>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="p-4 text-gray-600">
                      {p.specs[key] || "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-20 px-4 border border-dashed border-gray-300 rounded-2xl space-y-4">
          <p className="text-base font-bold text-gray-700">No products selected for comparison</p>
          <p className="text-xs text-gray-500">
            Go to the product catalogue and click the compare icon on up to 4 items.
          </p>
          <Link
            href="/products"
            className="inline-block px-5 py-2.5 rounded bg-[#532C8C] text-white font-bold text-xs uppercase"
          >
            Browse Products
          </Link>
        </div>
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <div className="min-h-screen flex flex-col bg-tcg-dotted text-[#0D0E14]">
      <TopContactBar />
      <Header />
      <Suspense fallback={<div className="p-12 text-center text-xs">Loading comparison...</div>}>
        <CompareContent />
      </Suspense>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
