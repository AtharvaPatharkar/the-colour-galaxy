"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Gauge, Info, Sparkles } from "lucide-react";

interface StageProcessCardProps {
  stage: {
    stage: string;
    phaseName: string;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    recommendedProducts: string[];
    cureTime: string;
    techRatio: string;
    guidelines: string;
    targetHref: string;
  };
  index: number;
}

export function StageProcessCard({ stage, index }: StageProcessCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [transformStyle, setTransformStyle] = useState("");
  const Icon = stage.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePos({ x, y });

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -12;
    const rotY = ((x - centerX) / centerX) * 12;

    setTransformStyle(
      `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`
    );
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransformStyle("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return (
    <Link href={stage.targetHref} className="block group h-full select-none">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: transformStyle,
          transition: isHovered
            ? "transform 0.1s ease-out"
            : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
          transformStyle: "preserve-3d",
        }}
        className="relative h-full rounded-3xl p-[1.5px] overflow-hidden transition-shadow duration-500 hover:shadow-[0_22px_45px_-12px_rgba(16,185,129,0.28)]"
      >
        {/* Animated Gradient Border Beam */}
        <div
          className="absolute inset-0 transition-opacity duration-500 rounded-3xl"
          style={{
            background: isHovered
              ? `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.9), rgba(52, 211, 153, 0.4), transparent 70%)`
              : "linear-gradient(135deg, rgba(226, 232, 240, 0.9) 0%, rgba(203, 213, 225, 0.4) 100%)",
          }}
        />

        {/* Inner Card Container */}
        <div className="relative h-full w-full rounded-[23px] bg-white p-7 sm:p-8 flex flex-col justify-between overflow-hidden shadow-sm">
          {/* Subtle Dynamic Ambient Spotlight on Body */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: isHovered ? 1 : 0,
              background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.08), transparent 80%)`,
            }}
          />

          {/* Watermark Stage Number Background */}
          <span className="absolute -right-3 -top-3 text-7xl font-black text-slate-100 select-none pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:text-emerald-50 font-mono">
            0{index + 1}
          </span>

          {/* Top Section */}
          <div className="relative z-10 space-y-5">
            {/* Stage Pill + Icon */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#0F172A] text-white text-[11px] font-mono font-bold tracking-wider uppercase shadow-sm">
                  {stage.stage}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold tracking-wide">
                  {stage.phaseName}
                </span>
              </div>

              {/* Glowing Icon Container */}
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-[#10B981] flex items-center justify-center shadow-md transition-all duration-300 group-hover:from-[#10B981] group-hover:to-teal-500 group-hover:text-black group-hover:scale-110 group-hover:rotate-6">
                <Icon className="w-5 h-5 transition-transform" />
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <h3 className="text-xl font-extrabold text-[#0F172A] tracking-tight group-hover:text-[#059669] transition-colors duration-200">
                {stage.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal mt-2">
                {stage.description}
              </p>
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 transition-colors group-hover:border-emerald-200/80 group-hover:bg-emerald-50/30">
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-500 uppercase">
                  <Clock className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Dry Interval</span>
                </div>
                <span className="text-xs font-bold text-slate-900 block mt-1 truncate">
                  {stage.cureTime}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 transition-colors group-hover:border-emerald-200/80 group-hover:bg-emerald-50/30">
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-500 uppercase">
                  <Gauge className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Mixing Ratio</span>
                </div>
                <span className="text-xs font-bold text-slate-900 block mt-1 truncate">
                  {stage.techRatio}
                </span>
              </div>
            </div>

            {/* Consumable Pills */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">
                Recommended Materials:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {stage.recommendedProducts.map((p, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-[11px] font-medium text-slate-700 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-800"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Technician Lab Note */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 text-[11px] text-slate-800 leading-relaxed flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold text-emerald-950">Bodyshop Guideline: </strong>
                {stage.guidelines}
              </div>
            </div>
          </div>

          {/* Interactive Bottom Button Bar */}
          <div className="relative z-10 mt-7 pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 group-hover:text-[#059669] transition-colors flex items-center gap-1.5">
              <span>View Materials &amp; Spec Sheet</span>
            </span>

            <div className="w-9 h-9 rounded-full bg-slate-100 group-hover:bg-[#10B981] text-slate-800 group-hover:text-black flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-md group-hover:shadow-emerald-500/30">
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
