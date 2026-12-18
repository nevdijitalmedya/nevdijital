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
    accent: "#1C8BF2",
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
      className="scroll-mt-24 border-b border-[#CBD5E1] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
            Neden NEV Dijital?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155]">
            Kurumsal olmayan, bakımsız bırakılan ve muhatabı bulunmayan teknik
            kurulumlar yerine; güvenliği, sürekliliği ve iş sonucunu garanti
            altına alan mühendislik disipliniyle çalışıyoruz.
          </p>
        </Reveal>

        {/* Responsive Comparison Table */}
        <Reveal delay={0.08} className="mt-9">
          <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#EEF2F6] shadow-sm">
            {/* Desktop Table Header */}
            <div className="hidden grid-cols-12 border-b border-[#CBD5E1] bg-[#E2E8F0] px-6 py-3.5 text-xs font-bold tracking-[0.08em] uppercase md:grid">
              <div className="col-span-3 text-[#0F172A]">KRİTER</div>
              <div className="col-span-4 text-[#991B1B]">
                KURUMSAL OLMAYAN &amp; DAĞINIK ÇÖZÜMLER
              </div>
              <div className="col-span-5 text-[#065F46]">
                NEV DİJİTAL MÜHENDİSLİK DİSİPLİNİ
              </div>
            </div>

            <div className="divide-y divide-[#CBD5E1]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.criterion}
                  className="grid grid-cols-1 gap-4 px-5 py-4 transition-colors hover:bg-white/60 md:grid-cols-12 md:items-center md:gap-6 md:px-6"
                >
                  <div className="md:col-span-3">
                    <span className="font-display text-sm font-bold text-[#0F172A]">
                      {row.criterion}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-[#991B1B] uppercase md:hidden">
                      Kurumsal Olmayan &amp; Dağınık Çözümler
                    </span>
                    <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" />
                      <span>{row.oldWay}</span>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <span className="mb-1.5 block text-[11px] font-bold tracking-wider text-[#065F46] uppercase md:hidden">
                      NEV Dijital Mühendislik Disiplini
                    </span>
                    <div className="flex items-start gap-2.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-sm leading-relaxed font-medium text-[#0F172A]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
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
                <div className="toned-card flex h-full flex-col rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                      <Icon className="h-4 w-4" style={{ color: card.accent }} />
                    </span>
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#334155]">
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
