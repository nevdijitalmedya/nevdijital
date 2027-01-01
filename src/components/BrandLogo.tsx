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
  return (
    <span className={`inline-flex flex-col items-start ${className}`}>
      {variant === "dark" ? (
        <span className="inline-flex shrink-0 items-center rounded-lg bg-slate-200/95 px-2.5 py-1 shadow-xs">
          <BrandImage
            src="/brand/nev-logo.png"
            alt="NEV Dijital — Veriye Dayalı Büyüme ve Yazılım Sistemleri"
            width={145}
            height={38}
            className="h-6 w-auto object-contain sm:h-7"
            fallbackNode={
              <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#161D27]">
                NEV DİJİTAL
              </span>
            }
          />
        </span>
      ) : (
        <BrandImage
          src="/brand/nev-logo.png"
          alt="NEV Dijital — Veriye Dayalı Büyüme ve Yazılım Sistemleri"
          width={145}
          height={38}
          className="h-6 w-auto object-contain sm:h-7"
          fallbackNode={
            <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#161D27]">
              NEV DİJİTAL
            </span>
          }
        />
      )}
      {showSubtitle && (
        <span
          className={`mt-0.5 text-[10.5px] font-medium tracking-[0.02em] whitespace-nowrap sm:text-[11px] ${
            variant === "dark" ? "text-[#CBD5E1]" : "text-[#1E2633]"
          }`}
        >
          Veriye Dayalı Büyüme &amp; Yazılım Sistemleri
        </span>
      )}
    </span>
  );
}
