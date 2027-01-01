import React from "react";

const PLATFORMS = [
  "Meta & Google Ads",
  "TikTok & LinkedIn",
  "Trendyol",
  "Hepsiburada",
  "Amazon",
  "Logo / Mikro / ERP",
  "E-Fatura & Kargo",
  "TÜİK & ETBİS Veri Altyapısı",
];

export function CompatiblePlatformsSection() {
  return (
    <section
      aria-label="Uyumlu platformlar ve sistemler"
      className="border-y border-slate-200 bg-[#F4F6F9] py-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <p className="shrink-0 text-xs font-semibold text-[#475569] sm:text-sm">
          Mevcut reklam kanallarınız, pazaryerleriniz ve iç altyapınızla tam uyumlu:
        </p>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#161D27] sm:text-sm">
          {PLATFORMS.map((platform, idx) => (
            <React.Fragment key={platform}>
              <span className="whitespace-nowrap">{platform}</span>
              {idx < PLATFORMS.length - 1 && (
                <span aria-hidden="true" className="text-slate-400">
                  ·
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
