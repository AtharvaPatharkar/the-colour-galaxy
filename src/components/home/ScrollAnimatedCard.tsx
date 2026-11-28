"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollAnimatedCardProps {
  children: React.ReactNode;
  direction: "left-to-right" | "right-to-left";
  className?: string;
}

export function ScrollAnimatedCard({
  children,
  direction,
  className = "",
}: ScrollAnimatedCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [offsetRatio, setOffsetRatio] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // IntersectionObserver to activate animation only when nearing viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    observer.observe(el);

    // Continuous scroll tracking for smooth left/right shifting
    const handleScroll = () => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight || 800;

      // Calculate progress of element through viewport: 0 when entering bottom, 1 when at top
      const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      // Normalize around center (-0.5 to 0.5)
      setOffsetRatio(clamped - 0.5);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Left to right: starts shifted left (-), moves right (+)
  // Right to left: starts shifted right (+), moves left (-)
  const multiplier = direction === "left-to-right" ? 60 : -60;
  const translateX = offsetRatio * multiplier;

  return (
    <div
      ref={containerRef}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible ? "opacity-100" : "opacity-0"
      } ${className}`}
      style={{
        transform: isVisible
          ? `translate3d(${translateX.toFixed(1)}px, 0, 0)`
          : direction === "left-to-right"
          ? "translate3d(-40px, 0, 0)"
          : "translate3d(40px, 0, 0)",
      }}
    >
      {children}
    </div>
  );
}
