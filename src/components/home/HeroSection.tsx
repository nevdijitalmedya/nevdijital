"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Layers,
  Lock,
  UserCheck,
} from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { PRODUCT_SUMMARIES } from "@/data/site";

const TRUST_BADGES = [
  {
    icon: Lock,
    label: "KVKK & Kapalı Devre",
    iconColor: "#10B981",
  },
  {
    icon: Activity,
    label: "7/24 Kesintisiz Altyapı",
    iconColor: "#38BDF8",
  },
  {
    icon: UserCheck,
    label: "Tek Kurumsal Muhatap",
    iconColor: "#F59E0B",
  },
  {
    icon: Layers,
    label: "Mevcut Programlarla Tam Uyum",
    iconColor: "#38BDF8",
  },
];

const PRODUCT_TITLE_COLORS: Record<string, string> = {
  nevoasis: "#F59E0B",
  nevpilot: "#38BDF8",
  nevcore: "#10B981",
};

const PRODUCT_BADGE_STYLES: Record<string, string> = {
  nevoasis: "bg-[#F59E0B] text-[#111827] border-transparent font-semibold",
  nevpilot: "bg-[#1C8BF2]/20 text-[#38BDF8] border-[#38BDF8]/30 font-semibold",
  nevcore: "bg-[#10B981]/20 text-[#34D399] border-[#10B981]/30 font-semibold",
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#161B22] pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      {/* Subtle Dot-Matrix & Oasis Amber / Pilot Blue Radial Light Wash */}
      <div
        aria-hidden="true"
        className="dot-matrix-dark pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_16%_20%,rgba(245,158,11,0.06),transparent_65%),radial-gradient(ellipse_65%_55%_at_84%_24%,rgba(28,139,242,0.06),transparent_65%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-60 520C280 420 520 260 880 300C1140 328 1310 210 1500 140"
          stroke="#FFFFFF"
          strokeWidth="1.2"
        />
        <path
          d="M-40 620C340 500 620 380 960 420C1210 448 1360 350 1520 290"
          stroke="#38BDF8"
          strokeWidth="1.1"
          strokeDasharray="6 8"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] xl:text-[3.05rem]"
            >
              Mevcut Sistemlerinizi Tek Merkezde Birleştirin.{" "}
              <span className="text-[#F59E0B]">Onay Sizde,</span>{" "}
              <span className="text-[#38BDF8]">İş Yükü Sistemde.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg"
            >
              Programlarınızı değiştirmeden birbirine bağlıyoruz. Tekrar eden
              işleri güvenli otomasyonlara devrediyor, harcama öncesi
              kararlarınızı test ediyor ve{" "}
              <strong className="font-semibold text-white">
                7/24 canlı destek sunan yazılımlar kuruyoruz.
              </strong>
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
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#FBBF24]"
              >
                <span>Ücretsiz Canlı Demo Alın</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#urunler"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[#222832] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B] hover:bg-[#252C37]"
              >
                <span>Ürünlerimizi İnceleyin</span>
                <ArrowDown className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: 3 Compact Matte Product Cards */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto max-w-xl space-y-3.5"
            >
              {PRODUCT_SUMMARIES.map((product) => (
                <Link
                  key={product.id}
                  href={product.href}
                  style={{ borderLeftColor: product.accentColor }}
                  className="matte-card group block rounded-2xl border-l-[3px] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-1.5 shadow-xs">
                        <BrandImage
                          src={product.iconSrc}
                          alt={`${product.name} ikonu`}
                          width={64}
                          height={64}
                          className="h-full w-full object-contain"
                          fallbackNode={
                            <span
                              className="font-display text-base font-extrabold"
                              style={{ color: product.accentTextColor }}
                            >
                              {product.monogram}
                            </span>
                          }
                        />
                      </span>
                      <div>
                        <p
                          className="font-display text-base font-bold"
                          style={{ color: PRODUCT_TITLE_COLORS[product.id] }}
                        >
                          {product.name}
                        </p>
                        <p className="text-xs font-medium text-[#E2E8F0]">
                          {product.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs whitespace-nowrap ${PRODUCT_BADGE_STYLES[product.id]}`}
                    >
                      <span>{product.heroBadge}</span>
                    </span>
                  </div>

                  <p className="mt-3.5 border-t border-white/[0.08] pt-3 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                    {product.heroBenefit}
                  </p>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip: 4 Items Single-Line on Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-3 border-t border-white/10 pt-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {TRUST_BADGES.map(({ icon: Icon, label, iconColor }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#222832] px-3.5 py-2.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#181D24]">
                <Icon className="h-4 w-4" style={{ color: iconColor }} />
              </span>
              <span className="whitespace-nowrap text-xs font-semibold text-white">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
