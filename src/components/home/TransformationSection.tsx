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
    title: "Programlar Arası Tam Entegrasyon",
    description:
      "Muhasebe, stok, e-ticaret siteniz, pazaryerleri ve satış ekranlarınız çift yönlü ve şifreli şekilde haberleşsin; aynı veriyi iki kez elle girme zahmetini bitirin.",
    icon: ArrowLeftRight,
    accent: "#1C8BF2",
    tag: "Şifreli Çift Yönlü Akış",
  },
  {
    title: "Şirketinize Özel Yazılım ve Patron Ekranları",
    description:
      "Hazır paketlerin dar kalıplarına sıkışmayın. Bayileriniz için online sipariş ekranları, dinamik fiyat/iskonto araçları ve şirketinizin tüm durumunu tek sayfada gösteren yönetici kokpitleri kullanın.",
    icon: LayoutGrid,
    accent: "#10B981",
    tag: "Kuruma Özel Tasarım",
  },
  {
    title: "7/24 Çalışan Akıllı Otomasyonlar",
    description:
      "Mesai dışında WhatsApp, sosyal medya veya web sitenizden gelen müşteri sorularını anında yanıtlayan, teklifleri ve günlük raporları otomatik hazırlayan sistemlerle iş yükünü yarıya indirin.",
    icon: Bot,
    accent: "#F59E0B",
    tag: "Kesintisiz Operasyon",
  },
  {
    title: "Güvenlik, KVKK ve Kesintisiz Çalışma (Uptime)",
    description:
      "Kurduğumuz her sistem düzenli güvenlik güncellemeleri, KVKK veri gizliliği standartları, 7/24 izleme ve proaktif bakım disipliniyle çalışır; işiniz asla yarıda kalmaz.",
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
      className="scroll-mt-24 border-b border-[#CBD5E1] bg-[#F8FAFC] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
            Kullandığınız Programları Değiştirmeyin, Birbirine Bağlayın.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334155]">
            Alıştığınız muhasebe, stok veya fatura programlarını değiştirmek
            zorunda değilsiniz. Mevcut düzeninizi bozmadan tüm sistemlerinizi
            birbirine bağlıyor, eksikleri şirketinize özel yazılımlar ve
            kesintisiz destekle güvenceye alıyoruz.
          </p>
        </Reveal>

        {/* Tight 2-Column Visual Showcase: Integration Diagram + Screenshot_2.jpg */}
        <Reveal delay={0.05} className="mt-7">
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <IntegrationArchitectureVisual />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#EEF2F6] shadow-sm">
                <img
                  src="/images/Screenshot_2.jpg"
                  alt="Kurumsal yazılım ve sistem entegrasyonu ekranı"
                  className="aspect-[16/10] h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Tight 2x2 Toned Feature Cards */}
        <StaggerGroup className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {BENTO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title} className="min-w-0">
                <article className="toned-card flex h-full flex-col rounded-2xl p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F172A] text-white">
                      <Icon className="h-5 w-5" style={{ color: card.accent }} />
                    </span>
                    <span className="rounded-full border border-[#CBD5E1] bg-white px-3 py-1 text-[11px] font-semibold text-[#334155]">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                    {card.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Strategic Dark Band #1: Teknik Denetim Bandı (#0B1120) */}
        <Reveal delay={0.1} className="mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1120] p-6 text-white shadow-xl shadow-slate-900/15 sm:p-8 lg:p-10">
            <div className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-80" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#F59E0B]/15 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#FCD34D] uppercase">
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
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] shadow-sm transition-colors hover:bg-[#F8FAFC]"
                  >
                    <span>Sistem Denetimi Talep Edin</span>
                    <ArrowRight className="h-4 w-4 text-[#1C8BF2]" />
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
