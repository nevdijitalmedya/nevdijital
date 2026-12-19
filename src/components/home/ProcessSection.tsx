"use client";

import React from "react";
import { Compass, Link2, Zap } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const PROCESS_STEPS = [
  {
    code: "01 / Bağlıyoruz",
    description:
      "Excel tablolarında ve farklı ekranlarda dağınık duran sipariş, muhasebe ve stok verilerinizi KVKK uyumlu tek merkezde topluyoruz.",
    image: "/images/business3.jpg",
    imageAlt: "Farklı sistemlerin tek merkezde birleştirilmesi",
    imagePosition: "object-center",
    icon: Link2,
    accent: "#38BDF8",
  },
  {
    code: "02 / Otomatikleştiriyoruz",
    description:
      "Sipariş girişi, stok güncelleme, içerik üretimi ve günlük raporlama işlerini otomatikleştiriyoruz; siz onaylarsınız, gerisini sistem yürütür.",
    image: "/images/business4.jpg",
    imageAlt: "İş süreçlerinin güvenli otomasyonlara devredilmesi",
    imagePosition: "object-top",
    icon: Zap,
    accent: "#10B981",
  },
  {
    code: "03 / Öngörüyoruz",
    description:
      "Yeni ürün, kampanya veya ihracat bütçesini harcamadan önce 1–2 iş gününde test ediyor; tüm altyapınızı 7/24 izleme güvencesiyle koruyoruz.",
    image: "/images/business5.jpg",
    imageAlt: "Kararların önceden test edilmesi ve altyapı sürekliliği",
    imagePosition: "object-center",
    icon: Compass,
    accent: "#F59E0B",
  },
];

export function ProcessSection() {
  return (
    <section className="border-b border-white/10 bg-[#161B22] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
            İşletmenizi 3 Adımda Tek Merkeze Taşıyoruz.
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <StaggerItem key={step.code} className="min-w-0">
                <article className="matte-card flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#181D24]">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      className={`h-full w-full object-cover ${step.imagePosition}`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#222832]/85 to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-white">
                        {step.code}
                      </h3>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#181D24]">
                        <Icon className="h-4 w-4" style={{ color: step.accent }} />
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                      {step.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
