"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Handshake,
  Megaphone,
  Rocket,
  ShoppingBag,
} from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

interface SectorItem {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  summary: string;
  highlights: string[];
  recommendedProducts: { name: string; href: string; color: string }[];
}

const SECTORS: SectorItem[] = [
  {
    id: "uretim",
    label: "Üretim, Fabrika & İhracat",
    shortLabel: "Üretim & İhracat",
    icon: Factory,
    accent: "#14B8A6",
    summary:
      "İhracat ve üretim bandı öncesi NevOasis risk testi, bayi sipariş portalları ve muhasebe/stok programlarıyla tam entegrasyon.",
    highlights: [
      "Yeni pazar veya yeni ürün yatırımı öncesi 1–2 iş gününde risk doğrulaması",
      "Bayileriniz için 7/24 açık, dinamik fiyat ve iskonto tanımlı sipariş ekranları",
      "Mevcut muhasebe ve depo programlarınızla çift yönlü, hatasız veri akışı",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#14B8A6" },
      {
        name: "İş Yönetim Kokpiti",
        href: "/urunler/is-yonetim-kokpiti",
        color: "#F59E0B",
      },
    ],
  },
  {
    id: "eticaret",
    label: "E-Ticaret, Perakende & Markalar",
    shortLabel: "E-Ticaret & Markalar",
    icon: ShoppingBag,
    accent: "#F59E0B",
    summary:
      "NevPilot ile aksamayan içerik ve mesaj yönetimi; İş Yönetim Kokpiti ile pazaryeri, canlı stok ve çift kasa kontrolü.",
    highlights: [
      "Trendyol, ÇiçekSepeti, Amazon ve kendi sitenizde anlık otomatik stok düşümü",
      "Yurt içi TL ve yurt dışı USD kasa dengesinin birbirine karışmadan takibi",
      "Marka dilinize sadık düzenli sosyal medya, SEO içeriği ve tek gelen kutusu",
    ],
    recommendedProducts: [
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#6366F1" },
      {
        name: "İş Yönetim Kokpiti",
        href: "/urunler/is-yonetim-kokpiti",
        color: "#F59E0B",
      },
    ],
  },
  {
    id: "ajanslar",
    label: "Ajanslar & Pazarlama Ekipleri",
    shortLabel: "Ajanslar & Pazarlama",
    icon: Megaphone,
    accent: "#6366F1",
    summary:
      "NevPilot ajans bayiliği ile şifresiz müşteri onay akışı ve NevOasis ile müşteri reklam bütçelerini koruyan ön analiz gücü.",
    highlights: [
      "Müşteri şifrelerine ihtiyaç duymadan mobilden tek tıkla içerik onay süreci",
      "Kampanya yayına alınmadan önce reklam bütçesini koruyan ön risk testi",
      "Çoklu marka yönetiminde sıfır dil kayması sağlayan yasaklı kelime kalkanı",
    ],
    recommendedProducts: [
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#6366F1" },
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#14B8A6" },
    ],
  },
  {
    id: "startuplar",
    label: "Startuplar & Ar-Ge Merkezleri",
    shortLabel: "Startuplar & Ar-Ge",
    icon: Rocket,
    accent: "#38BDF8",
    summary:
      "Büyük yatırımlara girmeden önce ürün-pazar uyumunu günler içinde doğrulama ve ölçeklenebilir, güvenli yazılım altyapısı.",
    highlights: [
      "Yüksek geliştirme maliyetine girmeden önce senaryo ve fiyatlandırma doğrulaması",
      "Büyüyen iş modeline ayak uyduran esnek, KVKK uyumlu özel yazılım mimarisi",
      "Yatırımcı sunumları için net, ölçülebilir doğrulama ve aksiyon çıktıları",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#14B8A6" },
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#6366F1" },
    ],
  },
];

