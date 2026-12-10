"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Iridescence from "@/components/reactbits/Iridescence";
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
    <section className="relative bg-[#FAF9F7] text-[#0D0E14] overflow-hidden py-12 sm:py-16 lg:py-20 border-b border-[#E6E4DF]">
      {/* React Bits Iridescence Pearlescent Background */}
      <div className="absolute inset-0 z-0 opacity-55">
        <Iridescence
          color={[0.95, 0.91, 0.99]}
          mouseReact
          clickSwirl
          amplitude={0.1}
          speed={0.55}
          saturation={0.72}
          brightness={1.06}
          sheen={0.45}
        />
      </div>

      {/* Subtle Dotted Overlay & Soft Alabaster Mist */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(83, 44, 140, 0.12) 1px, transparent 1px), radial-gradient(circle at 20% 50%, rgba(250,249,247,0.82) 0%, rgba(250,249,247,0.28) 55%, transparent 85%)",
          backgroundSize: "22px 22px, 100% 100%",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-mono text-[#525563] mb-4"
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

        <div className="max-w-3xl space-y-4">
          <span className="font-mono text-[11px] font-bold text-[#532C8C] tracking-[0.18em] uppercase inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#F36F21]" />
            {eyebrow}
          </span>

          <div className="space-y-0.5">
            <BlurText
              text={title}
              delay={60}
              animateBy="words"
              direction="bottom"
              effect="blur"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.025em] leading-[1.08] text-[#0D0E14]"
            />
            {highlight && (
              <BlurText
                text={highlight}
                delay={80}
                animateBy="words"
                direction="bottom"
                effect="zoom"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.025em] leading-[1.08] text-[#F36F21]"
              />
            )}
          </div>

          {description && (
            <p className="text-sm sm:text-base text-[#525563] max-w-2xl leading-relaxed font-medium">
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
