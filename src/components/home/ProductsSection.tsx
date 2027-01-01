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
      className="scroll-mt-24 bg-white py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-[#161D27] [text-wrap:balance] sm:text-3xl lg:text-4xl">
            Canlı Büyüme ve Entegrasyon Sistemlerimiz
          </h2>
          <p
            className="mt-2 text-sm text-slate-500"
            style={{ color: "#64748B" }}
          >
            İhtiyacınıza göre tek başına veya birbirine bağlı olarak devreye
            alınabilen altyapılarımız.
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRODUCT_SUMMARIES.map((product) => (
            <StaggerItem key={product.id} className="min-w-0">
              <article className="surface-card group relative flex h-full flex-col overflow-hidden rounded-2xl">
                {/* Top 3px Brand Accent */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full"
                  style={{ backgroundColor: product.accentColor }}
                />

                {/* Product Screenshot */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                  <img
                    src={product.cardImage}
                    alt={product.cardImageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {/* Horizontal Product Logo directly on clean white surface */}
                  <div className="flex min-h-[60px] items-center">
                    <BrandImage
                      src={product.logoSrc}
                      alt={`${product.name} — ${product.subtitle}`}
                      width={230}
                      height={60}
                      className="h-auto w-[225px] max-w-full object-contain object-left"
                      fallbackNode={
                        <span className="font-display text-lg font-bold text-[#161D27]">
                          {product.name}
                        </span>
                      }
                    />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {product.summary}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-200 pt-4">
                    {product.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[#161D27]"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F4F6F9]"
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
                      className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#161D27] transition-colors hover:border-[#161D27] hover:bg-[#161D27] hover:text-white"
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
