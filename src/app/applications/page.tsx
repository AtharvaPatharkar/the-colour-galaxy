"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Layers, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight, 
  Wrench, 
  Palette, 
  Sparkles,
  Beaker,
  Clock,
  Gauge,
  Info,
  Car
} from "lucide-react";
import { RotaryBufferIcon } from "@/components/shared/BrandLogo";
import { TopContactBar } from "@/components/layout/TopContactBar";
import { Header } from "@/components/layout/Header";
import { SubpageHero } from "@/components/shared/SubpageHero";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/shared/FloatingWhatsApp";
import { StageProcessCard } from "@/components/applications/StageProcessCard";

export default function ApplicationsPage() {
  const [activeTab, setActiveTab] = useState<"all" | "prep" | "coating" | "finishing">("all");

  const applicationStages = [
    {
      stage: "Step 01",
      category: "prep",
      phaseName: "Substrate Prep",
      title: "Surface Preparation & Degreasing",
      icon: Wrench,
      accent: "from-blue-600/10 to-sky-500/10",
      description: "Thorough chemical and mechanical decontamination of bare metal, OEM e-coats, and plastic bumpers prior to repair.",
      recommendedProducts: ["Solvent Degreasers", "Anti-Static Tack Cloths", "Pre-Cleaners"],
      cureTime: "5 - 10 Mins Flash",
      techRatio: "Direct Wipe / Dry",
      guidelines: "Ensure the substrate is completely dry before mechanical sanding to prevent solvent entrapment.",
      targetHref: "/products?category=Abrasives+%26+Sanding"
    },
    {
      stage: "Step 02",
      category: "prep",
      phaseName: "Body Repair",
      title: "Dent Leveling & Body Filling",
      icon: Layers,
      accent: "from-sky-500/10 to-blue-600/10",
      description: "Precision collision leveling using lightweight polyester body fillers and ultra-fine spot putty glazing.",
      recommendedProducts: ["Lightweight Body Fillers", "Glazing Putties", "Plastic Spreaders"],
      cureTime: "15 - 20 Mins Cure",
      techRatio: "100:2 Paste Hardener",
      guidelines: "Feather-edge into sound surrounding paint using P80â€“P120 abrasives for undetectable transitions.",
      targetHref: "/products?category=Automotive+Refinish"
    },
    {
      stage: "Step 03",
      category: "prep",
      phaseName: "Primer Build",
      title: "Primer Surfacing & Sanding",
      icon: ShieldCheck,
      accent: "from-blue-600/10 to-cyan-500/10",
      description: "High-build 2K acrylic primer surfacer application to seal repair boundaries and create a flat foundation.",
      recommendedProducts: ["2K High-Build Surfacers", "Norton P320-P500 Discs", "Guide Coats"],
      cureTime: "3 - 4 Hrs Air Dry",
      techRatio: "4:1 / 2:1 HS Mixing",
      guidelines: "Always use dry black guide coat powder when block sanding to guarantee a razor-flat profile.",
      targetHref: "/products?category=Automotive+Refinish"
    },
    {
      stage: "Step 04",
      category: "coating",
      phaseName: "Colour Layer",
      title: "Basecoat Application & Shade Matching",
      icon: Palette,
      accent: "from-cyan-500/10 to-blue-600/10",
      description: "Precision computerized shade delivery for OEM solid, metallic, and tri-coat pearl paint formulations.",
      recommendedProducts: ["Computerized Basecoats", "Pearl Tints", "Viscosity Cups"],
      cureTime: "10 - 15 Mins Flash",
      techRatio: "100:50 - 100:70 Thinned",
      guidelines: "Allow uniform matt flash-off between coats before applying clearcoat to avoid solvent pop.",
      targetHref: "/colour-matching-solutions"
    },
    {
      stage: "Step 05",
      category: "coating",
      phaseName: "Clear Gloss",
      title: "Clearcoat Gloss Protection",
      icon: RotaryBufferIcon,
      accent: "from-blue-600/10 to-sky-500/10",
      description: "Two-component polyurethane high-solid clearcoats delivering deep optical reflection and UV shielding.",
      recommendedProducts: ["2K HS Clearcoats", "Isocyanate Hardeners", "Reactive Thinners"],
      cureTime: "8 - 12 Hrs Handling",
      techRatio: "2:1 HS + 5-10% Thinner",
      guidelines: "Maintain correct spray gun distance and 2 bar pressure for glass-smooth leveling without sags.",
      targetHref: "/products?category=Automotive+Paints"
    },
    {
      stage: "Step 06",
      category: "finishing",
      phaseName: "Showcar Finish",
      title: "Compounding, Polishing & Detailing",
      icon: CheckCircle2,
      accent: "from-sky-500/10 to-blue-600/10",
      description: "Eliminating micro nibs, orange peel, and P1500â€“P3000 sanding marks to achieve showroom mirror gloss.",
      recommendedProducts: ["3M Fast Cut Compounds", "Waffle Foam Pads", "Ultra-Fine Glazes"],
      cureTime: "Immediate Gloss",
      techRatio: "Multi-Stage Polish",
      guidelines: "Maintain controlled machine speed to prevent edge overheating and buff with clean microfibre towels.",
      targetHref: "/polishing-finishing"
    }
  ];

  const filteredStages = activeTab === "all" 
    ? applicationStages 
    : applicationStages.filter(s => s.category === activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-[#0D0E14]">
      <TopContactBar />
      <Header />

      {/* Hero Banner with Consistent Fluid Swirl Texture and Kinetic Animations */}
      <SubpageHero
        eyebrow="Sequential Bodyshop Refinishing Workflow"
        title="Automotive Refinish"
        highlight="Process & Applications"
        description="Every professional paint job demands disciplined technical execution. Follow our 6-step refinish matrix from initial substrate cleaning to computerized shade formulation and high-gloss ceramic compounding."
        breadcrumb={[{"label":"Applications"}]}
      />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 w-full space-y-12">
        {/* Filter Tabs */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold text-[#532C8C] tracking-widest uppercase block">Refinish Protocol</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F36F21] tracking-tight">
              Sequential Process Stages
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 text-xs font-bold">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-[#F36F21] text-white shadow-md"
                  : "text-slate-600 hover:text-black"
              }`}
            >
              All 6 Stages
            </button>
            <button
              onClick={() => setActiveTab("prep")}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "prep"
                  ? "bg-[#F36F21] text-white shadow-md"
                  : "text-slate-600 hover:text-black"
              }`}
            >
              1. Prep &amp; Filler
            </button>
            <button
              onClick={() => setActiveTab("coating")}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "coating"
                  ? "bg-[#F36F21] text-white shadow-md"
                  : "text-slate-600 hover:text-black"
              }`}
            >
              2. Base &amp; Clear
            </button>
            <button
              onClick={() => setActiveTab("finishing")}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "finishing"
                  ? "bg-[#F36F21] text-white shadow-md"
                  : "text-slate-600 hover:text-black"
              }`}
            >
              3. Polishing
            </button>
          </div>
        </div>

        {/* 3D Kinetic Tilt Cards Grid with Working Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStages.map((stage, idx) => (
            <div id={`step-${idx + 1}`} key={idx} className="scroll-mt-28">
              <StageProcessCard stage={stage} index={idx} />
            </div>
          ))}
        </div>

        {/* Technical Support Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#F36F21] text-white flex flex-col lg:flex-row justify-between items-center gap-8 border-l-4 border-[#532C8C] shadow-2xl relative overflow-hidden">
          <div className="space-y-2 text-center lg:text-left relative z-10">
            <span className="text-xs font-mono font-bold text-[#532C8C] uppercase tracking-widest">
              Pimpri-Chinchwad Technical Desk
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Need Exact Hardener Mixing Ratios or Spray Gun Nozzle Guidance?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-light">
              Our lab specialists calibrate viscosity, flash times, and booth curing parameters for bodyshops across Pune. Call our technical desk or submit your paint specifications.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 relative z-10 w-full sm:w-auto">
            <Link
              href="/colour-matching-solutions"
              className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider text-center transition"
            >
              Shade Matching Lab
            </Link>
            <Link
              href="/request-a-quote"
              className="px-6 py-3.5 rounded-xl bg-[#532C8C] hover:bg-[#F36F21] text-white font-extrabold text-xs uppercase tracking-wider text-center transition-all shadow-lg active:scale-95"
            >
              Order Bodyshop Supplies
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