export function SectorsAndPartnershipsSection() {
  const [activeId, setActiveId] = useState<string>(SECTORS[0].id);
  const activeSector =
    SECTORS.find((sector) => sector.id === activeId) ?? SECTORS[0];
  const ActiveIcon = activeSector.icon;

  return (
    <section
      id="sektorler"
      className="scroll-mt-24 border-b border-white/[0.06] bg-base py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-brand-indigo uppercase">
            SEKTÖRLER VE STRATEJİK ORTAKLIKLAR
          </p>
          <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl lg:text-4xl">
            Her Sektörün İşleyişine Uygun Hazır Çözümler.
          </h2>
        </Reveal>

        {/* Interactive Sector Tabs */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Sektör çözümleri"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              const isSelected = sector.id === activeSector.id;
              return (
                <button
                  key={sector.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`sector-panel-${sector.id}`}
                  onClick={() => setActiveId(sector.id)}
                  className={`relative flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                    isSelected
                      ? "border-white/[0.2] bg-[#161F31] text-ink shadow-lg shadow-black/30"
                      : "border-white/[0.07] bg-white/[0.02] text-ink-secondary hover:border-white/[0.14] hover:bg-white/[0.04] hover:text-ink"
                  }`}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: isSelected
                        ? `${sector.accent}22`
                        : "rgba(255,255,255,0.04)",
                      color: isSelected ? sector.accent : "#94A3B8",
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 leading-snug">{sector.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`sector-panel-${activeSector.id}`}
            role="tabpanel"
            className="mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141C2B] p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSector.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
              >
                <div className="min-w-0 lg:col-span-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs font-medium text-ink-secondary">
                    <ActiveIcon
                      className="h-3.5 w-3.5"
                    />
                    <span>{activeSector.label}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-ink sm:text-2xl">
                    {activeSector.summary}
                  </h3>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-medium text-ink-muted">
                      Öne Çıkan Ürünler:
                    </span>
                    {activeSector.recommendedProducts.map((prod) => (
                      <Link
                        key={prod.href}
                        href={prod.href}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/[0.1] bg-[#0D1320] px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-white/[0.22]"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: prod.color }}
                        />
                        <span>{prod.name}</span>
                        <ArrowRight className="h-3 w-3 text-ink-muted" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-6">
                  <div className="rounded-xl border border-white/[0.07] bg-[#0D1320] p-5 sm:p-6">
                    <p className="text-xs font-semibold tracking-[0.1em] text-ink-muted uppercase">
                      Sektöre Özel Kazanımlar
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {activeSector.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: activeSector.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Corporate Partnerships Highlighted Glassmorphic Banner */}
        <Reveal delay={0.1} className="mt-12">
          <div
            id="is-birlikleri"
            className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#161F33] via-[#131B2C] to-[#0E1726] p-7 shadow-2xl shadow-black/40 sm:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-teal/[0.14] blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-indigo/[0.14] blur-[90px]"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-teal/30 bg-brand-teal/12 px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-brand-teal uppercase">
                  <Handshake className="h-3.5 w-3.5" />
                  <span>KURUMSAL İŞ BİRLİĞİ PROGRAMI</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  STK&apos;lar, İhracatçı Birlikleri, Teknoparklar ve Yatırım
                  Fonları İçin Ortak Simülasyon Merkezi
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  Sabit yazılım veya teknik ekip maliyeti üstlenmeden üyelerinize
                  kendi logonuzla ihracat ve pazar doğrulama hizmeti sunun, ortak
                  merkez kurun veya kuluçka gruplarınızı toplu test edin.
                  Protokol öncesi seçeceğiniz 1 üye firmanız veya 1 girişiminiz
                  için 1–2 iş gününde ücretsiz örnek simülasyon hazırlıyoruz.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
                <div className="w-full rounded-2xl border border-white/[0.08] bg-[#0B101D]/80 p-4 backdrop-blur-md lg:max-w-xs">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-ink">
                    <Building2 className="h-4 w-4 text-brand-teal" />
                    <span>Protokol Öncesi Risksiz Örnek</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    1 üye firmanız veya 1 girişiminiz için 1–2 iş gününde
                    ücretsiz örnek simülasyon raporu.
                  </p>
                </div>

                <Link
                  href="#iletisim"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(
                        new CustomEvent("nev:select-topic", {
                          detail:
                            "Kurumsal İş Birliği — Dernek, İhracatçı Birliği, Teknopark, Fon",
                        })
                      );
                    }
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-teal px-5 py-3.5 text-sm font-semibold text-[#061216] shadow-lg shadow-brand-teal/20 transition-all hover:bg-[#1FD0BC] lg:w-auto"
                >
                  <span>Kurumsal İş Birliği Görüşmesi Planlayın</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

