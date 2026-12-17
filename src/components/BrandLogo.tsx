import React from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center rounded-xl bg-white/95 px-2.5 py-1 shadow-sm ring-1 ring-white/20 shrink-0 ${className}`}
    >
      <img
        src="/resimler/nev-dijital-logo-v2.png"
        alt="NEV Dijital — Dijital Dönüşüm ve Yazılım Çözümleri"
        width={160}
        height={62}
        className="h-9 sm:h-10 w-auto object-contain"
      />
    </span>
  );
}
