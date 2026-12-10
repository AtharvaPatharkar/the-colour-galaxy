"use client";

import React, { useRef, useState, useEffect } from "react";

interface InteractiveTiltCardProps {
  children: React.ReactNode;
  delayIndex?: number;
  className?: string;
}

export function InteractiveTiltCard({
  children,
  delayIndex = 0,
  className = "",
}: InteractiveTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle 3D tilt angles
    const rotX = ((y - centerY) / centerY) * -9;
    const rotY = ((x - centerX) / centerX) * 9;

    setRotation({ x: rotX, y: rotY });
    setSpotlight({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
    setSpotlight((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
      }}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      } ${className}`}
    >
      <div
        style={{
          transform: `rotateX(${rotation.x.toFixed(2)}deg) rotateY(${rotation.y.toFixed(2)}deg) translateZ(0px)`,
          transition: "transform 0.15s ease-out, box-shadow 0.25s ease-out, border-color 0.25s ease-out",
        }}
        className="relative h-full rounded-2xl bg-white border border-[#E6E4DF] hover:border-[#F36F21]/50 shadow-[0_4px_20px_-10px_rgba(13,14,20,0.08)] hover:shadow-[0_24px_45px_-18px_rgba(13,14,20,0.16)] p-7 flex flex-col justify-between overflow-hidden group"
      >
        {/* Dynamic Interactive Spotlight Glow Follower */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.opacity,
            background: `radial-gradient(circle 190px at ${spotlight.x}% ${spotlight.y}%, rgba(243, 111, 33, 0.15), transparent 70%)`,
          }}
        />

        {/* Top Floating Glow Pill */}
        <div className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full bg-gradient-to-r from-[#532C8C] via-[#F36F21] to-[#0077C0] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Card Content with 3D Pop on hover */}
        <div className="relative z-10 flex flex-col h-full justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}
