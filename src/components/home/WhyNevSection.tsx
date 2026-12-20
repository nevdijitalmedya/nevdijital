"use client";

import React from "react";
import {
  Activity,
  CheckCircle2,
  FileSignature,
  Lock,
  UserCheck,
  XCircle,
} from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const COMPARISON_ROWS = [
  {
    criterion: "Muhataplık ve Teknik Sorumluluk",
    oldWay:
      "Sorun anında ulaşılamayan destek kanalları, belirsiz sorumluluk ve sahipsiz bırakılan sistemler.",
    nevWay:
      "Her aşamada doğrudan sorumluluk alan, ulaşılabilir tek kurumsal mühendislik ekibi.",
  },
  {
    criterion: "Veri Güvenliği ve KVKK",
    oldWay:
      "Dışa açık, şifrelemesi zayıf araçlarda veri sızıntısı ve hukuki uyumsuzluk riski.",
    nevWay:
      "Kapalı devre, şifreli altyapı ve tam KVKK veri gizliliği disiplini.",
  },
  {
    criterion: "Altyapı Sürekliliği ve Bakım",
    oldWay:
      "Bakımsız bırakılan, güncelleme almayan ve yoğun dönemlerde duraksayan yazılımlar.",
    nevWay:
      "7/24 izlenen, güvenlik yamaları düzenli yapılan kesintisiz çalışma güvencesi.",
  },
  {
    criterion: "Ölçeklenebilirlik ve İş Sonucu",
    oldWay:
      "Birbirinden kopuk programlar, manuel veri aktarımı ve büyümeyi yavaşlatan yamalar.",
    nevWay:
      "İşiniz büyüdükçe genişleyen bütünleşik mimari, net maliyet ve ölçülebilir sonuç.",
  },
];

const GOVERNANCE_STRIP = [
  {
    icon: Lock,
    accent: "#10B981",
    title: "KVKK & Kapalı Devre",
    description:
      "Verileriniz şifreli ve dışa kapalı altyapıda saklanır; üçüncü taraflarla paylaşılmaz.",
  },
  {
    icon: UserCheck,
    accent: "#F59E0B",
    title: "Tek Kurumsal Muhatap",
    description:
      "Acil durumlarda doğrudan müdahale eden ve sonuçtan sorumluluk alan teknik ekip.",
  },
  {
    icon: Activity,
    accent: "#1C8BF2",
    title: "7/24 İzleme & Bakım",
    description:
      "Düzenli güvenlik denetimleri ve hız optimizasyonu ile kesintisiz altyapı.",
  },
  {
    icon: FileSignature,
    accent: "#F59E0B",
    title: "Yazılı & Şeffaf Kapsam",
    description:
      "Entegrasyon takvimi ve sorumluluk sınırları ilk günden yazılı olarak netleşir.",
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
          <h2 className="font-display text-2xl font-extrabold text-[#161D27] sm:text-3xl lg:text-4xl">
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
            <div className="hidden grid-cols-12 bg-[#161D27] px-6 py-4 text-xs font-bold tracking-[0.08em] text-white uppercase md:grid">
              <div className="col-span-3">KRİTER</div>
              <div className="col-span-4 text-slate-300">
                KURUMSAL OLMAYAN &amp; DAĞINIK ÇÖZÜMLER
              </div>
              <div className="col-span-5 text-[#F59E0B]">
                NEV DİJİTAL MÜHENDİSLİK DİSİPLİNİ
              </div>
            </div>

            <div className="divide-y divide-slate-200">
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={row.criterion}
                  className={`grid grid-cols-1 gap-4 px-5 py-4 md:grid-cols-12 md:items-center md:gap-6 md:px-6 ${
                    idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"
                  }`}
                >
                  <div className="md:col-span-3">
                    <span className="font-display text-sm font-bold text-[#161D27]">
                      {row.criterion}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-rose-700 uppercase md:hidden">
                      Kurumsal Olmayan &amp; Dağınık Çözümler
                    </span>
                    <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569]">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                      <span>{row.oldWay}</span>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-[#1C8BF2] uppercase md:hidden">
                      NEV Dijital Mühendislik Disiplini
                    </span>
                    <div className="flex items-start gap-2.5 text-sm leading-relaxed font-medium text-[#161D27]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{row.nevWay}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Unboxed Single-Row 4-Column Governance Assurance Row */}
        <Reveal delay={0.12} className="mt-10 border-t border-slate-200 pt-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {GOVERNANCE_STRIP.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: card.accent }}
                    />
                    <h3 className="font-display text-sm font-bold text-[#161D27]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
