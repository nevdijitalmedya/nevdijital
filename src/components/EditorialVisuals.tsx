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
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#222832] p-5 shadow-lg sm:p-6">
      <div className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative">
        <div className="flex items-center justify-between gap-2 pb-4">
          <p className="font-display text-sm font-bold text-white">
            Merkezi Entegrasyon Mimarisi
          </p>
          <span className="rounded-full border border-white/10 bg-[#181D24] px-2.5 py-0.5 text-[11px] font-semibold text-[#CBD5E1]">
            Şifreli &amp; Çift Yönlü
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {nodes.map((node) => (
            <div
              key={node.label}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#181D24] px-4 py-3"
            >
              <div className="min-w-0">
                <p className="font-display text-xs font-bold text-white sm:text-sm">
                  {node.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#94A3B8]">{node.sub}</p>
              </div>
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-4 flex items-center gap-3.5 rounded-xl border border-[#F59E0B]/40 bg-[#141920] p-4 text-white">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#222832] text-[#F59E0B]">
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
      title: "İlk 72 Saat — NevOasis Teşhis & Vitrin Analizi",
      status: "3 İş Günü",
      color: "#F59E0B",
    },
    {
      icon: Zap,
      title: "1. Hafta — Kanal Kurulumu & İmaj Hizalama",
      status: "Aktif",
      color: "#38BDF8",
    },
    {
      icon: Layers,
      title: "15. Gün — Hızlı Saha Nabzı & Bütçe Dengeleme",
      status: "Optimize",
      color: "#10B981",
    },
    {
      icon: Activity,
      title: "Ay Sonu — Gerçek Satış Verisiyle Yeni Strateji",
      status: "Canlı Döngü",
      color: "#10B981",
    },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#1E2633] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <p className="font-display text-sm font-bold text-white">
          Aylık Canlı Optimizasyon Döngüsü
        </p>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#F59E0B] px-2.5 py-0.5 text-[11px] font-bold text-[#111827]">
          Sürekli Takip
        </span>
      </div>
      <div className="mt-4 space-y-2.5">
        {checks.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#161D27] px-3.5 py-2.5"
            >
              <span className="flex min-w-0 items-center gap-2.5 text-xs leading-snug font-medium text-[#CBD5E1] sm:text-sm">
                <Icon className="h-4 w-4 shrink-0" style={{ color: item.color }} />
                <span className="min-w-0">{item.title}</span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold text-white">
                {item.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
