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
      className="border-y border-slate-200 bg-[#F4F6F9] py-7"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-center text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
          UYUMLU KANAL VE ALTYAPILAR
        </p>

        <div className="marquee-mask overflow-hidden">
          <div className="animate-nev-marquee">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center gap-10 pr-10 whitespace-nowrap"
              >
                {PLATFORMS.map((platform) => (
                  <span
                    key={`${dupIdx}-${platform}`}
                    className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#161D27]"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1C8BF2]/70" />
                    <span>{platform}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
