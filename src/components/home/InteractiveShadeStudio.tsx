"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface ShadePreset {
  id: string;
  code: string;
  name: string;
  finish: string;
  system: string;
  ratio: string;
  dft: string;
  primary: string;
  secondary: string;
  highlight: string;
}

const SHADE_PRESETS: ShadePreset[] = [
  {
    id: "violet",
    code: "TCG-532V",
    name: "Galaxy Violet Metallic",
    finish: "2K Basecoat + HS Clear",
    system: "Automotive Refinish",
    ratio: "2:1 + 10% Thinner",
    dft: "55–65 µm",
    primary: "#532C8C",
    secondary: "#241142",
    highlight: "#A57CE8",
  },
  {
    id: "orange",
    code: "TCG-F36T",
    name: "Solar Tangerine Pearl",
    finish: "Tri-Coat Pearl Gloss",
    system: "OEM Custom Match",
    ratio: "1:1 Base / 2:1 Clear",
    dft: "60–75 µm",
    primary: "#F36F21",
    secondary: "#8C2D0B",
    highlight: "#FFC266",
  },
  {
    id: "blue",
    code: "TCG-007C",
    name: "Cerulean Wave Gloss",
    finish: "2K Polyurethane Topcoat",
    system: "Fleet & Industrial",
    ratio: "4:1 Polyamide Cure",
    dft: "70–90 µm",
    primary: "#0077C0",
    secondary: "#042E52",
    highlight: "#63C9FF",
  },
  {
    id: "crimson",
    code: "TCG-E12R",
    name: "Crimson Rally Solid",
    finish: "Ultra-High Gloss 2K",
    system: "Performance Bodyshop",
    ratio: "2:1 Direct Gloss",
    dft: "50–60 µm",
    primary: "#E1251B",
    secondary: "#5C0906",
    highlight: "#FF857D",
  },
];

export function InteractiveShadeStudio() {
  const [active, setActive] = useState<ShadePreset>(SHADE_PRESETS[1]);

  return (
    <div className="rounded-3xl bg-[#0D0E14] text-white border border-white/10 overflow-hidden shadow-[0_30px_80px_-20px_rgba(13,14,20,0.45)]">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Liquid Pigment Orb Stage */}
        <div className="lg:col-span-5 relative p-8 sm:p-10 flex flex-col justify-between min-h-[320px] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
          {/* Dynamic ambient glow matching selected shade */}
          <div
            className="absolute inset-0 transition-all duration-700 opacity-35"
            style={{
              background: `radial-gradient(circle at 50% 45%, ${active.primary}, transparent 70%)`,
            }}
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/60">
              Spectro Lab · Live Preview
            </span>
            <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-white/90">
              {active.code}
            </span>
          </div>

          {/* Metallic Paint Sphere */}
          <div className="relative z-10 my-8 flex items-center justify-center">
            <div
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-full transition-all duration-700 shadow-2xl relative"
              style={{
                background: `radial-gradient(circle at 32% 28%, ${active.highlight} 0%, ${active.primary} 42%, ${active.secondary} 100%)`,
                boxShadow: `0 25px 60px -12px ${active.primary}80, inset 0 -14px 28px rgba(0,0,0,0.45)`,
              }}
            >
              {/* Specular Clearcoat Highlight */}
              <div className="absolute top-5 left-8 w-14 h-8 rounded-full bg-white/35 blur-[2px] -rotate-25" />
              <div className="absolute bottom-5 right-7 w-8 h-8 rounded-full bg-white/15 blur-[4px]" />
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-white/70 font-mono">
            <span>{active.finish}</span>
            <span>ΔE &lt; 0.35 Match</span>
          </div>
        </div>

        {/* Right: Shade Selector & Technical Readout */}
        <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F7941D]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Computerized Colour Matching</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight text-white">
              {active.name}
            </h3>
            <p className="text-sm text-white/65 max-w-xl leading-relaxed">
              Every shade is formulated using digital spectrophotometer scanning and precision tinting banks — ensuring zero-variance panel blending for bodyshops and OEM fleets.
            </p>
          </div>

          {/* Swatch Picker */}
          <div className="space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-white/45 block">
              Select Signature Formulation
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {SHADE_PRESETS.map((shade) => {
                const isSelected = shade.id === active.id;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    onClick={() => setActive(shade)}
                    className={`group text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "bg-white/12 border-white/40 shadow-lg -translate-y-0.5"
                        : "bg-white/[0.03] border-white/10 hover:bg-white/[0.07] hover:border-white/25"
                    }`}
                  >
                    <div
                      className="w-full h-7 rounded-lg mb-2.5 shadow-inner"
                      style={{
                        background: `linear-gradient(135deg, ${shade.highlight}, ${shade.primary}, ${shade.secondary})`,
                      }}
                    />
                    <div className="font-mono text-[10px] text-white/50">{shade.code}</div>
                    <div className="text-xs font-semibold text-white truncate mt-0.5">
                      {shade.name.split(" ")[0]} {shade.name.split(" ")[1]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Technical Spec Strip + CTA */}
          <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="grid grid-cols-3 gap-5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/45 block">
                  System
                </span>
                <span className="text-xs font-semibold text-white mt-0.5 block">
                  {active.system}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/45 block">
                  Mix Ratio
                </span>
                <span className="text-xs font-mono font-semibold text-[#F7941D] mt-0.5 block">
                  {active.ratio}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/45 block">
                  Target DFT
                </span>
                <span className="text-xs font-mono font-semibold text-[#1FA2E0] mt-0.5 block">
                  {active.dft}
                </span>
              </div>
            </div>

            <Link
              href="/colour-matching-solutions"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#0D0E14] hover:bg-[#F36F21] hover:text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shrink-0"
            >
              <span>Book Shade Match</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
