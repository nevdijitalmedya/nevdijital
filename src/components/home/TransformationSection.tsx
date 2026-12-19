"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRight,
  Bot,
  LayoutGrid,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  IntegrationArchitectureVisual,
  SystemAuditVisual,
} from "@/components/EditorialVisuals";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const BENTO_CARDS = [
  {
    title: "Programlar Arası Çift Yönlü Akış",
    description:
      "Pazaryerinden sipariş düştüğü an stok tüm kanallarda güncellenir; fatura, cari ve depo kayıtları aynı veriyi iki kez girmeden otomatik işlenir.",
    icon: ArrowLeftRight,
    accent: "#38BDF8",
    tag: "Şifreli Çift Yönlü Akış",
  },
  {
    title: "Bayi Portalları ve Yönetici Kokpitleri",
    description:
      "Hazır paketlerin dar kalıplarına sıkışmayın. Bayileriniz 7/24 dinamik fiyat ve iskontoyla sipariş geçsin; şirketinizin tüm durumunu tek ekrandan izleyin.",
    icon: LayoutGrid,
    accent: "#10B981",
    tag: "Kuruma Özel Tasarım",
  },
  {
    title: "Mesai Dışı Çalışan Otomasyonlar",
    description:
      "WhatsApp, sosyal medya ve web sitenizden gelen talepleri anında karşılayan, teklifleri ve günlük raporları otomatik hazırlayan sistemlerle iş yükünü yarıya indirin.",
    icon: Bot,
    accent: "#F59E0B",
    tag: "Kesintisiz Operasyon",
  },
  {
    title: "Kapalı Devre KVKK ve Kesintisiz Çalışma",
    description:
      "Kurduğumuz her sistem düzenli güvenlik güncellemeleri, KVKK veri gizliliği standartları ve 7/24 aktif izleme disipliniyle çalışır; işiniz yarıda kalmaz.",
    icon: ShieldCheck,
    accent: "#38BDF8",
    tag: "KVKK & 7/24 İzleme",
  },
];

export function TransformationSection() {
  const selectAuditTopic = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("nev:select-topic", {
          detail: "Mevcut Sistem Denetimi, Güvenlik ve İyileştirme",
        })
      );
    }
  };

  return (
    <section
      id="donusum"
      className="scroll-mt-24 border-b border-white/10 bg-[#1B2028] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
            Kullandığınız Programları Değiştirmeyin, Birbirine Bağlayın.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
            Alıştığınız muhasebe, stok veya fatura programlarını değiştirmek
            zorunda değilsiniz. Mevcut düzeninizi bozmadan tüm sistemlerinizi
            birbirine bağlıyor, eksikleri şirketinize özel yazılımlar ve
            kesintisiz destekle güvenceye alıyoruz.
          </p>
        </Reveal>

        {/* Balanced 2-Column Visual Showcase */}
        <Reveal delay={0.05} className="mt-7">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <IntegrationArchitectureVisual />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-white/10 bg-[#222832] shadow-lg">
                <img
                  src="/images/Screenshot_2.jpg"
                  alt="Kurumsal yazılım ve sistem entegrasyonu ekranı"
                  className="aspect-[16/10] h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* 2x2 Operational Feature Cards */}
        <StaggerGroup className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {BENTO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title} className="min-w-0">
                <article className="matte-card flex h-full flex-col rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#181D24]">
                      <Icon className="h-5 w-5" style={{ color: card.accent }} />
                    </span>
                    <span className="rounded-full border border-white/10 bg-[#181D24] px-3 py-1 text-[11px] font-semibold text-[#CBD5E1]">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {card.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Strategic Band: Teknik Denetim */}
        <Reveal delay={0.1} className="mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#161B22] p-6 text-white shadow-xl shadow-black/40 sm:p-8 lg:p-10">
            <div className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-80" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-3.5 py-1 text-[11px] font-bold tracking-[0.1em] text-[#111827] uppercase">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>MEVCUT ALTYAPINIZ İÇİN TEKNİK DENETİM</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-extrabold text-white sm:text-2xl lg:text-[1.7rem]">
                  Aksayan Yazılım ve Otomasyon Kurulumlarını Onarıyoruz.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-[15px]">
                  Kendi imkânlarınızla veya bakımsız bırakılmış araçlarla
                  kurduğunuz web siteleri, otomasyonlar ve yazılımlar performans
                  kaybı ya da veri riski yaratıyorsa sıfırdan başlamak zorunda
                  değilsiniz. Mevcut sisteminizi baştan sona denetliyor; güvenlik
                  açıklarını, hız sorunlarını ve kopuk entegrasyonları onararak
                  kurumsal standarda taşıyoruz.
                </p>

                <div className="mt-6">
                  <Link
                    href="#iletisim"
                    onClick={selectAuditTopic}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#FBBF24]"
                  >
                    <span>Sistem Denetimi Talep Edin</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <SystemAuditVisual />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
