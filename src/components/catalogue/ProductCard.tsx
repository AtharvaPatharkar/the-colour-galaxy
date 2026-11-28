"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Scale, Check } from "lucide-react";
import { ProductItem } from "@/data/catalogue";

interface ProductCardProps {
  product: ProductItem;
  isCompared?: boolean;
  onToggleCompare?: (product: ProductItem) => void;
}

export function ProductCard({ product, isCompared, onToggleCompare }: ProductCardProps) {
  return (
    <div className="group rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2 hover:border-emerald-500/40 transition-all duration-350 ease-out flex flex-col justify-between overflow-hidden relative">
      {/* Visual Product Box */}
      <div className="relative p-6 bg-[#F9F9F9] flex items-center justify-center min-h-[220px] overflow-hidden">
        {/* Brand Tag */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0F172A] text-[#10B981] text-[11px] font-bold tracking-wider uppercase z-10 shadow-sm border border-emerald-500/30">
          {product.brand}
        </span>

        {/* Category Pill */}
        <span className="absolute top-3 right-3 text-[11px] text-gray-500 font-medium z-10 bg-white/80 backdrop-blur-sm px-2.5 py-0.5 rounded-full border border-gray-200">
          {product.category}
        </span>

        {/* Real Product Image with Hover Zoom & Floating Effect */}
        <div className="w-full h-40 relative flex items-center justify-center p-2">
          <Image
            src={product.image}
            alt={product.name}
            width={240}
            height={160}
            className="object-contain max-h-36 w-auto drop-shadow-sm group-hover:scale-110 group-hover:-translate-y-1 transition-transform duration-350 ease-out"
          />
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-[#111111] group-hover:text-[#059669] transition-colors line-clamp-2">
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
              href={`/products/${product.slug}?enquiry=true`}
              className="flex-1 py-2 px-3 rounded bg-[#10B981] hover:bg-[#059669] text-black font-bold text-xs tracking-wider uppercase text-center transition shadow-sm"
            >
              Get Best Price
            </Link>

            {onToggleCompare && (
              <button
                onClick={() => onToggleCompare(product)}
                className={`p-2 rounded border transition flex items-center justify-center text-xs ${
                  isCompared
                    ? "bg-[#111111] border-[#111111] text-[#10B981]"
                    : "border-gray-300 text-gray-600 hover:border-[#111111] hover:text-[#111111]"
                }`}
                title={isCompared ? "Remove from comparison" : "Add to compare"}
              >
                {isCompared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              </button>
            )}
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="w-full text-center block text-[11px] text-gray-500 hover:text-black font-medium hover:underline"
          >
            View Technical Specs <ArrowUpRight className="inline w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
