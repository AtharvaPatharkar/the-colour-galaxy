"use client";

import React, { useRef, useState } from "react";

interface AtelierTiltCardProps {
  children: React.ReactNode;
  accent?: "violet" | "orange" | "blue" | "crimson";
  className?: string;
}

const ACCENT_MAP = {
  violet: {
    spotlight: "rgba(83, 44, 140, 0.14)",
    border: "hover:border-[#532C8C]/40",
    bar: "from-[#532C8C] via-[#7846C4] to-[#532C8C]",
  },
  orange: {
    spotlight: "rgba(243, 111, 33, 0.15)",
    border: "hover:border-[#F36F21]/45",
    bar: "from-[#F36F21] via-[#F7941D] to-[#F36F21]",
  },
  blue: {
    spotlight: "rgba(0, 119, 192, 0.14)",
    border: "hover:border-[#0077C0]/45",
    bar: "from-[#0077C0] via-[#1FA2E0] to-[#0077C0]",
  },
  crimson: {
    spotlight: "rgba(225, 37, 27, 0.13)",
    border: "hover:border-[#E1251B]/40",
    bar: "from-[#E1251B] via-[#F36F21] to-[#E1251B]",
  },
};

export function AtelierTiltCard({
  children,
  accent = "orange",
  className = "",
}: AtelierTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });
  const palette = ACCENT_MAP[accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (py - 0.5) * -10,
      y: (px - 0.5) * 10,
    });
    setSpot({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setSpot((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1100px" }}
      className={`h-full ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(2)}deg)`,
          transition:
            "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease",
        }}
        className={`relative h-full rounded-2xl bg-white border border-[#E6E4DF] ${palette.border} shadow-[0_4px_20px_-10px_rgba(13,14,20,0.08)] hover:shadow-[0_24px_45px_-18px_rgba(13,14,20,0.16)] p-7 flex flex-col justify-between overflow-hidden group`}
      >
        {/* Top Accent Rule */}
        <div
          className={`absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r ${palette.bar} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />

        {/* Cursor Spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.opacity,
            background: `radial-gradient(circle 220px at ${spot.x}% ${spot.y}%, ${palette.spotlight}, transparent 70%)`,
          }}
        />

        <div className="relative z-10 flex flex-col h-full justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}
