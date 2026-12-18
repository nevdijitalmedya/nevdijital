"use client";

import React from "react";
import { BrandImage } from "@/components/BrandImage";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  if (variant === "dark") {
    return (
      <span
        className={`inline-flex shrink-0 items-center rounded-xl bg-white px-3 py-1.5 shadow-sm ring-1 ring-white/15 ${className}`}
      >
        <BrandImage
          src="/brand/nev-logo-light.png"
          fallbackSrc="/brand/nev-logo.png"
          alt="NEV Dijital — Dijital Dönüşüm ve Yazılım Çözümleri"
          width={140}
          height={36}
          className="h-7 w-auto object-contain sm:h-8"
          fallbackNode={
            <span className="font-display text-sm font-extrabold tracking-[0.06em] text-[#0F172A]">
              NEV DİJİTAL
            </span>
          }
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex shrink-0 items-center ${className}`}>
      <BrandImage
        src="/brand/nev-logo.png"
        alt="NEV Dijital — Dijital Dönüşüm ve Yazılım Çözümleri"
        width={150}
        height={40}
        className="h-8 w-auto object-contain sm:h-9"
        fallbackNode={
          <span className="font-display text-base font-extrabold tracking-[0.06em] text-[#0F172A]">
            NEV <span className="font-semibold text-[#475569]">DİJİTAL</span>
          </span>
        }
      />
    </span>
  );
}
