"use client";

import React from "react";
import { ArrowLeftRight, Lock, ShieldCheck, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const SOLUTION_POINTS = [
  {
    icon: ShieldCheck,
    color: "#F59E0B",
    title: "Kara Kutu Yok, Tam Kontrol:",
    description:
      "Her otomasyon adımı izlenebilir; siz onaylarsınız, gerisini sistem yürütür.",
  },
  {
    icon: ArrowLeftRight,
    color: "#1C8BF2",
    title: "Mevcut Programlarınızı Bozmadan Bağlayın:",
    description:
      "Muhasebe, ERP, depo ve satış ekranlarınız çift yönlü ve şifreli haberleşir.",
  },
  {
    icon: TrendingUp,
    color: "#10B981",
    title: "Ekip Büyütmeden İşinizi Büyütün:",
    description:
      "Yeni kanal ve bayiler eklenirken operasyon yükünü değil, kâr marjınızı büyütün.",
  },
];

const FLOW_NODES = [
  "Muhasebe & Finans",
  "Depo & Stok",
  "Pazaryerleri",
  "Bayi Portalları",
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
            <h2 className="font-display text-2xl font-extrabold leading-tight text-[#161D27] sm:text-3xl lg:text-4xl">
              Dağınık Sistemler ve Manuel İş Yükü Büyümenizi Neden Yavaşlatıyor?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              Ekipler haftasının üçte birini stok eşitleme, fiyat güncelleme,
              manuel fatura takibi ve kopuk ekranlar arasında veri taşımaya
              harcıyor. Yeni bir pazaryerine veya ihracata açılmak aylar
              sürerken operasyonel kontrol kayboluyor.
            </p>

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
                  Merkezi Entegrasyon Akışı:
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
