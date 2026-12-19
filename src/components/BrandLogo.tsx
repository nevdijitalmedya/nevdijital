"use client";

import React from "react";
import { BrandImage } from "@/components/BrandImage";

interface BrandLogoProps {
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  showSubtitle = true,
  className = "",
}: BrandLogoProps) {
  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      <span className="inline-flex shrink-0 items-center rounded-lg bg-slate-200/95 px-2.5 py-1 shadow-xs">
        <BrandImage
          src="/brand/nev-logo.png"
          alt="NEV Dijital — Dijital Dönüşüm ve Yazılım Sistemleri"
          width={145}
          height={38}
          className="h-6 w-auto object-contain sm:h-7"
          fallbackNode={
            <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#111827]">
              NEV DİJİTAL
            </span>
          }
        />
      </span>
      {showSubtitle && (
        <span className="mt-1 text-[10.5px] font-medium tracking-[0.02em] whitespace-nowrap text-[#CBD5E1] sm:text-[11px]">
          Dijital Dönüşüm &amp; Yazılım Sistemleri
        </span>
      )}
    </span>
  );
}
