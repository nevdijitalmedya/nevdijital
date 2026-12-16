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
    criterion: "Muhataplık ve Sorumluluk",
    oldWay:
      "Hata anında karşınızda kimse yoktur; sorunu kendi başınıza çözersiniz.",
    nevWay:
      "Her aşamada doğrudan sorumluluk alan, ulaşılabilir tek kurumsal muhatap.",
  },
  {
    criterion: "Veri Güvenliği ve KVKK",
    oldWay: "Açık araçlarda veri sızıntısı ve hukuki uyumsuzluk riski.",
    nevWay:
      "Kapalı devre, şifreli altyapı ve tam KVKK veri gizliliği disiplini.",
  },
  {
    criterion: "Süreklilik ve Kesintisiz Çalışma",
    oldWay:
      "Bakımsız bırakılan, güncelleme almayan ve yoğunlukta çöken sistemler.",
    nevWay:
      "7/24 izlenen, güvenlik yamaları düzenli yapılan kesintisiz (uptime) altyapı.",
  },
  {
    criterion: "Karar ve Operasyon Kalitesi",
    oldWay:
      "Tahmine dayalı bütçe harcamaları ve birbirinin kopyası içerikler.",
    nevWay:
      "Önceden test edilmiş ticari kararlar, markaya özel dil ve tek ekrandan kontrol.",
  },
];

const GOVERNANCE_CARDS = [
  {
    icon: Lock,
    accent: "#14B8A6",
    title: "KVKK Uyumu ve Kapalı Devre Güvenlik",
    description:
      "Şirketinize ait tüm müşteri, finans ve simülasyon verileri şifreli ve dışa kapalı altyapıda saklanır; asla üçüncü taraf modellerin eğitiminde kullanılmaz.",
  },
  {
    icon: UserCheck,
    accent: "#6366F1",
    title: "Gerçek Kurumsal Muhataplık",
    description:
      "Karşınızda yalnızca destek bileti açılan bir sistem değil; işinizi bilen, acil durumlarda anında müdahale eden ve sonuçtan sorumluluk alan teknik ekibiniz durur.",
  },
  {
    icon: Activity,
    accent: "#38BDF8",
    title: "Kesintisiz Çalışma (Uptime) ve Bakım",
    description:
      "Sistemin kurulması başlangıçtır. Düzenli güvenlik denetimleri, hız optimizasyonu ve kesintisiz çalışma takibiyle operasyonunuzun durmasını önlüyoruz.",
  },
  {
    icon: FileSignature,
    accent: "#F59E0B",
    title: "Şeffaf Süreç ve Yazılı Kapsam",
    description:
      "Hangi verinin nasıl işleneceği, entegrasyon takvimi ve teknik sorumluluk sınırları ilk günden sade biçimde yazılı olarak netleştirilir.",
  },
];

export function WhyNevSection() {
  return (
    <section
      id="neden-nev"
      className="scroll-mt-24 border-b border-white/[0.06] bg-[#0C111D] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand-teal uppercase">
            NEDEN NEV DİJİTAL?
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl lg:text-4xl">
            Yapay Zekâ Bir Araçtır, Muhatap Değildir.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Sistem durduğunda, veri riski oluştuğunda veya satışlar düştüğünde
            şablon araçlar hesap vermez. Biz size yalnızca yazılım değil;
            kurumsal sorumluluk, güvenlik ve kesintisiz çalışan bir teknoloji
            ortaklığı sunuyoruz.
          </p>
        </Reveal>

        {/* Responsive Comparison Table */}
        <Reveal delay={0.08} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141C2B]">
            {/* Desktop Table Header */}
            <div className="hidden grid-cols-12 border-b border-white/[0.08] bg-[#101725] px-6 py-4 text-xs font-semibold tracking-[0.1em] uppercase md:grid">
              <div className="col-span-3 text-ink-muted">Kriter</div>
              <div className="col-span-4 text-brand-coral/90">
                Sahipsiz Araçlar &amp; Kopuk Programlar
              </div>
              <div className="col-span-5 text-brand-teal">
                NEV Dijital Kurumsal Ortaklığı
              </div>
            </div>

            <div className="divide-y divide-white/[0.07]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.criterion}
                  className="grid grid-cols-1 gap-4 px-5 py-5 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:gap-6 md:px-6"
                >
                  <div className="md:col-span-3">
                    <span className="font-display text-sm font-bold text-ink">
                      {row.criterion}
                    </span>
                  </div>

                  <div className="md:col-span-4">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-brand-coral uppercase md:hidden">
                      Sahipsiz Araçlar &amp; Kopuk Programlar
                    </span>
                    <div className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral/80" />
                      <span>{row.oldWay}</span>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-brand-teal uppercase md:hidden">
                      NEV Dijital Kurumsal Ortaklığı
                    </span>
                    <div className="flex items-start gap-2.5 rounded-xl border border-brand-teal/15 bg-brand-teal/[0.06] px-3.5 py-2.5 text-sm leading-relaxed font-medium text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                      <span>{row.nevWay}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 4 Governance & Trust Pillars */}
        <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {GOVERNANCE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title} className="min-w-0">
                <div className="enterprise-card flex h-full flex-col rounded-2xl p-6 sm:p-7">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08]"
                    style={{
                      backgroundColor: `${card.accent}1A`,
                      color: card.accent,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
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
