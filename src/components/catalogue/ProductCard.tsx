"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Scale, Check } from "lucide-react";
import { ProductItem } from "@/data/catalogue";

interface ProductCardProps {
  product: ProductItem;
  isCompared?: boolean;
  onToggleCompare?: (product: ProductItem) => void;
  priority?: boolean;
}

const BRAND_COLORS: Record<string, string> = {
  Norton: "#17428C",
  "3M": "#FF0000",
  "Esdee Paints": "#E11D48",
  Greenovoc: "#10B981",
  "PPG Asian Paints": "#0072CE",
  "Asian Paints PPG": "#E1251B",
  Sigma: "#0B3B6E",
};

export function ProductCard({ product, isCompared, onToggleCompare, priority = false }: ProductCardProps) {
  const brandColor = BRAND_COLORS[product.brand] || "#17479E";
  return (
    <div className="group h-full rounded-none bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out flex flex-col justify-between overflow-hidden relative">
      {/* Subtle Brand Identification Top Bar */}
      <div className="h-1 w-full" style={{ backgroundColor: brandColor }} />

      {/* Visual Product Box */}
      <div
        className="relative p-6 flex items-center justify-center min-h-[220px] overflow-hidden"
        style={{
          background: `radial-gradient(circle at 50% 55%, ${brandColor}14 0%, #F8FAFC 75%)`,
        }}
      >
        {/* Brand Tag */}
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-white text-[11px] font-bold tracking-wider uppercase z-10 shadow-sm"
          style={{ backgroundColor: brandColor }}
        >
          {product.brand}
        </span>

        {/* Category Pill */}
        <span className="absolute top-3 right-3 text-[11px] text-gray-500 font-medium z-10 bg-white/80 backdrop-blur-sm px-2.5 py-0.5 rounded-full">
          {product.category}
        </span>

        {/* Real Product Image with Hover Zoom & Floating Effect */}
        <div className="w-full h-40 relative flex items-center justify-center p-2">
          <Image
            src={product.image}
            alt={product.name}
            width={240}
            height={160}
            unoptimized
            sizes="240px"
            priority={priority}
            loading={priority ? undefined : "lazy"}
            decoding="async"
            style={{ width: "auto", height: "auto" }}
            className="object-contain max-h-36 max-w-full drop-shadow-sm group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-300 ease-out"
          />
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-1.5">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: brandColor }}
            />
            <span
              className="text-[10px] font-bold uppercase tracking-wider"
              style={{ color: brandColor }}
            >
              {product.brand} · {product.category}
            </span>
          </div>
          <h3 className="text-base font-bold text-[#111111] group-hover:underline transition-colors line-clamp-2">
            <Link href={`/products/${product.slug}`}>
              {product.name}
            </Link>
          </h3>
          <p className="text-xs text-[#555555] mt-2 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Quick Specs highlights */}
          <div className="mt-3 pt-3 border-t border-[#F0F0F0] space-y-1">
            {Object.entries(product.specs).slice(0, 2).map(([key, val]) => (
              <div key={key} className="flex justify-between text-[11px] text-gray-600">
                <span className="font-semibold text-gray-700">{key}:</span>
                <span className="truncate max-w-[140px] text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Controls & STRICT NO PUBLIC PRICE Rule */}
        <div className="pt-4 mt-4 border-t border-[#F0F0F0] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Link
              href={`/request-a-quote?product=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(product.brand)}`}
              className="flex-1 py-2 px-3 rounded text-white font-bold text-xs tracking-wider uppercase text-center transition shadow-sm hover:opacity-90"
              style={{ backgroundColor: brandColor }}
            >
              Get Best Price
            </Link>

            {onToggleCompare && (
              <button
                onClick={() => onToggleCompare(product)}
                className={`p-2 rounded border transition flex items-center justify-center text-xs ${
                  isCompared
                    ? "bg-[#111111] border-[#111111] text-[#17479E]"
                    : "border-gray-300 text-gray-600 hover:border-[#111111] hover:text-[#111111]"
                }`}
                title={isCompared ? "Remove from comparison" : "Add to compare"}
              >
                {isCompared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
