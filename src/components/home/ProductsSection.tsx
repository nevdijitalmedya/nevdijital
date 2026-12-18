"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { PRODUCT_SUMMARIES } from "@/data/site";

export function ProductsSection() {
  return (
    <section
      id="urunler"
      className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#1C8BF2] uppercase">
            ÜRÜNLERİMİZ
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
            İşletmeniz İçin Geliştirdiğimiz 3 Kurumsal Ürün.
          </h2>
          <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#475569]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" />
            <span>
              Stratejinizi NevOasis ile doğrulayın; dijital görünürlüğünüzü
              NevPilot, tüm operasyonunuzu NevCore ile tek ekrandan yönetin.
            </span>
          </p>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRODUCT_SUMMARIES.map((product) => (
            <StaggerItem key={product.id} className="min-w-0">
              <article className="surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7">
                {/* Top Color Bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: product.accentColor }}
                />

                {/* Horizontal Product Logo */}
                <div className="flex min-h-[56px] items-center">
                  <BrandImage
                    src={product.logoSrc}
                    alt={`${product.name} — ${product.subtitle}`}
                    width={240}
                    height={56}
                    className="h-12 w-auto max-w-[220px] object-contain"
                    fallbackNode={
                      <div>
                        <span className="font-display text-2xl font-extrabold text-[#0F172A]">
                          {product.name}
                        </span>
                        <span className="block text-xs font-semibold text-[#475569]">
                          {product.subtitle}
                        </span>
                      </div>
                    }
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                  {product.summary}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-[#E2E8F0] pt-5">
                  {product.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                    >
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: product.softBgColor,
                          color: product.accentTextColor,
                        }}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-2">
                  <Link
                    href={product.href}
                    className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors group-hover:border-[#0F172A] group-hover:bg-[#0F172A] group-hover:text-white"
                  >
                    <span>{product.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
