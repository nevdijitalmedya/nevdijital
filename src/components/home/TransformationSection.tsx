"use client";

import React from "react";
import {
  ArrowLeftRight,
  Bot,
  LayoutGrid,
  ShieldCheck,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const BENTO_CARDS = [
  {
    title: "Programlar Arası Tam Entegrasyon",
    description:
      "Muhasebe, stok, e-ticaret siteniz, pazaryerleri ve satış ekranlarınız çift yönlü haberleşsin; aynı veriyi iki kez elle girme zahmetini ve insan hatasını bitirin.",
    icon: ArrowLeftRight,
    accent: "#6366F1",
    tag: "Çift Yönlü Senkronizasyon",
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
    title: "Esnek Mimari ve Kesintisiz Teknik Destek",
    description:
      "Mevcut sistemlerinizle çakışmadan adım adım kurulan, kritik stok veya talep sapmalarında sizi önceden uyaran, arkasında her zaman tek muhatap bulabileceğiniz güvenli altyapı.",
    icon: ShieldCheck,
    accent: "#38BDF8",
    tag: "Tek Muhatap Güvencesi",
  },
];

export function TransformationSection() {
  return (
    <section
      id="donusum"
      className="scroll-mt-24 border-b border-white/[0.06] bg-base py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand-indigo uppercase">
            KURUMSAL DÖNÜŞÜM VE ÖZEL YAZILIM
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl lg:text-4xl">
            Kullandığınız Programları Çöpe Atmayın; Onları Birbiriyle Konuşturun.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Alıştığınız muhasebe, stok veya fatura programlarını değiştirmek
            zorunda değilsiniz. Mevcut düzeninizi bozmadan tüm sistemlerinizi
            birbirine bağlıyor, eksikleri şirketinize özel yazılımlar ve
            otomasyonlarla kapatıyoruz.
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
      </div>
    </section>
  );
}

