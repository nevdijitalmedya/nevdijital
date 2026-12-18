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
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      {/* Subtle Dot-Matrix & Radial Blue-Gray Architectural Wash */}
      <div
        aria-hidden="true"
        className="dot-matrix-light pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_15%,rgba(28,139,242,0.06),transparent_65%),radial-gradient(ellipse_60%_50%_at_20%_85%,rgba(16,185,129,0.045),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.11em] text-[#0F172A] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#1C8BF2]" />
              <span>DİJİTAL DÖNÜŞÜM • ÖZEL YAZILIM • AKILLI OTOMASYON</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.85rem] xl:text-[3.15rem]"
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
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg"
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
                delay: 0.18,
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
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
              >
                <span>Ürünlerimizi İnceleyin</span>
                <ArrowDown className="h-4 w-4 text-[#475569]" />
              </Link>
            </motion.div>
          </div>

          {/* Right Simplified Panel: 3 Compact White Cards, strictly 3 items each */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto max-w-xl space-y-3.5"
            >
              {PRODUCT_SUMMARIES.map((product) => (
                <Link
                  key={product.id}
                  href={product.href}
                  className="surface-card group block rounded-2xl p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {/* 1) Left: Monogram Icon + Product Name + Short Subtitle */}
                    <div className="flex items-center gap-3.5">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border"
                        style={{
                          backgroundColor: product.softBgColor,
                          borderColor: product.softBorderColor,
                        }}
                      >
                        <BrandImage
                          src={product.iconSrc}
                          alt={`${product.name} ikonu`}
                          width={28}
                          height={28}
                          className="h-7 w-7 object-contain"
                          fallbackNode={
                            <span
                              className="font-display text-sm font-extrabold"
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
                        <p className="text-xs font-medium text-[#475569]">
                          {product.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* 2) Right: Single Positive Status Badge */}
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

                  {/* 3) Bottom: Single-Line Clear Business Benefit */}
                  <p className="mt-3.5 border-t border-[#E2E8F0] pt-3 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {product.heroBenefit}
                  </p>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#1C8BF2] shadow-2xs ring-1 ring-[#E2E8F0]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-xs font-semibold text-[#0F172A] sm:text-[13px]">
                {label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
