"use client";

import React from "react";
import { BrandImage } from "@/components/BrandImage";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "light",
  showSubtitle = true,
  className = "",
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <span
        className={`inline-flex shrink-0 items-center ${
          isDark ? "rounded-lg bg-[#E6E9EF] px-2.5 py-1" : ""
        }`}
      >
        <BrandImage
          src="/brand/nev-logo.png"
          alt="NEV Dijital — Dijital Dönüşüm ve Yazılım Sistemleri"
          width={145}
          height={38}
          className="h-7 w-auto object-contain sm:h-8"
          fallbackNode={
            <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#181D24]">
              NEV DİJİTAL
            </span>
          }
        />
      </span>
      {showSubtitle && (
        <span
          className={`mt-1 text-[10.5px] font-medium tracking-[0.02em] whitespace-nowrap sm:text-[11px] ${
            isDark ? "text-[#CBD5E1]" : "text-[#1E242B]"
          }`}
        >
          Dijital Dönüşüm &amp; Yazılım Sistemleri
        </span>
      )}
    </span>
  );
}
