"use client";

import Link from "next/link";
import { X, ArrowRight, Layers } from "lucide-react";
import { ProductItem } from "@/data/catalogue";

interface ComparisonTrayProps {
  items: ProductItem[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function ComparisonTray({ items, onRemove, onClear }: ComparisonTrayProps) {
  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#111111] text-white border-t-2 border-[#17479E] shadow-2xl p-4 animate-in slide-in-from-bottom duration-300">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Count & Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-[#17479E] text-white font-bold flex items-center justify-center">
            {items.length}
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#17479E]" />
              Product Comparison Tray
            </h4>
            <p className="text-xs text-gray-400">Compare up to 4 products side-by-side</p>
          </div>
        </div>

        {/* Selected Products Thumbnails */}
        <div className="flex flex-wrap items-center gap-2">
          {items.map((prod) => (
            <div
              key={prod.id}
              className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#222222] border border-[#333333] text-xs text-gray-200"
            >
              <span className="font-semibold text-[#17479E]">{prod.brand}:</span>
              <span className="max-w-[120px] truncate">{prod.name}</span>
              <button
                onClick={() => onRemove(prod.id)}
                className="text-gray-400 hover:text-white transition ml-1"
                aria-label={`Remove ${prod.name}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onClear}
            className="text-xs text-gray-400 hover:text-white underline transition"
          >
            Clear All
          </button>
          <Link
            href={`/products/compare?ids=${items.map((i) => i.id).join(",")}`}
            className="px-5 py-2.5 rounded bg-[#17479E] hover:bg-[#01326F] text-white font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-1.5"
          >
            Compare Now <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
