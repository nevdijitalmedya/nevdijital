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
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const BENTO_CARDS = [
  {
    title: "Programlar Arası Tam Entegrasyon",
    description:
      "Muhasebe, stok, e-ticaret siteniz, pazaryerleri ve satış ekranlarınız çift yönlü ve şifreli şekilde haberleşsin; aynı veriyi iki kez elle girme zahmetini bitirin.",
    icon: ArrowLeftRight,
    accent: "#6366F1",
    tag: "Şifreli Çift Yönlü Akış",
  },
  {
    title: "Şirketinize Özel Yazılım ve Patron Ekranları",
    description:
      "Hazır paketlerin dar kalıplarına sıkışmayın. Bayileriniz için online sipariş ekranları, dinamik fiyat/iskonto araçları ve şirketinizin tüm durumunu tek sayfada gösteren yönetici kokpitleri kullanın.",
    icon: LayoutGrid,
    accent: "#14B8A6",
    tag: "Kuruma Özel Tasarım",
  },
  {
    title: "7/24 Çalışan Akıllı Otomasyonlar",
    description:
      "Mesai dışında WhatsApp, sosyal medya veya web sitenizden gelen müşteri sorularını anında yanıtlayan, teklifleri ve günlük raporları otomatik hazırlayan sistemlerle iş yükünü yarıya indirin.",
    icon: Bot,
    accent: "#10B981",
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
      className="scroll-mt-24 border-b border-white/[0.06] bg-base py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand-indigo uppercase">
            KURUMSAL DÖNÜŞÜM, ÖZEL YAZILIM VE SİSTEM DENETİMİ
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl lg:text-4xl">
            Kullandığınız Programları Çöpe Atmayın; Onları Güvenle Birbiriyle
            Konuşturun.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Alıştığınız muhasebe, stok veya fatura programlarını değiştirmek
            zorunda değilsiniz. Mevcut düzeninizi bozmadan tüm sistemlerinizi
            birbirine bağlıyor, eksikleri şirketinize özel yazılımlar ve
            kesintisiz destekle güvenceye alıyoruz.
          </p>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {BENTO_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title} className="min-w-0">
                <article className="enterprise-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                    style={{ backgroundColor: `${card.accent}24` }}
                  />

                  <div className="relative flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.08]"
                      style={{
                        backgroundColor: `${card.accent}18`,
                        color: card.accent,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-ink-muted">
                      {card.tag}
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-display text-xl font-bold text-ink">
                    {card.title}
                  </h3>

                  <p className="relative mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    {card.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Full-Width Highlighted Callout Strip: Sistem Denetimi, Güvenlik ve Kurtarma */}
        <Reveal delay={0.12} className="mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-brand-coral/25 bg-gradient-to-r from-[#181626] via-[#141C2B] to-[#111B2B] p-6 shadow-2xl shadow-black/40 sm:p-8 lg:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-16 h-64 w-64 rounded-full bg-brand-coral/[0.12] blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -bottom-24 h-64 w-64 rounded-full bg-brand-indigo/[0.14] blur-[90px]"
            />

            <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-coral/30 bg-brand-coral/12 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-brand-coral uppercase">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>MEVCUT ALTYAPINIZ İÇİN TEKNİK DENETİM</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-extrabold text-ink sm:text-2xl lg:text-[1.65rem]">
                  Aksayan, Güvenlik Açığı Taşıyan veya Sonuç Vermeyen Yazılım ve
                  Yapay Zekâ Kurulumlarını Kurtarıyoruz.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  Kendi imkânlarınızla veya bakımsız bırakılmış araçlarla
                  kurduğunuz web siteleri, otomasyonlar ve yazılımlar performans
                  kaybı ya da veri riski yaratıyorsa sıfırdan başlamak zorunda
                  değilsiniz. Mevcut sisteminizi baştan sona denetliyor; güvenlik
                  açıklarını, hız sorunlarını ve kopuk entegrasyonları onararak
                  kurumsal standarda taşıyoruz.
                </p>
              </div>

              <div className="flex lg:col-span-4 lg:justify-end">
                <Link
                  href="#iletisim"
                  onClick={selectAuditTopic}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-brand-coral/35 bg-brand-coral/15 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-brand-coral/60 hover:bg-brand-coral/25 lg:w-auto"
                >
                  <span>Sistem Denetimi Talep Edin</span>
                  <ArrowRight className="h-4 w-4 text-brand-coral" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
