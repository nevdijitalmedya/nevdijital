"use client";

import React from "react";
import { ArrowLeftRight, Lock, ShieldCheck, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const SOLUTION_POINTS = [
  {
    icon: ShieldCheck,
    color: "#F59E0B",
    title: "Körlemesine Harcanan Bütçeler:",
    description:
      "Pazar tepkisi ve gerçek müşteri itirazları harcama öncesi ölçülmediğinde; yeni ürün, reklam ve ihracat bütçelerinin önemli bir bölümü dönüşüm getirmeden erir.",
  },
  {
    icon: ArrowLeftRight,
    color: "#1C8BF2",
    title: "Güven Vermeyen Dijital Vitrin ve Reklam Yorgunluğu:",
    description:
      "Reklam ve pazarlama araçları hedef kitlenin beklentisiyle örtüşmediğinde ziyaretçiler satın almadan çıkar; düzenli takip edilmeyen kampanyalar kısa sürede verimini kaybeder.",
  },
  {
    icon: TrendingUp,
    color: "#10B981",
    title: "Birbiriyle Konuşmayan Programlar ve Manuel İş Yükü:",
    description:
      "ERP, muhasebe, depo, pazaryeri ve kasa ekranları ayrı çalıştığında ekip zamanı veri aktarmaya gider; hata payı artar ve sağlıklı ölçeklenmek zorlaşır.",
  },
];

const FLOW_NODES = [
  "Pazar İstihbaratı",
  "Reklam & İmaj",
  "Pazaryerleri",
  "ERP & Kasa",
];

export function TransformationSection() {
  return (
    <section
      id="donusum"
      className="scroll-mt-24 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Problem -> Solution */}
          <Reveal className="min-w-0 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold leading-[1.24] tracking-[-0.01em] text-[#161D27] sm:text-3xl lg:text-[2.1rem]">
              Plansız Bütçe, Kopuk İmaj ve Dağınık Sistemler Büyümenizi Neden
              Yavaşlatıyor?
            </h2>

            <div className="mt-8 space-y-5">
              {SOLUTION_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F6F9]">
                      <Icon className="h-4 w-4" style={{ color: item.color }} />
                    </span>
                    <p className="text-sm leading-relaxed text-[#475569] sm:text-[15px]">
                      <strong className="font-semibold text-[#161D27]">
                        {item.title}
                      </strong>{" "}
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Right Column: Visual + Integration Flow Summary Strip */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
              <img
                src="/images/Screenshot_2.jpg"
                alt="Kurumsal yazılım ve sistem entegrasyonu ekranı"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-[#F4F6F9] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 shrink-0 text-[#1C8BF2]" />
                <span className="font-display text-xs font-bold text-[#161D27] sm:text-sm">
                  Tek Merkezden Büyüme Akışı:
                </span>
              </div>
              <p className="text-xs font-medium text-[#475569]">
                {FLOW_NODES.join(" · ")}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
