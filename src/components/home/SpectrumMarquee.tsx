"use client";

import React from "react";

const MARQUEE_ITEMS = [
  { text: "3M AUTHORIZED PARTNER", dot: "#E1251B" },
  { text: "NORTON SAINT-GOBAIN ABRASIVES", dot: "#0077C0" },
  { text: "ESDEE 2K AUTOMOTIVE REFINISH", dot: "#F36F21" },
  { text: "GREENOVOC SPECIALTY COATINGS", dot: "#532C8C" },
  { text: "ASIAN PAINTS PPG SYSTEMS", dot: "#F7941D" },
  { text: "SPECTROPHOTOMETER SHADE LAB · PUNE", dot: "#1FA2E0" },
  { text: "PIMPRI-CHINCHWAD SAME-DAY DISPATCH", dot: "#F36F21" },
];

export function SpectrumMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="bg-[#0D0E14] text-white border-y border-white/10 py-3.5 overflow-hidden select-none">
      <div className="animate-tcg-marquee flex items-center gap-10">
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-10 shrink-0">
            <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.18em] text-white/80 whitespace-nowrap">
              {item.text}
            </span>
            <span
              className="w-2 h-2 rotate-45 inline-block shrink-0"
              style={{ backgroundColor: item.dot }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
