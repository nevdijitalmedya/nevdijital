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
    icon: Factory,
    accent: "#10B981",
    summary:
      "Üretim ve ihracat operasyonlarınıza özel geliştirilen yazılım, entegrasyon, veri akışı ve karar destek çözümleri.",
    highlights: [
      "Muhasebe, depo ve üretim takip programlarınız arasında çift yönlü veri akışı",
      "Bayileriniz için 7/24 açık, dinamik fiyat ve iskonto tanımlı özel sipariş portalları",
      "Yeni pazar veya ürün yatırımı öncesinde karar destek ve risk doğrulama altyapısı",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
      { name: "NevCore", href: "/urunler/nevcore", color: "#10B981" },
    ],
  },
  {
    id: "eticaret",
    label: "E-Ticaret, Perakende & Markalar",
    icon: ShoppingBag,
    accent: "#F59E0B",
    summary:
      "Çok kanallı satış, canlı envanter, finansal ayrıştırma ve kesintisiz dijital iletişim için uçtan uca entegrasyon.",
    highlights: [
      "Trendyol, ÇiçekSepeti, Amazon ve kendi e-ticaret siteniz arasında anlık stok eşitlemesi",
      "Yurt içi TL ve ihracat USD kasalarının birbirine karışmadan ayrı takip edilmesi",
      "Marka dilinize sadık düzenli içerik akışı ve tek merkezden müşteri mesaj yönetimi",
    ],
    recommendedProducts: [
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#1C8BF2" },
      { name: "NevCore", href: "/urunler/nevcore", color: "#10B981" },
    ],
  },
  {
    id: "ajanslar",
    label: "Ajanslar & Pazarlama Ekipleri",
    icon: Megaphone,
    accent: "#1C8BF2",
    summary:
      "Çoklu marka yönetiminde operasyon yükünü azaltan şifresiz onay akışları ve bütçe koruyucu analiz sistemleri.",
    highlights: [
      "Müşteri şifrelerine ihtiyaç duymadan mobilden tek tıkla içerik onay süreci",
      "Kampanya yayına alınmadan önce reklam bütçesini koruyan ön analiz ve karar desteği",
      "Çoklu marka yönetiminde sıfır dil kayması sağlayan kuruma özel kural kalkanı",
    ],
    recommendedProducts: [
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#1C8BF2" },
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
    ],
  },
  {
    id: "startuplar",
    label: "Startuplar & Ar-Ge Merkezleri",
    icon: Rocket,
    accent: "#1E242B",
    summary:
      "Hızlı doğrulama, ölçeklenebilir özel yazılım mimarisi ve KVKK uyumlu kapalı devre veri altyapısı.",
    highlights: [
      "Yüksek geliştirme maliyetine girmeden önce ürün-pazar ve fiyat doğrulaması",
      "Büyüyen iş modeline ayak uyduran esnek, kuruma özel yazılım ve entegrasyon geliştirme",
      "Yatırımcı ve yönetim kurulu sunumları için net, ölçülebilir doğrulama çıktıları",
    ],
    recommendedProducts: [
      { name: "NevOasis", href: "/urunler/nevoasis", color: "#F59E0B" },
      { name: "NevPilot", href: "/urunler/nevpilot", color: "#1C8BF2" },
    ],
  },
];

