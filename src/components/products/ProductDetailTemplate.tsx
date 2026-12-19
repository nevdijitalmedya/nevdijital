import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/home/ContactSection";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { PRODUCT_SUMMARIES } from "@/data/site";

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ProductStep {
  step: string;
  title: string;
  description: string;
}

export interface ProductPreviewMetric {
  label: string;
  value: string;
  note: string;
}

export interface ProductPageConfig {
  id: "nevoasis" | "nevpilot" | "nevcore";
  badge: string;
  name: string;
  headline: string;
  subtitle: string;
  logoSrc: string;
  iconSrc: string;
  accentColor: string;
  accentTextColor: string;
  softBgColor: string;
  softBorderColor: string;
  contactTopic: string;
  previewTitle: string;
  previewSubtitle: string;
  previewMetrics: ProductPreviewMetric[];
  previewTags: string[];
  featuresHeading: string;
  features: ProductFeature[];
  stepsHeading: string;
  steps: ProductStep[];
  idealForHeading: string;
  idealFor: string[];
}

const DARK_ACCENT: Record<string, string> = {
  nevoasis: "#F59E0B",
  nevpilot: "#38BDF8",
  nevcore: "#34D399",
};

export function ProductDetailTemplate({ config }: { config: ProductPageConfig }) {
  const otherProducts = PRODUCT_SUMMARIES.filter((p) => p.id !== config.id);
  const brightAccent = DARK_ACCENT[config.id] ?? "#F59E0B";

  return (
    <div className="flex min-h-screen flex-col bg-[#161B22] text-white">
      <Navbar />

      <main className="flex-1">
        {/* Product Hero */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#161B22] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div
            aria-hidden="true"
            className="dot-matrix-dark pointer-events-none absolute inset-0"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#urunler"
              className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-[#CBD5E1] transition-colors hover:text-[#F59E0B]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Tüm Ürünlere Dön</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6">
                <div className="mb-5 inline-flex items-center rounded-xl bg-slate-200/95 px-3.5 py-2">
                  <BrandImage
                    src={config.logoSrc}
                    alt={`${config.name} — ${config.badge}`}
                    width={240}
                    height={56}
                    className="h-10 w-auto max-w-[230px] object-contain"
                    fallbackNode={
                      <span className="font-display text-lg font-extrabold text-[#111827]">
                        {config.name}
                      </span>
                    }
                  />
                </div>

                <h1 className="font-display text-3xl leading-[1.12] font-extrabold text-white sm:text-4xl lg:text-5xl">
                  {config.name}:{" "}
                  <span style={{ color: brightAccent }}>{config.headline}</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                  {config.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="#iletisim"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#FBBF24]"
                  >
                    <span>Ücretsiz Canlı Demo Planlayın</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="#ozellikler"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[#222832] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B] hover:bg-[#252C37]"
                  >
                    <span>Özellikleri İncele</span>
                  </Link>
                </div>
              </div>

              {/* Matte Dark Product Preview Card */}
              <div className="min-w-0 lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#222832] p-6 shadow-xl sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: config.accentColor }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        {config.previewTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#94A3B8]">
                        {config.previewSubtitle}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-bold text-[#111827]">
                      Canlı Altyapı
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {config.previewMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-white/[0.08] bg-[#181D24] p-4"
                      >
                        <p className="text-[11px] font-medium text-[#94A3B8]">
                          {metric.label}
                        </p>
                        <p
                          className="mt-2 font-display text-base font-bold"
                          style={{ color: brightAccent }}
                        >
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                          {metric.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {config.previewTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-[#181D24] px-3 py-1 text-xs font-medium text-[#E2E8F0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section
          id="ozellikler"
          className="scroll-mt-24 border-b border-white/10 bg-[#1B2028] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p
                className="text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: brightAccent }}
              >
                TEMEL YETENEKLER
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                {config.featuresHeading}
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {config.features.map((feature) => (
                <StaggerItem key={feature.title} className="min-w-0">
                  <div className="matte-card flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: brightAccent }}
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-white">
                          {feature.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>

        {/* Workflow & Ideal Fit */}
        <section className="border-b border-white/10 bg-[#161B22] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <Reveal>
                  <p
                    className="text-xs font-semibold tracking-[0.14em] uppercase"
                    style={{ color: brightAccent }}
                  >
                    NASIL İLERLİYOR?
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {config.stepsHeading}
                  </h2>
                </Reveal>

                <div className="mt-8 space-y-4">
                  {config.steps.map((item) => (
                    <div
                      key={item.step}
                      className="matte-card flex items-start gap-4 rounded-2xl p-5"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#181D24] font-display text-xs font-extrabold"
                        style={{ color: brightAccent }}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <Reveal delay={0.1}>
                  <div className="rounded-3xl border border-white/10 bg-[#222832] p-6 sm:p-8">
                    <p
                      className="text-xs font-semibold tracking-[0.12em] uppercase"
                      style={{ color: brightAccent }}
                    >
                      KİMLER İÇİN UYGUN?
                    </p>
                    <h3 className="mt-3 font-display text-xl font-bold text-white">
                      {config.idealForHeading}
                    </h3>
                    <ul className="mt-6 space-y-3.5">
                      {config.idealFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#CBD5E1]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: brightAccent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 border-t border-white/10 pt-6">
                      <p className="text-xs font-semibold tracking-[0.1em] text-[#94A3B8] uppercase">
                        Ekosistemdeki Diğer Ürünler
                      </p>
                      <div className="mt-3 space-y-2">
                        {otherProducts.map((other) => (
                          <Link
                            key={other.id}
                            href={other.href}
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-[#181D24] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]"
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: other.accentColor }}
                              />
                              <span>{other.name}</span>
                            </span>
                            <ArrowRight className="h-4 w-4 text-[#94A3B8]" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form Pre-selected to This Product */}
        <ContactSection defaultTopic={config.contactTopic} />
      </main>

      <Footer />
    </div>
  );
}
