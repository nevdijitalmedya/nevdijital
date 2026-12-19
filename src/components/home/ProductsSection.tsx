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
      className="scroll-mt-24 border-b border-white/10 bg-[#161B22] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
            İşletmeniz İçin Geliştirdiğimiz Ürünlerimiz
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRODUCT_SUMMARIES.map((product) => (
            <StaggerItem key={product.id} className="min-w-0">
              <article className="matte-card group relative flex h-full flex-col overflow-hidden rounded-2xl">
                {/* Top Color Accent */}
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full"
                  style={{ backgroundColor: product.accentColor }}
                />

                {/* Product Screenshot */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#181D24]">
                  <img
                    src={product.cardImage}
                    alt={product.cardImageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {/* Horizontal Product Logo on Cool-Silver Plaque */}
                  <div className="flex min-h-[52px] items-center rounded-xl bg-slate-200/95 px-3.5 py-2">
                    <BrandImage
                      src={product.logoSrc}
                      alt={`${product.name} — ${product.subtitle}`}
                      width={230}
                      height={52}
                      className="h-10 w-auto max-w-[215px] object-contain"
                      fallbackNode={
                        <span className="font-display text-lg font-extrabold text-[#111827]">
                          {product.name}
                        </span>
                      }
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                    {product.summary}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/10 pt-4">
                    {product.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#181D24]"
                          style={{ color: product.accentColor }}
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
                      className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[#181D24] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#111827]"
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