const APPLICATION_SCENARIOS = [
  {
    title: "İhracatçı Üretici",
    description:
      "Yeni pazar girişi öncesi 48 saatte risk doğrulaması ve 7/24 dinamik iskontolu bayi sipariş portalı.",
    accent: "#F59E0B",
  },
  {
    title: "Çoklu Kanal E-Ticaret",
    description:
      "Pazaryeri siparişi düştüğü an otomatik stok senkronu ve birbirine karışmayan TL / USD kasa takibi.",
    accent: "#10B981",
  },
  {
    title: "Kurumsal Marka Ekibi",
    description:
      "Marka kuralları kalkanıyla telefondan tek tık onaylı çoklu kanal yayın ve gelen kutusu yönetimi.",
    accent: "#1C8BF2",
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
      className="scroll-mt-24 border-b border-[#CBD5E1] bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-[#181D24] sm:text-3xl lg:text-4xl">
            Her Sektörün İşleyişine Uygun Çözümler.
          </h2>
        </Reveal>

        {/* Interactive Sector Tabs */}
        <div className="mt-8">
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
                      ? "border-[#1E242B] bg-[#1E242B] text-white shadow-sm"
                      : "border-[#CBD5E1] bg-[#ECEFF4] text-[#181D24] hover:border-[#94A3B8]"
                  }`}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: isSelected
                        ? "rgba(255,255,255,0.12)"
                        : "#F8F9FB",
                      color: isSelected ? "#FFFFFF" : sector.accent,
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
            className="mt-5 overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#ECEFF4] p-6 shadow-sm sm:p-8"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSector.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  >
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-[#F8F9FB] px-3 py-1 text-xs font-semibold text-[#181D24]">
                      <ActiveIcon className="h-3.5 w-3.5 text-[#1C8BF2]" />
                      <span>{activeSector.label}</span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#181D24] sm:text-2xl">
                      {activeSector.summary}
                    </h3>

                    <ul className="mt-5 space-y-3">
                      {activeSector.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#47515E]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: activeSector.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#CBD5E1] pt-5">
                      <span className="text-xs font-semibold text-[#47515E]">
                        İlgili Çözümler:
                      </span>
                      {activeSector.recommendedProducts.map((prod) => (
                        <Link
                          key={prod.href}
                          href={prod.href}
                          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#CBD5E1] bg-[#F8F9FB] px-3 py-1.5 text-xs font-semibold text-[#181D24] transition-colors hover:border-[#1C8BF2] hover:text-[#1C8BF2]"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: prod.color }}
                          />
                          <span>{prod.name}</span>
                          <ArrowRight className="h-3 w-3 text-[#47515E]" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right Column: Vertical Portrait Sector Image */}
              <div className="min-w-0 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#F8F9FB] shadow-sm">
                  <img
                    src="/images/Screenshot_14.jpg"
                    alt="Kurumsal sektör çözümleri ve strateji analizi"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mini Strip: Örnek Uygulama Senaryoları */}
        <Reveal delay={0.08} className="mt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {APPLICATION_SCENARIOS.map((scenario) => (
              <div
                key={scenario.title}
                style={{ borderTopColor: scenario.accent }}
                className="toned-card rounded-2xl border-t-[3px] p-5"
              >
                <p className="font-display text-sm font-bold text-[#181D24]">
                  {scenario.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#47515E] sm:text-sm">
                  {scenario.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Strategic Dark Band #2: Kurumsal İş Birliği Kutusu (#1E242B) */}
        <Reveal delay={0.1} className="mt-10">
          <div
            id="is-birlikleri"
            className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-white/10 bg-[#1E242B] p-7 text-white shadow-xl shadow-slate-900/15 sm:p-10"
          >
            <div className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-80" />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-3.5 py-1 text-[11px] font-bold tracking-[0.1em] text-[#181D24] uppercase">
                  <Handshake className="h-3.5 w-3.5" />
                  <span>KURUMSAL İŞ BİRLİĞİ PROGRAMI</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  STK&apos;lar, İhracatçı Birlikleri ve Teknoparklar İçin Ortak
                  Simülasyon Merkezi
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  Sabit yazılım veya teknik ekip maliyeti üstlenmeden
                  üyelerinize kendi logonuzla ihracat ve pazar doğrulama hizmeti
                  sunun; ortak merkez kurun veya kuluçka gruplarınızı toplu test
                  edin. Protokol öncesi seçeceğiniz 1 üye firmanız veya
                  girişiminiz için 1–2 iş gününde ücretsiz örnek simülasyon
                  hazırlıyoruz.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
                <div className="w-full rounded-2xl border border-white/15 bg-[#2B333E] p-4 lg:max-w-xs">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-white">
                    <Building2 className="h-4 w-4 text-[#F59E0B]" />
                    <span>Protokol Öncesi Ücretsiz Örnek</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                    Seçeceğiniz 1 üye firma için 1–2 iş gününde örnek simülasyon
                    raporu.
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
                  className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-5 py-3.5 text-sm font-bold text-[#181D24] shadow-sm transition-colors hover:bg-[#D97706] lg:w-auto"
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
