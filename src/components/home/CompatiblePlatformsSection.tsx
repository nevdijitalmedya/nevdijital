import React from "react";

const PLATFORMS = [
  "Trendyol",
  "Hepsiburada",
  "Amazon",
  "ÇiçekSepeti",
  "Logo / Mikro / ERP",
  "E-Fatura & Kargo",
  "WhatsApp & Sosyal Kanallar",
];

export function CompatiblePlatformsSection() {
  return (
    <section
      aria-label="Uyumlu platformlar ve sistemler"
      className="border-b border-white/10 bg-[#1B2028] py-5"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <p className="shrink-0 text-xs font-bold tracking-wide text-[#94A3B8] uppercase sm:text-[13px]">
          Mevcut Altyapınız ve Satış Kanallarınızla Tam Uyumlu
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {PLATFORMS.map((platform) => (
            <span
              key={platform}
              className="whitespace-nowrap rounded-lg border border-white/10 bg-[#222832] px-3 py-1.5 text-xs font-semibold text-[#E2E8F0]"
            >
              {platform}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
