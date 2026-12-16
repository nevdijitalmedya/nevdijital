"use client";

import React from "react";
import {
  CheckCircle2,
  FileSignature,
  Lock,
  Sparkles,
  XCircle,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";

const COMPARISON_ROWS = [
  {
    criterion: "Karar Alma Süreci",
    oldWay:
      "Tahmine dayalı kampanya ve ihracat kararları; bütçe harcandıktan sonra fark edilen hatalar.",
    nevWay:
      "NevOasis ile harcama öncesi 1–2 iş gününde test edilen senaryolar ve ölçülebilir aksiyon planı.",
  },
  {
    criterion: "Günlük İş Yükü",
    oldWay:
      "Excel dosyaları ve farklı ekranlar arasında aynı veriyi elle kopyalama, saatler süren raporlama.",
    nevWay:
      "Birbiriyle otomatik konuşan programlar, 7/24 çalışan akıllı otomasyonlar ve hazır yönetici özeti.",
  },
  {
    criterion: "Müşteri ve Operasyon Takibi",
    oldWay:
      "Mesai dışında kaçan müşteri mesajları, birbirine karışan TL/USD kasa ve geç güncellenen stoklar.",
    nevWay:
      "Tek gelen kutusunda sınıflandırılan mesajlar, canlı stok senkronizasyonu ve ayrı TL/USD kasa takibi.",
  },
  {
    criterion: "Maliyet ve Risk",
    oldWay:
      "Mevcut programları çöpe atan ağır dönüşüm projeleri, belirsiz takvim ve dağınık tedarikçiler.",
    nevWay:
      "Mevcut düzeni koruyan adım adım kurulum, baştan yazılı net bütçe ve her aşamada tek muhatap.",
  },
];

const TRUST_CARDS = [
  {
    icon: Lock,
    accent: "#14B8A6",
    title: "Veriniz Sadece Sizde Kalır",
    description:
      "Tüm verileriniz kapalı devre ve şifreli altyapıda korunur; asla üçüncü taraflarla paylaşılmaz.",
  },
  {
    icon: Sparkles,
    accent: "#6366F1",
    title: "Önce Deneyin, Sonra Büyütün",
    description:
      "Ağır sözleşmelere bağlanmadan; canlı demo, tek seferlik NevOasis testi veya küçük bir entegrasyon adımıyla risksiz başlayın.",
  },
  {
    icon: FileSignature,
    accent: "#F59E0B",
    title: "Sürpriz Maliyet Yok, Tek Muhatap Var",
    description:
      "Kapsam, teslim takvimi ve bütçe ilk günden sade biçimde yazılı olarak belirlenir.",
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
            Sadece Yazılım Kurmuyoruz; İşinizi Büyüten Güvenli Bir Sistem İnşa
            Ediyoruz.
          </h2>
        </Reveal>

        {/* Responsive Comparison Table */}
        <Reveal delay={0.08} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141C2B]">
            {/* Desktop Table Header */}
            <div className="hidden grid-cols-12 border-b border-white/[0.08] bg-[#101725] px-6 py-4 text-xs font-semibold tracking-[0.1em] uppercase md:grid">
              <div className="col-span-3 text-ink-muted">Kriter</div>
              <div className="col-span-4 text-brand-coral/90">
                Eski ve Dağınık Yöntemler
              </div>
              <div className="col-span-5 text-brand-teal">NEV Dijital İle</div>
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
                      Eski ve Dağınık Yöntemler
                    </span>
                    <div className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-coral/80" />
                      <span>{row.oldWay}</span>
                    </div>
                  </div>

                  <div className="md:col-span-5">
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-brand-teal uppercase md:hidden">
                      NEV Dijital İle
                    </span>
                    <div className="flex items-start gap-2.5 rounded-xl border border-brand-teal/15 bg-brand-teal/[0.06] px-3.5 py-2.5 text-sm leading-relaxed text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                      <span>{row.nevWay}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 3 Trust Guarantees */}
        <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRUST_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <StaggerItem key={card.title} className="min-w-0">
                <div className="enterprise-card flex h-full flex-col rounded-2xl p-6">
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

