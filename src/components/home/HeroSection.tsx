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
    iconColor: "#F59E0B",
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
  nevoasis: "#D97706",
  nevpilot: "#1C8BF2",
  nevcore: "#059669",
};

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#CBD5E1] bg-[#F8F9FB] pt-12 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
      {/* Subtle Dot-Matrix, Data-Flow Lines & Soft Radial Wash */}
      <div
        aria-hidden="true"
        className="dot-matrix-light pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_15%_20%,rgba(245,158,11,0.065),transparent_65%),radial-gradient(ellipse_70%_60%_at_82%_22%,rgba(28,139,242,0.065),transparent_65%)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-60 520C280 420 520 260 880 300C1140 328 1310 210 1500 140"
          stroke="#1E242B"
          strokeWidth="1.5"
        />
        <path
          d="M-40 620C340 500 620 380 960 420C1210 448 1360 350 1520 290"
          stroke="#1C8BF2"
          strokeWidth="1.2"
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
              className="font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-[#1E242B] sm:text-4xl lg:text-[2.75rem] xl:text-[3.05rem]"
            >
              Mevcut Sistemlerinizi Tek Merkezde Birleştirin.{" "}
              <span className="text-[#D97706]">Onay Sizde,</span>{" "}
              <span className="text-[#1C8BF2]">İş Yükü Sistemde.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#1E242B] sm:text-lg"
            >
              Programlarınızı değiştirmeden birbirine bağlıyoruz. Tekrar eden
              işleri güvenli otomasyonlara devrediyor, harcama öncesi
              kararlarınızı test ediyor ve{" "}
              <strong className="font-semibold text-[#181D24]">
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
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1C8BF2] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1474CF]"
              >
                <span>Ücretsiz Canlı Demo Alın</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#urunler"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#1E242B] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#1E242B] transition-colors hover:border-[#D97706] hover:bg-[#FEF3C7]"
              >
                <span>Ürünlerimizi İnceleyin</span>
                <ArrowDown className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: 3 Compact Product Cards */}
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
                  className="toned-card group block rounded-2xl border-l-[3px] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#CBD5E1] bg-white p-1 shadow-2xs">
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
                        <p className="text-xs font-medium text-[#2B333E]">
                          {product.subtitle}
                        </p>
                      </div>
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap"
                      style={{
                        backgroundColor: product.softBgColor,
                        borderColor: product.softBorderColor,
                        color: product.accentTextColor,
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: product.accentColor }}
                      />
                      <span>{product.heroBadge}</span>
                    </span>
                  </div>

                  <p className="mt-3.5 border-t border-[#CBD5E1] pt-3 text-xs leading-relaxed text-[#47515E] sm:text-sm">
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
          className="mt-12 grid grid-cols-1 gap-3 border-t border-[#CBD5E1] pt-7 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4"
        >
          {TRUST_BADGES.map(({ icon: Icon, label, iconColor }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-[#CBD5E1] bg-[#ECEFF4] px-3.5 py-2.5 shadow-2xs"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1E242B]">
                <Icon className="h-4 w-4" style={{ color: iconColor }} />
              </span>
              <span className="whitespace-nowrap text-xs font-semibold text-[#181D24]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
