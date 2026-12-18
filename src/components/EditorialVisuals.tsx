"use client";

import React from "react";
import { Activity, Layers, Lock, ShieldCheck, Zap } from "lucide-react";

export function IntegrationArchitectureVisual() {
  const nodes = [
    { label: "Muhasebe & Finans", sub: "Fatura, Cari & Kasa" },
    { label: "Depo & Stok", sub: "Anlık Envanter" },
    { label: "E-Ticaret & Pazaryerleri", sub: "Trendyol, ÇiçekSepeti, Amazon" },
    { label: "Bayi & Satış Ekranları", sub: "Online Sipariş & İskonto" },
  ];

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#EEF2F6] p-5 shadow-sm sm:p-6">
      <div className="dot-matrix-light pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative">
        <div className="flex items-center justify-between gap-2 pb-4">
          <p className="font-display text-sm font-bold text-[#0F172A]">
            Merkezi Entegrasyon Mimarisi
          </p>
          <span className="rounded-full border border-[#CBD5E1] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#334155]">
            Şifreli &amp; Çift Yönlü
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {nodes.map((node) => (
            <div
              key={node.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 shadow-2xs"
            >
              <div className="min-w-0">
                <p className="font-display text-xs font-bold text-[#0F172A] sm:text-sm">
                  {node.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#334155]">{node.sub}</p>
              </div>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-4 flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#0F172A] p-4 text-white">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#10B981]">
          <Lock className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="font-display text-sm font-bold text-white">
            NEV Dijital Merkezi
          </p>
          <p className="mt-0.5 text-xs text-[#CBD5E1]">
            Tüm sistemleriniz tek merkezde şifreli ve KVKK uyumlu haberleşir
          </p>
        </div>
      </div>
    </div>
  );
}

export function SystemAuditVisual() {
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
