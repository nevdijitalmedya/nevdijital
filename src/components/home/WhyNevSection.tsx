"use client";

import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const COMPARISON_ROWS = [
  {
    criterion: "Süreklilik ve Canlı Takip",
    oldWay:
      "Rafa kalkan tek seferlik yapay zekâ raporları ve kurulum sonrası sahipsiz bırakılan sistemler.",
    nevWay:
      "72 saatlik teşhisten sonra 15 günlük nabız ve aylık saha verisiyle canlı optimize edilen yaşayan sistem.",
  },
  {
    criterion: "Pazarlama ve Altyapı Bütünlüğü",
    oldWay:
      "Birbirinden habersiz çalışan reklam harcamaları, zayıf dijital vitrin ve kopuk operasyon programları.",
    nevWay:
      "Pazar istihbaratı, reklam bütçesi yönetimi, dijital imaj ve ERP/kasa entegrasyonunu birleştiren tek merkez.",
  },
  {
    criterion: "Veri Güvenliği ve KVKK",
    oldWay:
      "Ticari sırların ve müşteri kayıtlarının açık yapay zekâ araçlarına veya güvensiz sistemlere sızma riski.",
    nevWay:
      "Tamamen kapalı devre, şifreli altyapı ve kuruma özel KVKK veri gizliliği.",
  },
  {
    criterion: "Muhataplık ve Ölçülebilir Sonuç",
    oldWay:
      "Ulaşılamayan destek, belirsiz sorumluluk ve takip edilemeyen reklam/yazılım maliyeti.",
    nevWay:
      "Her aşamada ulaşılabilir tek kurumsal mühendislik ekibi, net kapsam ve ölçülebilir ticari verimlilik.",
  },
];

export function WhyNevSection() {
  return (
    <section
      id="neden-nev"
      className="scroll-mt-24 bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#161D27] [text-wrap:balance] sm:text-3xl lg:text-4xl">
            Neden NEV Dijital?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Kurumsal olmayan, bakımsız bırakılan ve muhatabı bulunmayan teknik
            kurulumlar yerine; güvenliği, sürekliliği ve iş sonucunu garanti
            altına alan mühendislik disipliniyle çalışıyoruz.
          </p>
        </Reveal>

        {/* Responsive Comparison Table */}
        <Reveal delay={0.08} className="mt-9">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Dark Table Header */}
            <div className="hidden bg-[#161D27] py-4 pl-5 pr-6 text-[11px] font-semibold tracking-[0.08em] text-white uppercase md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,4fr)_minmax(0,4fr)] md:gap-5">
              <div className="min-w-0">KRİTER</div>
              <div className="min-w-0 text-slate-300">
                TEK SEFERLİK ARAÇLAR &amp; DAĞINIK HİZMETLER
              </div>
              <div className="min-w-0 text-[#F59E0B]">
                NEV DİJİTAL CANLI VERİMLİLİK SİSTEMİ
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={row.criterion}
                  className={`grid grid-cols-1 gap-4 py-4 pl-5 pr-6 md:grid-cols-[minmax(0,2fr)_minmax(0,4fr)_minmax(0,4fr)] md:items-center md:gap-5 ${
                    idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"
                  }`}
                >
                  <div className="min-w-0 whitespace-normal break-words">
                    <span className="font-display text-sm font-semibold text-[#161D27]">
                      {row.criterion}
                    </span>
                  </div>

                  <div className="min-w-0 whitespace-normal break-words">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-rose-700 uppercase md:hidden">
                      Tek Seferlik Araçlar &amp; Dağınık Hizmetler
                    </span>
                    <div className="flex min-w-0 items-start gap-2.5 text-sm leading-relaxed whitespace-normal break-words text-[#475569]">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                      <span className="min-w-0 whitespace-normal break-words">
                        {row.oldWay}
                      </span>
                    </div>
                  </div>

                  <div className="min-w-0 whitespace-normal break-words">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-[#1C8BF2] uppercase md:hidden">
                      NEV Dijital Canlı Verimlilik Sistemi
                    </span>
                    <div className="flex min-w-0 items-start gap-2.5 text-sm leading-relaxed font-medium whitespace-normal break-words text-[#161D27]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span className="min-w-0 whitespace-normal break-words">
                        {row.nevWay}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
