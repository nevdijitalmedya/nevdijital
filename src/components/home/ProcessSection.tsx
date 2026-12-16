"use client";

import React from "react";
import { Compass, Link2, Zap } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const PROCESS_STEPS = [
  {
    code: "01 // Bağlıyoruz (Tek Merkez)",
    description:
      "Farklı ekranlarda ve Excel dosyalarında dağınık duran satış, müşteri, muhasebe ve stok bilgilerinizi KVKK uyumlu, tek bir düzenli sistemde buluşturuyoruz.",
    icon: Link2,
    accent: "#6366F1",
  },
  {
    code: "02 // Otomatikleştiriyoruz (Sıfır Zaman Kaybı)",
    description:
      "Ekibinizin her gün elle yaptığı veri girişi, içerik üretimi, mesaj takibi ve raporlama gibi yorucu işleri güvenli otomasyonlara devrediyoruz.",
    icon: Zap,
    accent: "#14B8A6",
  },
  {
    code: "03 // Öngörüyoruz ve Koruyoruz (Süreklilik)",
    description:
      "Yeni ürün, ihracat veya reklam kararlarınızı önceden test etmenizi sağlarken, tüm teknik altyapınızı kesintisiz çalışma güvencesiyle ayakta tutuyoruz.",
    icon: Compass,
    accent: "#F59E0B",
  },
];

export function ProcessSection() {
  return (
    <section className="border-b border-white/[0.06] bg-[#0C111D] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand-teal uppercase">
            KARMAŞIK TEKNOLOJİ DEĞİL, NET İŞ SONUCU
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl lg:text-4xl">
            İşletmenizi 3 Basit Adımda Güvenli ve Kârlı Bir Sisteme Taşıyoruz.
          </h2>
        </Reveal>

        <div className="relative mt-12">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-gradient-to-r from-brand-indigo/40 via-brand-teal/40 to-brand-amber/40 lg:block"
          />

          <StaggerGroup className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.code} className="min-w-0">
                  <div className="enterprise-card relative flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08]"
                        style={{
                          backgroundColor: `${step.accent}1A`,
                          color: step.accent,
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: step.accent }}
                      />
                    </div>

                    <h3 className="mt-6 font-display text-lg font-bold text-ink">
                      {step.code}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

