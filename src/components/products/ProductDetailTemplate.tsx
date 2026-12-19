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

export function ProductDetailTemplate({ config }: { config: ProductPageConfig }) {
  const otherProducts = PRODUCT_SUMMARIES.filter((p) => p.id !== config.id);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FB] text-[#181D24]">
      <Navbar />

      <main className="flex-1">
        {/* Product Hero */}
        <section className="relative overflow-hidden border-b border-[#CBD5E1] bg-[#F8F9FB] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div
            aria-hidden="true"
            className="dot-matrix-light pointer-events-none absolute inset-0"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#urunler"
              className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-[#475569] transition-colors hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Tüm Ürünlere Dön</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6">
                <div className="mb-5">
                  <BrandImage
                    src={config.logoSrc}
                    alt={`${config.name} — ${config.badge}`}
                    width={240}
                    height={56}
                    className="h-12 w-auto max-w-[240px] object-contain"
                    fallbackNode={
                      <span
                        className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.11em] uppercase"
                        style={{
                          borderColor: config.softBorderColor,
                          backgroundColor: config.softBgColor,
                          color: config.accentTextColor,
                        }}
                      >
                        {config.badge}
                      </span>
                    }
                  />
                </div>

                <h1 className="font-display text-3xl leading-[1.12] font-extrabold text-[#0F172A] sm:text-4xl lg:text-5xl">
                  {config.name}:{" "}
                  <span style={{ color: config.accentTextColor }}>
                    {config.headline}
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
                  {config.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="#iletisim"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#1C8BF2] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1474CF]"
                  >
                    <span>Ücretsiz Canlı Demo Planlayın</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="#ozellikler"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#1E242B] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#181D24] transition-colors hover:bg-[#ECEFF4]"
                  >
                    <span>Özellikleri İncele</span>
                  </Link>
                </div>
              </div>

              {/* Clean Toned Product Preview Card */}
              <div className="min-w-0 lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-[#CBD5E1] bg-[#EEF2F6] p-6 shadow-sm sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: config.accentColor }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                    <div>
                      <p className="font-display text-base font-bold text-[#0F172A]">
                        {config.previewTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {config.previewSubtitle}
                      </p>
                    </div>
                    <span
                      className="rounded-full border px-3 py-1 text-[11px] font-semibold"
                      style={{
                        backgroundColor: config.softBgColor,
                        borderColor: config.softBorderColor,
                        color: config.accentTextColor,
                      }}
                    >
                      Canlı Altyapı
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {config.previewMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-[#E2E8F0] bg-white p-4"
                      >
                        <p className="text-[11px] font-medium text-[#475569]">
                          {metric.label}
                        </p>
                        <p
                          className="mt-2 font-display text-base font-bold"
                          style={{ color: config.accentTextColor }}
                        >
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                          {metric.note}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4">
                    {config.previewTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-medium text-[#0F172A]"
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
          className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p
                className="text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: config.accentTextColor }}
              >
                TEMEL YETENEKLER
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                {config.featuresHeading}
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {config.features.map((feature) => (
                <StaggerItem key={feature.title} className="min-w-0">
                  <div className="toned-card flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: config.accentTextColor }}
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#0F172A]">
                          {feature.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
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
        <section className="border-b border-[#E2E8F0] bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <Reveal>
                  <p
                    className="text-xs font-semibold tracking-[0.14em] uppercase"
                    style={{ color: config.accentTextColor }}
                  >
                    NASIL İLERLİYOR?
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                    {config.stepsHeading}
                  </h2>
                </Reveal>

                <div className="mt-8 space-y-4">
                  {config.steps.map((item) => (
                    <div
                      key={item.step}
                      className="toned-card flex items-start gap-4 rounded-2xl p-5"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-display text-xs font-extrabold"
                        style={{
                          backgroundColor: config.softBgColor,
                          borderColor: config.softBorderColor,
                          color: config.accentTextColor,
                        }}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <Reveal delay={0.1}>
                  <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
                    <p
                      className="text-xs font-semibold tracking-[0.12em] uppercase"
                      style={{ color: config.accentTextColor }}
                    >
                      KİMLER İÇİN UYGUN?
                    </p>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A]">
                      {config.idealForHeading}
                    </h3>
                    <ul className="mt-6 space-y-3.5">
                      {config.idealFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#475569]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: config.accentTextColor }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 border-t border-[#E2E8F0] pt-6">
                      <p className="text-xs font-semibold tracking-[0.1em] text-[#475569] uppercase">
                        Ekosistemdeki Diğer Ürünler
                      </p>
                      <div className="mt-3 space-y-2">
                        {otherProducts.map((other) => (
                          <Link
                            key={other.id}
                            href={other.href}
                            className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F172A]"
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: other.accentColor }}
                              />
                              <span>{other.name}</span>
                            </span>
                            <ArrowRight className="h-4 w-4 text-[#475569]" />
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
