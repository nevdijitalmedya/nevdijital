import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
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
  tone?: "primary" | "secondary";
}

export interface ProductPageConfig {
  id: "nevoasis" | "nevpilot" | "is-yonetim-kokpiti";
  badge: string;
  name: string;
  headline: string;
  subtitle: string;
  primaryColor: string;
  secondaryColor: string;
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
    <div className="flex min-h-screen flex-col bg-base text-ink">
      <Navbar />

      <main className="flex-1">
        {/* Product Hero */}
        <section className="relative overflow-hidden border-b border-white/[0.06] bg-base pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 enterprise-grid-bg opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[380px] rounded-full blur-[120px]"
            style={{ backgroundColor: `${config.primaryColor}1E` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-10 h-[320px] w-[320px] rounded-full blur-[120px]"
            style={{ backgroundColor: `${config.secondaryColor}14` }}
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#urunler"
              className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Tüm Ürünlere Dön</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.11em] uppercase"
                  style={{
                    borderColor: `${config.primaryColor}40`,
                    backgroundColor: `${config.primaryColor}16`,
                    color: config.primaryColor,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: config.primaryColor }}
                  />
                  <span>{config.badge}</span>
                </span>

                <h1 className="mt-5 font-display text-3xl leading-[1.12] font-extrabold text-ink sm:text-4xl lg:text-5xl">
                  {config.name}:{" "}
                  <span style={{ color: config.primaryColor }}>
                    {config.headline}
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {config.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="#iletisim"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-semibold text-white shadow-xl transition-all hover:opacity-95"
                    style={{
                      backgroundColor: config.primaryColor,
                      color:
                        config.id === "is-yonetim-kokpiti" ||
                        config.id === "nevoasis"
                          ? "#071018"
                          : "#FFFFFF",
                    }}
                  >
                    <span>Ücretsiz Canlı Demo Planlayın</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="#ozellikler"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-white/[0.07]"
                  >
                    <span>Özellikleri İncele</span>
                  </Link>
                </div>
              </div>

              {/* Coded Product UI Preview Card */}
              <div className="min-w-0 lg:col-span-6">
                <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#141C2B] p-6 shadow-2xl shadow-black/50 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, ${config.primaryColor}, ${config.secondaryColor})`,
                    }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                    <div>
                      <p className="font-display text-base font-bold text-ink">
                        {config.previewTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {config.previewSubtitle}
                      </p>
                    </div>
                    <span
                      className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                      style={{
                        backgroundColor: `${config.primaryColor}1A`,
                        color: config.primaryColor,
                      }}
                    >
                      Canlı Altyapı
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {config.previewMetrics.map((metric) => {
                      const accent =
                        metric.tone === "secondary"
                          ? config.secondaryColor
                          : config.primaryColor;
                      return (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-white/[0.07] bg-[#0D1320] p-4"
                        >
                          <p className="text-[11px] font-medium text-ink-muted">
                            {metric.label}
                          </p>
                          <p
                            className="mt-2 font-display text-base font-bold"
                            style={{ color: accent }}
                          >
                            {metric.value}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                            {metric.note}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                    {config.previewTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-ink-secondary"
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
          className="scroll-mt-24 border-b border-white/[0.06] bg-[#0C111D] py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="max-w-3xl">
              <p
                className="text-xs font-semibold tracking-[0.14em] uppercase"
                style={{ color: config.primaryColor }}
              >
                TEMEL YETENEKLER
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                {config.featuresHeading}
              </h2>
            </Reveal>

            <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {config.features.map((feature) => (
                <StaggerItem key={feature.title} className="min-w-0">
                  <div className="enterprise-card flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{ color: config.primaryColor }}
                      />
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {feature.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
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
        <section className="border-b border-white/[0.06] bg-base py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <Reveal>
                  <p
                    className="text-xs font-semibold tracking-[0.14em] uppercase"
                    style={{ color: config.secondaryColor }}
                  >
                    NASIL İLERLİYOR?
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                    {config.stepsHeading}
                  </h2>
                </Reveal>

                <div className="mt-8 space-y-4">
                  {config.steps.map((item) => (
                    <div
                      key={item.step}
                      className="enterprise-card flex items-start gap-4 rounded-2xl p-5"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold"
                        style={{
                          backgroundColor: `${config.primaryColor}1A`,
                          color: config.primaryColor,
                        }}
                      >
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <Reveal delay={0.1}>
                  <div className="rounded-3xl border border-white/[0.1] bg-[#141C2B] p-6 sm:p-8">
                    <p
                      className="text-xs font-semibold tracking-[0.12em] uppercase"
                      style={{ color: config.primaryColor }}
                    >
                      KİMLER İÇİN UYGUN?
                    </p>
                    <h3 className="mt-3 font-display text-xl font-bold text-ink">
                      {config.idealForHeading}
                    </h3>
                    <ul className="mt-6 space-y-3.5">
                      {config.idealFor.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: config.secondaryColor }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 border-t border-white/[0.08] pt-6">
                      <p className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                        Ekosistemdeki Diğer Ürünler
                      </p>
                      <div className="mt-3 space-y-2">
                        {otherProducts.map((other) => (
                          <Link
                            key={other.id}
                            href={other.href}
                            className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0D1320] px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-white/[0.18]"
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: other.primaryColor }}
                              />
                              <span>{other.name}</span>
                            </span>
                            <ArrowRight className="h-4 w-4 text-ink-muted" />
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

