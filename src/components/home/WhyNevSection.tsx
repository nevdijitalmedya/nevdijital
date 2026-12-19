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
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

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
    accent: "#38BDF8",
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
      className="scroll-mt-24 border-b border-white/10 bg-[#161B22] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
            Neden NEV Dijital?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
            Kurumsal olmayan, bakımsız bırakılan ve muhatabı bulunmayan teknik
            kurulumlar yerine; güvenliği, sürekliliği ve iş sonucunu garanti
            altına alan mühendislik disipliniyle çalışıyoruz.
          </p>
        </Reveal>

        {/* Responsive Comparison Table */}
        <Reveal delay={0.08} className="mt-9">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#222832] shadow-lg">
            {/* Dark Table Header */}
            <div className="hidden grid-cols-12 border-b border-white/10 bg-[#141920] px-6 py-3.5 text-xs font-bold tracking-[0.08em] text-white uppercase md:grid">
              <div className="col-span-3">KRİTER</div>
              <div className="col-span-4 text-[#FCA5A5]">
                KURUMSAL OLMAYAN &amp; DAĞINIK ÇÖZÜMLER
              </div>
              <div className="col-span-5 text-[#F59E0B]">
                NEV DİJİTAL MÜHENDİSLİK DİSİPLİNİ
              </div>
            </div>

            <div className="divide-y divide-white/10">
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={row.criterion}
                  className={`grid grid-cols-1 gap-4 px-5 py-4 md:grid-cols-12 md:items-center md:gap-6 md:px-6 ${
                    idx % 2 === 0 ? "bg-[#222832]" : "bg-[#1B2028]"
                  }`}
                >
                  <div className="md:col-span-3">
                    <span className="font-display text-sm font-bold text-white">
                      {row.criterion}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-[#FCA5A5] uppercase md:hidden">
                      Kurumsal Olmayan &amp; Dağınık Çözümler
                    </span>
                    <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F87171]" />
                      <span>{row.oldWay}</span>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-[#F59E0B] uppercase md:hidden">
                      NEV Dijital Mühendislik Disiplini
                    </span>
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#38BDF8]/25 bg-[#181D24] px-3.5 py-2.5 text-sm leading-relaxed font-medium text-[#E2E8F0]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{row.nevWay}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Compact 4-Column Governance Summary Strip */}
        <StaggerGroup className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GOVERNANCE_STRIP.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title} className="min-w-0">
                <div className="matte-card flex h-full flex-col rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#181D24]">
                      <Icon className="h-4 w-4" style={{ color: card.accent }} />
                    </span>
                    <h3 className="font-display text-sm font-bold text-white">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#CBD5E1]">
                    {card.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
