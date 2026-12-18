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
      className="scroll-mt-24 border-b border-[#CBD5E1] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl lg:text-4xl">
            İşletmeniz İçin Geliştirdiğimiz Ürünlerimiz
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRODUCT_SUMMARIES.map((product) => (
            <StaggerItem key={product.id} className="min-w-0">
              <article className="toned-card group relative flex h-full flex-col overflow-hidden rounded-2xl">
                {/* Top Color Bar */}
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full"
                  style={{ backgroundColor: product.accentColor }}
                />

                {/* Product Screenshot */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#CBD5E1] bg-[#E2E8F0]">
                  <img
                    src={product.cardImage}
                    alt={product.cardImageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {/* Real Horizontal Product Logo */}
                  <div className="flex min-h-[52px] items-center rounded-xl border border-[#CBD5E1]/70 bg-white px-3.5 py-2">
                    <BrandImage
                      src={product.logoSrc}
                      alt={`${product.name} — ${product.subtitle}`}
                      width={230}
                      height={52}
                      className="h-10 w-auto max-w-[215px] object-contain"
                      fallbackNode={
                        <span className="font-display text-lg font-extrabold text-[#0F172A]">
                          {product.name}
                        </span>
                      }
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                    {product.summary}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#CBD5E1] pt-4">
                    {product.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                          style={{
                            backgroundColor: product.softBgColor,
                            borderColor: product.softBorderColor,
                            color: product.accentTextColor,
                          }}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-1">
                    <Link
                      href={product.href}
                      className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#0F172A] bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B]"
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
