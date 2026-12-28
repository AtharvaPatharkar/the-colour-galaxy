"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface BrandSplashIntroProps {
  name: string;
  logo: string;
}

export function BrandSplashIntro({ name, logo }: BrandSplashIntroProps) {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 850);
    return () => clearTimeout(timer);
  }, [name]);

  if (!showSplash) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050B14] animate-brand-splash pointer-events-none">
      <div className="flex flex-col items-center justify-center text-center px-6 animate-brand-logo-pop">
        <div className="w-56 h-36 sm:w-72 sm:h-44 relative flex items-center justify-center bg-white rounded-3xl p-6 shadow-2xl mb-6">
          <Image
            src={logo}
            alt={`${name} Logo`}
            width={260}
            height={120}
            unoptimized
            className="object-contain max-h-28 sm:max-h-32 w-auto"
            priority
          />
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          {name}
        </h1>
      </div>
    </div>
  );
}
