"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import DotGrid from "@/components/reactbits/DotGrid";
import BlurText from "@/components/reactbits/BlurText";

export interface SubpageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: { label: string; href?: string }[];
  children?: React.ReactNode;
}

export function SubpageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumb,
  children,
}: SubpageHeroProps) {
  return (
    <section className="relative bg-[#FAF9F7] text-[#0D0E14] overflow-hidden py-8 sm:py-10 lg:py-12 border-b border-[#E6E4DF]">
      {/* React Bits DotGrid Background — Interactive & Edge-to-Edge */}
      <div className="absolute inset-0 z-0">
        <DotGrid
          dotSize={5}
          gap={22}
          baseColor="#D6D2C9"
          activeColor="#F36F21"
          proximity={140}
          shockRadius={220}
          shockStrength={4}
          resistance={750}
          returnDuration={1.4}
        />
      </div>

      {/* Soft Alabaster Center Halo for Crisp Text Visibility */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 75% at 50% 50%, rgba(250,249,247,0.88) 0%, rgba(250,249,247,0.45) 60%, transparent 100%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-1.5 text-xs font-mono text-[#525563] mb-3"
          >
            <Link href="/" className="hover:text-[#F36F21] transition-colors">
              Home
            </Link>
            {breadcrumb.map((item, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3.5 h-3.5 text-[#525563]/50" />
                {item.href ? (
                  <Link href={item.href} className="hover:text-[#F36F21] transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#0D0E14] font-semibold">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className="max-w-4xl mx-auto space-y-3 flex flex-col items-center">
          <span className="font-mono text-xs font-bold text-[#532C8C] tracking-[0.2em] uppercase inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F36F21]" />
            {eyebrow}
          </span>

          <div className="space-y-0.5 flex flex-col items-center">
            <BlurText
              text={title}
              delay={60}
              animateBy="words"
              direction="bottom"
              effect="blur"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.025em] leading-[1.02] text-[#0D0E14] justify-center text-center"
            />
            {highlight && (
              <BlurText
                text={highlight}
                delay={80}
                animateBy="words"
                direction="bottom"
                effect="zoom"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.025em] leading-[1.02] text-[#F36F21] justify-center text-center"
              />
            )}
          </div>

          {description && (
            <p className="text-sm sm:text-base text-[#272935] max-w-2xl mx-auto leading-snug font-medium">
              {description}
            </p>
          )}

          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>

      {/* Bottom 3px TCG Spectrum Rule */}
      <div className="absolute bottom-0 inset-x-0 h-[3px] tcg-spectrum-bar" />
    </section>
  );
}
