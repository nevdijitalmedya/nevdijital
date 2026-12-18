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
  },
  {
    icon: Activity,
    label: "7/24 Kesintisiz Altyapı",
  },
  {
    icon: UserCheck,
    label: "Tek Kurumsal Muhatap",
  },
  {
    icon: Layers,
    label: "Mevcut Sistemlerle Uyum",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#CBD5E1] bg-[#F8FAFC] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Subtle Dot-Matrix, Data-Flow Lines & Soft Radial Wash */}
      <div
        aria-hidden="true"
        className="dot-matrix-light pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_75%_18%,rgba(28,139,242,0.065),transparent_65%),radial-gradient(ellipse_55%_45%_at_18%_82%,rgba(16,185,129,0.045),transparent_65%)]"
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
          stroke="#0F172A"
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
          {/* Left Copy Column (Zero eyebrow) */}
          <div className="min-w-0 lg:col-span-6">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.85rem] xl:text-[3.15rem]"
            >
              Dağınık Sistemleri Birleştirin.{" "}
              <span className="text-[#1C8BF2]">
                Riskleri Önceden Görün, Güvenle Büyüyün.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg"
            >
              Mevcut muhasebe, satış ve operasyon programlarınızı birbirine
              bağlıyor; tekrar eden işleri otomatikleştiriyor, arkasında gerçek
              teknik sorumluluk duran kurumsal yazılımlar geliştiriyoruz.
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
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E293B]"
              >
                <span>Ücretsiz Demo Planlayın</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#urunler"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-[#EEF2F6] px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#E2E8F0]"
              >
                <span>Ürünlerimizi İnceleyin</span>
                <ArrowDown className="h-4 w-4 text-[#334155]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: 3 Compact Toned Cards with Enlarged Product Icons (64-76px) */}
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
                  className="toned-card group block rounded-2xl border-l-4 p-4 sm:p-5"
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
                        <p className="font-display text-base font-bold text-[#0F172A] transition-colors group-hover:text-[#1C8BF2]">
                          {product.name}
                        </p>
                        <p className="text-xs font-medium text-[#334155]">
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

                  <p className="mt-3.5 border-t border-[#CBD5E1] pt-3 text-xs leading-relaxed text-[#334155] sm:text-sm">
                    {product.heroBenefit}
                  </p>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip: 4 Items Strictly Single-Line on Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-3 border-t border-[#CBD5E1] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-[#CBD5E1] bg-[#EEF2F6] px-4 py-3 shadow-2xs"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white">
                <Icon className="h-4 w-4" />
              </span>
              <span className="whitespace-nowrap text-xs font-semibold text-[#0F172A] sm:text-[13px]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
