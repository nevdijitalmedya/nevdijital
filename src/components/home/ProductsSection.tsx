"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  LayoutDashboard,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { PRODUCT_SUMMARIES } from "@/data/site";

const PRODUCT_ICON_MAP = {
  nevoasis: ShieldCheck,
  nevpilot: Sparkles,
  "is-yonetim-kokpiti": LayoutDashboard,
} as const;

export function ProductsSection() {
  return (
    <section
      id="urunler"
      className="scroll-mt-24 border-b border-white/[0.06] bg-[#0C111D] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand-teal uppercase">
            ÜRÜNLERİMİZ
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl lg:text-4xl">
            İşinizin En Kritik İhtiyaçları İçin Geliştirdiğimiz 3 Akıllı Ürün.
          </h2>
          <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-ink-secondary">
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-teal" />
            <span>
              Stratejini NevOasis ile test et; operasyonunu NevPilot ve İş
              Yönetim Kokpiti ile tek ekrandan yönet.
            </span>
          </p>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRODUCT_SUMMARIES.map((product) => {
            const Icon = PRODUCT_ICON_MAP[product.id];
            return (
              <StaggerItem key={product.id} className="min-w-0">
                <article className="enterprise-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7">
                  {/* Top Accent Hairline */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, ${product.primaryColor}, ${product.secondaryColor})`,
                    }}
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08]"
                      style={{
                        backgroundColor: `${product.primaryColor}1A`,
                        color: product.primaryColor,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{
                        backgroundColor: `${product.primaryColor}18`,
                        color: product.primaryColor,
                      }}
                    >
                      {product.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-ink">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {product.summary}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-white/[0.07] pt-5">
                    {product.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-ink-secondary"
                      >
                        <span
                          className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: `${product.secondaryColor}20`,
                            color: product.secondaryColor,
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
                      className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-white/[0.04] px-5 py-3 text-sm font-semibold text-ink transition-all group-hover:border-white/[0.22] group-hover:bg-white/[0.08]"
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        style={{ color: product.primaryColor }}
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

