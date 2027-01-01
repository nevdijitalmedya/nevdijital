"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, ArrowRight, Database, Lock, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  { icon: Lock, label: "KVKK Uyumlu", color: "#10B981" },
  { icon: ShieldCheck, label: "Yerli & Kapalı Devre Altyapı", color: "#38BDF8" },
  { icon: Activity, label: "Canlı Takip", color: "#F59E0B" },
  { icon: Database, label: "Yüksek Veri Güvenliği", color: "#10B981" },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[84vh] items-center overflow-hidden bg-gradient-to-br from-[#161D27] via-[#1B2432] to-[#212C3B] py-14 sm:py-16 lg:py-20">
      {/* Organic Wavy Background Layers & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_18%_25%,rgba(245,158,11,0.08),transparent_65%),radial-gradient(ellipse_60%_55%_at_82%_28%,rgba(28,139,242,0.1),transparent_65%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 800"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-80 560C220 440 480 620 820 480C1120 355 1290 430 1520 260L1520 840L-80 840Z"
          fill="#1C8BF2"
          fillOpacity="0.06"
        />
        <path
          d="M-80 650C260 540 560 690 920 550C1200 440 1350 490 1520 360L1520 840L-80 840Z"
          fill="#F59E0B"
          fillOpacity="0.05"
        />
        <path
          d="M-40 490C310 380 580 520 920 390C1180 290 1340 340 1500 200"
          stroke="#38BDF8"
          strokeOpacity="0.16"
          strokeWidth="1.4"
        />
        <path
          d="M-40 590C340 490 610 610 960 480C1220 385 1370 430 1520 300"
          stroke="#F59E0B"
          strokeOpacity="0.14"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl font-semibold leading-[1.18] tracking-[-0.02em] text-white [text-wrap:balance] lg:text-[40px]"
            >
              Reklam ve Pazarlama Verimliliğinizi Canlı Veriyle Yönetin,{" "}
              <span className="text-[#F59E0B]">Dağınık Sistemlerinizi</span>{" "}
              <span className="text-[#38BDF8]">Tek Merkezde Birleştirin.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              Harcama yapmadan önce pazar tepkisini ve dijital varlıklarınızı
              gerçek verilerle analiz ediyor; reklam bütçenizi planlayıp
              kampanyalarınızı yüksek verimlilikle yönetiyor, mevcut sistem ve
              kanallarınızı değiştirmeden tek kapalı devre merkezde topluyoruz.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="#iletisim"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#FBBF24]"
              >
                <span>Ücretsiz Ön İnceleme Talep Edin</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#donusum"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#161D27] transition-colors hover:bg-slate-100"
              >
                Çalışma Modelimizi İnceleyin
              </Link>
            </motion.div>

            {/* Unboxed Trust Row: Single Row on Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.22,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-[11.5px] font-medium text-slate-200 lg:flex-nowrap xl:text-xs"
            >
              {TRUST_ITEMS.map(({ icon: Icon, label, color }) => (
                <span
                  key={label}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" style={{ color }} />
                  <span>{label}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Transparent Ecosystem Visual */}
          <div className="min-w-0 border-0 bg-transparent shadow-none lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex items-center justify-center border-0 bg-transparent shadow-none"
            >
              <img
                src="/images/nev_ana_sayfa_imaj_yeni.png"
                alt="NEV Dijital Kapalı Devre Merkez — NevOasis, NevPilot ve NevCore ekosistemi"
                width={2304}
                height={1728}
                loading="eager"
                className="block h-auto w-auto max-w-full object-contain"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
