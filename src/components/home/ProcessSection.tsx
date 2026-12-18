"use client";

import React from "react";
import { Compass, Link2, Zap } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const PROCESS_STEPS = [
  {
    code: "01 / Bağlıyoruz",
    description:
      "Farklı ekranlarda ve Excel dosyalarında dağınık duran satış, muhasebe ve stok verilerinizi KVKK uyumlu tek merkezde topluyoruz.",
    icon: Link2,
    accent: "#1C8BF2",
    softBg: "#EFF6FF",
    softBorder: "#BFDBFE",
  },
  {
    code: "02 / Otomatikleştiriyoruz",
    description:
      "Elle yapılan veri girişi, içerik üretimi, mesaj takibi ve raporlama süreçlerini güvenli otomasyonlara devrediyoruz.",
    icon: Zap,
    accent: "#10B981",
    softBg: "#ECFDF5",
    softBorder: "#A7F3D0",
  },
  {
    code: "03 / Öngörüyoruz",
    description:
      "Yeni ürün, reklam ve ihracat kararlarınızı önceden test ediyor; tüm altyapınızı kesintisiz çalışma güvencesiyle koruyoruz.",
    icon: Compass,
    accent: "#F59E0B",
    softBg: "#FFFBEB",
    softBorder: "#FDE68A",
  },
];

export function ProcessSection() {
  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1C8BF2] uppercase">
            KARMAŞIK TEKNOLOJİ DEĞİL, NET İŞ SONUCU
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
            İşletmenizi 3 Adımda Tek Merkeze Taşıyoruz.
          </h2>
        </Reveal>

        <div className="relative mt-12">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-[#CBD5E1] lg:block"
          />

          <StaggerGroup className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.code} className="min-w-0">
                  <div className="surface-card relative flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: step.softBg,
                          borderColor: step.softBorder,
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

                    <h3 className="mt-6 font-display text-lg font-bold text-[#0F172A]">
                      {step.code}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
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
