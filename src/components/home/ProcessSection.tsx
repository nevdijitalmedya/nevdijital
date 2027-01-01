"use client";

import React from "react";
import { Compass, Link2, Zap } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const PROCESS_STEPS = [
  {
    code: "Teşhis (72 Saat)",
    description:
      "NevOasis ile TÜİK, ETBİS, BDDK ve canlı saha verilerini analiz ediyor; pazar tepkisini, dijital vitrininizdeki güven açıklarını ve mevcut sistem ihtiyaçlarınızı 3 iş gününde netleştiriyoruz.",
    image: "/images/business3.jpg",
    imageAlt: "72 saatte pazar, dijital vitrin ve sistem teşhisi",
    imagePosition: "object-center",
    icon: Link2,
    accent: "#1C8BF2",
  },
  {
    code: "Kurulum ve Hizalama",
    description:
      "Reklam ve pazarlama araçlarınızı gerçek alıcı itirazlarına göre yönlendiriyor, dijital kanallarda bütçe planınızı kuruyor; ihtiyacınıza göre ERP, depo ve pazaryeri entegrasyonlarınızı devreye alıyoruz.",
    image: "/images/business4.jpg",
    imageAlt: "Reklam kanalları, dijital imaj ve sistem entegrasyonu",
    imagePosition: "object-top",
    icon: Zap,
    accent: "#10B981",
  },
  {
    code: "Canlı Takip ve Optimizasyon",
    description:
      "Tek seferlik rapor verip çekilmiyoruz. Talep eden firmalarda reklam hesaplarını aktif yönetiyor, sahadan gelen gerçek satış ve talep verileriyle stratejinizi ve bütçenizi her ay yeniden dengeliyoruz.",
    image: "/images/business5.jpg",
    imageAlt: "Canlı saha verisiyle aylık strateji ve bütçe optimizasyonu",
    imagePosition: "object-center",
    icon: Compass,
    accent: "#F59E0B",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-[#F4F6F9] py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-4xl">
          <h2 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-slate-900 [text-wrap:balance] sm:text-3xl lg:whitespace-nowrap lg:text-[2.1rem]">
            3 Aşamalı Canlı Verimlilik Modelimiz
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <StaggerItem key={step.code} className="min-w-0">
                <article className="surface-card flex h-full flex-col overflow-hidden rounded-2xl">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      className={`h-full w-full object-cover ${step.imagePosition}`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold leading-snug whitespace-nowrap text-slate-900">
                        {step.code}
                      </h3>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F9]">
                        <Icon className="h-4 w-4" style={{ color: step.accent }} />
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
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
