"use client";

import React, { useState } from "react";
import {
  Activity,
  Building2,
  CheckCircle2,
  Factory,
  Layers,
  Lock,
  Megaphone,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from "lucide-react";

export function IntegrationArchitectureVisual() {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
        <img
          src="/images/entegrasyon-mimarisi.png"
          alt="NEV Dijital şifreli sistem entegrasyonu mimarisi"
          className="h-full w-full object-cover"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  const nodes = [
    { label: "Muhasebe & Finans", sub: "Fatura, Cari & Kasa" },
    { label: "Depo & Stok", sub: "Anlık Envanter" },
    { label: "E-Ticaret & Pazaryerleri", sub: "Trendyol, ÇiçekSepeti, Amazon" },
    { label: "Bayi & Satış Ekranları", sub: "Online Sipariş & İskonto" },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
      <div className="dot-matrix-light pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[62%]">
          {nodes.map((node) => (
            <div
              key={node.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-xs"
            >
              <div className="min-w-0">
                <p className="font-display text-xs font-bold text-[#0F172A] sm:text-sm">
                  {node.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#475569]">{node.sub}</p>
              </div>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
            </div>
          ))}
        </div>

        <div className="hidden items-center justify-center lg:flex lg:w-[10%]">
          <div className="h-px w-full border-t border-dashed border-[#94A3B8]" />
        </div>

        <div className="flex items-center gap-3.5 rounded-2xl border border-[#CBD5E1] bg-[#0B1120] p-4 text-white shadow-sm lg:w-[28%]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#10B981]">
            <Lock className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-white">
              NEV Dijital Merkezi
            </p>
            <p className="mt-0.5 text-xs text-[#CBD5E1]">
              Şifreli, Çift Yönlü &amp; KVKK Uyumlu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SystemAuditVisual() {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#111A2E]">
        <img
          src="/images/sistem-denetimi.jpg"
          alt="Kurumsal yazılım ve sistem denetimi"
          className="aspect-[16/10] w-full object-cover"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  const checks = [
    {
      icon: ShieldCheck,
      title: "Güvenlik & KVKK Taraması",
      status: "Doğrulandı",
      color: "#10B981",
    },
    {
      icon: Zap,
      title: "Performans & Hız İyileştirme",
      status: "Optimize",
      color: "#1C8BF2",
    },
    {
      icon: Layers,
      title: "Kopuk Entegrasyon Onarımı",
      status: "Senkron",
      color: "#F59E0B",
    },
    {
      icon: Activity,
      title: "7/24 İzleme & Bakım Disiplini",
      status: "Aktif",
      color: "#10B981",
    },
  ];

  return (
    <div className="rounded-2xl border border-white/15 bg-[#111A2E] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
        <p className="font-display text-sm font-bold text-white">
          Sistem Denetimi &amp; Kurtarma Kontrolü
        </p>
        <span className="rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#34D399]">
          Kurumsal Standart
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {checks.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B1120]/70 px-3.5 py-2.5"
            >
              <span className="flex items-center gap-2.5 text-xs font-medium text-[#CBD5E1] sm:text-sm">
                <Icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                <span>{item.title}</span>
              </span>
              <span className="shrink-0 text-[11px] font-semibold text-white">
                {item.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const SECTOR_VISUAL_META: Record<
  string,
  {
    imageSrc: string;
    alt: string;
    caption: string;
    badge: string;
    icon: React.ComponentType<{ className?: string }>;
    metrics: { label: string; value: string }[];
  }
> = {
  uretim: {
    imageSrc: "/images/sektor-uretim.jpg",
    alt: "Modern üretim ve ihracat tesisi",
    caption: "Üretim Bandı, İhracat & Bayi Sipariş Altyapısı",
    badge: "Sanayi & İhracat",
    icon: Factory,
    metrics: [
      { label: "Pazar Testi", value: "1–2 İş Günü" },
      { label: "Sipariş Akışı", value: "7/24 Bayi Portalı" },
    ],
  },
  eticaret: {
    imageSrc: "/images/sektor-eticaret.jpg",
    alt: "E-ticaret operasyon ve lojistik masası",
    caption: "Çoklu Pazaryeri, Canlı Stok & Çift Kasa Dengesi",
    badge: "E-Ticaret & Marka",
    icon: ShoppingBag,
    metrics: [
      { label: "Stok Senkronu", value: "Anlık Otomatik" },
      { label: "Kasa Yapısı", value: "Ayrı TL / USD" },
    ],
  },
  ajanslar: {
    imageSrc: "/images/sektor-ajans.jpg",
    alt: "Kurumsal ajans ve strateji toplantısı",
    caption: "Şifresiz Müşteri Onay Akışı & Bütçe Koruma",
    badge: "Ajans & Pazarlama",
    icon: Megaphone,
    metrics: [
      { label: "Onay Süreci", value: "Mobilden Tek Tık" },
      { label: "Marka Kalkanı", value: "Sıfır Dil Kayması" },
    ],
  },
  startuplar: {
    imageSrc: "/images/sektor-startup.jpg",
    alt: "Modern Ar-Ge ve yazılım stüdyosu",
    caption: "Hızlı Ürün-Pazar Doğrulaması & Ölçeklenebilir Mimari",
    badge: "Startup & Ar-Ge",
    icon: Rocket,
    metrics: [
      { label: "Doğrulama", value: "Harcama Öncesi" },
      { label: "Veri Uyum", value: "KVKK Kapalı Devre" },
    ],
  },
};

export function SectorVisual({ sectorId }: { sectorId: string }) {
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const meta = SECTOR_VISUAL_META[sectorId] ?? SECTOR_VISUAL_META.uretim;
  const Icon = meta.icon;

  if (!failedIds[sectorId]) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
        <img
          src={meta.imageSrc}
          alt={meta.alt}
          className="aspect-[16/10] w-full object-cover"
          onError={() =>
            setFailedIds((prev) => ({ ...prev, [sectorId]: true }))
          }
        />
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6">
      <div className="dot-matrix-light pointer-events-none absolute inset-0 opacity-75" />
      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#0F172A]">
            <Icon className="h-3.5 w-3.5 text-[#1C8BF2]" />
            <span>{meta.badge}</span>
          </span>
          <Building2 className="h-4 w-4 text-[#475569]" />
        </div>

        <p className="mt-4 font-display text-sm font-bold text-[#0F172A] sm:text-base">
          {meta.caption}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          {meta.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[#E2E8F0] bg-white p-3"
            >
              <p className="text-[11px] font-medium text-[#475569]">
                {m.label}
              </p>
              <p className="mt-1 flex items-center gap-1.5 font-display text-xs font-bold text-[#0F172A] sm:text-sm">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                <span>{m.value}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

