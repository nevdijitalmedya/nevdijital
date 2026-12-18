"use client";

import React from "react";
import { BrandImage } from "@/components/BrandImage";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showSubtitle = true,
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <span
        className={`inline-flex shrink-0 items-center ${
          isDark
            ? "rounded-lg bg-white px-2.5 py-1 shadow-xs"
            : ""
        }`}
      >
        <BrandImage
          src="/brand/nev-logo.png"
          alt="NEV Dijital — Dijital Dönüşüm ve Yazılım Sistemleri"
          width={140}
          height={36}
          className="h-6 w-auto object-contain sm:h-7"
          fallbackNode={
            <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#0F172A]">
              NEV DİJİTAL
            </span>
          }
        />
      </span>
      {showSubtitle && (
        <span
          className={`mt-1 text-[10.5px] font-medium tracking-[0.02em] whitespace-nowrap sm:text-[11px] ${
            isDark ? "text-[#CBD5E1]" : "text-[#334155]"
          }`}
        >
          Dijital Dönüşüm &amp; Yazılım Sistemleri
        </span>
      )}
    </span>
  );
}
