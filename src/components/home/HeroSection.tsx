"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Layers,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
  Wallet,
} from "lucide-react";

const TRUST_BADGES = [
  {
    icon: Lock,
    label: "KVKK & Kapalı Devre Güvenlik",
  },
  {
    icon: Activity,
    label: "Kesintisiz Çalışma (Uptime) Güvencesi",
  },
  {
    icon: UserCheck,
    label: "Gerçek Kurumsal Muhataplık",
  },
  {
    icon: Layers,
    label: "Mevcut Programlarınızla Tam Uyum",
  },
];

export function HeroSection() {
  const [pilotApproved, setPilotApproved] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-base pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 enterprise-grid-bg opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-brand-indigo/[0.11] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-[420px] w-[420px] rounded-full bg-brand-teal/[0.09] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.11em] text-brand-teal uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
              <span>DİJİTAL DÖNÜŞÜM • ÖZEL YAZILIM • AKILLI OTOMASYON</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.9rem] xl:text-[3.25rem]"
            >
              Dağınık İşlerinizi Tek Sisteme Bağlayın;{" "}
              <span className="bg-gradient-to-r from-[#818CF8] via-[#6366F1] to-[#14B8A6] bg-clip-text text-transparent">
                Riskleri Önceden Görün
              </span>
              , Güvenle Büyüyün.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              Kullandığınız muhasebe, satış ve operasyon programlarını birbiriyle
              konuşturuyor; tekrar eden işleri otomatikleştiriyor ve arkasında
              gerçek teknik sorumluluk duran güvenli yazılım ürünleri
              geliştiriyoruz.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="#iletisim"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-indigo px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-indigo/25 transition-all hover:bg-[#5558E8] hover:shadow-brand-indigo/40"
              >
                <span>Ücretsiz Demo Planlayın</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#urunler"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-white/[0.22] hover:bg-white/[0.07]"
              >
                <span>Ürünlerimizi İnceleyin</span>
                <ArrowDown className="h-4 w-4 text-ink-muted" />
              </Link>
            </motion.div>
          </div>

          {/* Right Coded Interactive Dashboard Composition (No fake OS chrome) */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto max-w-xl space-y-4"
            >
              {/* Soft Ambient Connector Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-indigo/[0.14] via-transparent to-brand-teal/[0.14] blur-2xl"
              />

              {/* Mini-Card 1: NevOasis */}
              <div className="relative rounded-2xl border border-white/[0.09] bg-[#141C2B]/95 p-5 shadow-2xl shadow-black/40 backdrop-blur-md transition-colors hover:border-brand-teal/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-teal/15 text-brand-teal">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-ink">
                          NevOasis
                        </span>
                        <span className="rounded-md bg-brand-teal/15 px-2 py-0.5 text-[10px] font-semibold text-brand-teal">
                          Strateji &amp; Bütçe Kalkanı
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted">
                        Harcama öncesi senaryo risk değerlendirmesi
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/urunler/nevoasis"
                    className="inline-flex items-center gap-1 rounded-lg border border-brand-coral/25 bg-brand-coral/10 px-2.5 py-1 text-[11px] font-semibold text-brand-coral transition-colors hover:bg-brand-coral/20"
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>Ön Risk Koruması Aktif</span>
                  </Link>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.06] bg-[#0D1320] p-3">
                    <div className="flex items-center justify-between text-[11px] text-ink-muted">
                      <span>Senaryo Güven Düzeyi</span>
                      <span className="font-semibold text-brand-teal">
                        Yüksek Uyum
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/[0.07]">
                      <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-brand-teal to-brand-emerald" />
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-[#0D1320] p-3">
                    <div className="flex items-center justify-between text-[11px] text-ink-muted">
                      <span>Bütçe Koruma Bariyeri</span>
                      <span className="font-semibold text-brand-coral">
                        Sapma Tespit Edildi
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-1.5">
                      <span className="h-2 flex-1 rounded-full bg-brand-teal/80" />
                      <span className="h-2 flex-1 rounded-full bg-brand-teal/80" />
                      <span className="h-2 w-8 rounded-full bg-brand-coral" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Mini-Card 2: NevPilot */}
              <div className="relative rounded-2xl border border-white/[0.09] bg-[#141C2B]/95 p-5 shadow-2xl shadow-black/40 backdrop-blur-md transition-colors hover:border-brand-indigo/40 sm:ml-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-indigo/15 text-brand-indigo">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-ink">
                          NevPilot
                        </span>
                        <span className="rounded-md bg-brand-indigo/15 px-2 py-0.5 text-[10px] font-semibold text-[#A5B4FC]">
                          Otopilot İçerik &amp; Onay
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted">
                        Çoklu kanal yayın takvimi ve marka koruma kalkanı
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPilotApproved((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-all whitespace-nowrap ${
                      pilotApproved
                        ? "border-brand-emerald/40 bg-brand-emerald/15 text-brand-emerald"
                        : "border-brand-indigo/40 bg-brand-indigo/15 text-[#C7D2FE] hover:bg-brand-indigo/25"
                    }`}
                  >
                    {pilotApproved ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Onaylandı · Yayına Hazır</span>
                      </>
                    ) : (
                      <>
                        <Smartphone className="h-3.5 w-3.5" />
                        <span>Mobilden Tek Tık Onay</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {[
                    { channel: "Instagram", status: "Hazır" },
                    { channel: "LinkedIn", status: "Planlandı" },
                    { channel: "Web & SEO", status: "Kontrol Tamam" },
                    { channel: "Gelen Kutusu", status: "Sınıflandırıldı" },
                  ].map((item) => (
                    <span
                      key={item.channel}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#0D1320] px-2.5 py-1.5 text-[11px] text-ink-secondary"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald" />
                      <span className="font-medium text-ink">{item.channel}</span>
                      <span className="text-ink-muted">· {item.status}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Mini-Card 3: İş Yönetim Kokpiti */}
              <div className="relative rounded-2xl border border-white/[0.09] bg-[#141C2B]/95 p-5 shadow-2xl shadow-black/40 backdrop-blur-md transition-colors hover:border-brand-amber/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-amber/15 text-brand-amber">
                      <Wallet className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-ink">
                          İş Yönetim Kokpiti
                        </span>
                        <span className="rounded-md bg-brand-amber/15 px-2 py-0.5 text-[10px] font-semibold text-brand-amber">
                          Çift Kasa Canlı Özet
                        </span>
                      </div>
                      <p className="text-xs text-ink-muted">
                        Pazaryeri siparişleri, canlı stok ve ayrı döviz kasaları
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-brand-sky">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Stok Senkron</span>
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-brand-amber/20 bg-[#0D1320] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-ink-muted">
                        Yurt İçi Kasa
                      </span>
                      <span className="rounded bg-brand-amber/15 px-1.5 py-0.5 text-[10px] font-bold text-brand-amber">
                        TL
                      </span>
                    </div>
                    <div className="mt-2 font-display text-sm font-bold text-ink">
                      Ayrı Tahsilat &amp; Cari Akışı
                    </div>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Trendyol · ÇiçekSepeti · Web
                    </p>
                  </div>

                  <div className="rounded-xl border border-brand-sky/20 bg-[#0D1320] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-ink-muted">
                        İhracat Kasa
                      </span>
                      <span className="rounded bg-brand-sky/15 px-1.5 py-0.5 text-[10px] font-bold text-brand-sky">
                        USD
                      </span>
                    </div>
                    <div className="mt-2 font-display text-sm font-bold text-ink">
                      Bağımsız Döviz Dengesi
                    </div>
                    <p className="mt-1 text-[11px] text-ink-muted">
                      Amazon · Yurt Dışı Bayi
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-indigo/12 text-brand-teal">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-medium text-ink-secondary sm:text-[13px]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

