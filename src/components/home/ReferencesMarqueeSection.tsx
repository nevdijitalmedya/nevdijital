import React from "react";

const REFERENCE_LOGOS = [
  { file: "agf logo.png", name: "AGF" },
  { file: "aksam_logo.png", name: "Akşam" },
  { file: "belge_anadolu_logo.png", name: "Belge Anadolu" },
  { file: "bimed_logo.png", name: "Bimed" },
  { file: "brn_logo.png", name: "BRN" },
  { file: "CH_logo.png", name: "CH" },
  { file: "delta_logo.png", name: "Delta" },
  { file: "kurgu_logo.png", name: "Kurgu" },
  { file: "metsan_logo.png", name: "Metsan" },
  { file: "narbulut_logo.png", name: "Narbulut" },
  { file: "pagev_logo.png", name: "PAGEV" },
  { file: "tac_logo.png", name: "Taç" },
  { file: "uraw_logo.png", name: "Uraw" },
  { file: "vision_logo.png", name: "Vision" },
];

export function ReferencesMarqueeSection() {
  return (
    <section
      aria-label="Referanslarımız"
      className="border-y border-slate-100 bg-white py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-center text-[11px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
          REFERANSLARIMIZ
        </p>

        <div className="ref-marquee-mask overflow-hidden">
          <div className="nev-ref-marquee-track">
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                className="flex shrink-0 items-center gap-8 pr-8 lg:gap-11 lg:pr-11"
              >
                {REFERENCE_LOGOS.map((logo) => (
                  <div
                    key={`${dupIdx}-${logo.file}`}
                    className="flex shrink-0 items-center justify-center px-2"
                  >
                    <img
                      src={encodeURI(`/images/referance/${logo.file}`)}
                      alt={`${logo.name} logosu`}
                      loading="eager"
                      className="h-12 w-auto max-w-[170px] select-none object-contain opacity-90 mix-blend-multiply transition-opacity duration-200 hover:opacity-100 sm:h-14"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

