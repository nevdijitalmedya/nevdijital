"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY_CONTACT, NAV_LINKS, PRODUCT_SUMMARIES } from "@/data/site";

export function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[#CBD5E1] transition-all duration-200 ${
        scrolled
          ? "bg-[#E6E9EF]/95 shadow-sm backdrop-blur-xl"
          : "bg-[#E6E9EF]"
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="NEV Dijital Ana Sayfa"
          className="rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandLogo variant="light" showSubtitle />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Ana gezinme"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href={NAV_LINKS[0].href}
            className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#1E242B] transition-colors hover:bg-black/[0.04] hover:text-[#1C8BF2]"
          >
            {NAV_LINKS[0].label}
          </Link>

          {/* Products Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#1E242B] transition-colors hover:bg-black/[0.04] hover:text-[#1C8BF2]"
            >
              Ürünlerimiz
              <ChevronDown
                className={`h-4 w-4 text-[#47515E] transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-[#1C8BF2]" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-2"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#F8F9FB] p-2 shadow-xl shadow-slate-900/10">
                    <div className="px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#47515E] uppercase">
                      Kurumsal Yazılım Ürünlerimiz
                    </div>
                    <div className="space-y-1">
                      {PRODUCT_SUMMARIES.map((product) => (
                        <Link
                          key={product.id}
                          href={product.href}
                          onClick={() => setDropdownOpen(false)}
                          className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-[#ECEFF4]"
                        >
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#CBD5E1] bg-white p-1">
                            <BrandImage
                              src={product.iconSrc}
                              alt={`${product.name} ikonu`}
                              width={32}
                              height={32}
                              className="h-full w-full object-contain"
                              fallbackNode={
                                <span
                                  className="font-display text-xs font-extrabold"
                                  style={{ color: product.accentTextColor }}
                                >
                                  {product.monogram}
                                </span>
                              }
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-2">
                              <span className="font-display text-sm font-bold text-[#181D24]">
                                {product.name}
                              </span>
                              <span
                                className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold whitespace-nowrap"
                                style={{
                                  backgroundColor: product.softBgColor,
                                  color: product.accentTextColor,
                                }}
                              >
                                {product.subtitle}
                              </span>
                            </span>
                            <span className="mt-1 block text-xs leading-relaxed text-[#47515E]">
                              {product.navDescription}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-1 border-t border-[#CBD5E1] px-3 pt-2 pb-1.5">
                      <Link
                        href="/#urunler"
                        onClick={() => setDropdownOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#181D24] transition-colors hover:text-[#1C8BF2]"
                      >
                        Tüm ürünleri karşılaştırın
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-[#1E242B] transition-colors hover:bg-black/[0.04] hover:text-[#1C8BF2]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop WhatsApp + CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={COMPANY_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-[#F8F9FB] px-3.5 py-2 text-sm font-semibold text-[#1E242B] transition-colors hover:border-[#16A34A] hover:bg-white lg:inline-flex"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="#16A34A"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
            </svg>
            <span>WhatsApp İletişim</span>
          </a>

          <Link
            href="/#iletisim"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#1C8BF2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1474CF] sm:inline-flex"
          >
            <span>Ücretsiz Canlı Demo</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBD5E1] bg-[#F8F9FB] text-[#181D24] transition-colors hover:bg-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#CBD5E1] bg-[#E6E9EF] lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
              <Link
                href={NAV_LINKS[0].href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#181D24] hover:bg-white/60"
              >
                {NAV_LINKS[0].label}
              </Link>

              <div className="rounded-xl border border-[#CBD5E1] bg-[#F8F9FB] p-2">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((p) => !p)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm font-bold text-[#181D24]"
                >
                  <span>Ürünlerimiz</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#47515E] transition-transform ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileProductsOpen && (
                  <div className="mt-1.5 space-y-1">
                    {PRODUCT_SUMMARIES.map((product) => (
                      <Link
                        key={product.id}
                        href={product.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-start gap-3 rounded-lg bg-white p-2.5 transition-colors hover:bg-[#ECEFF4]"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white p-1">
                          <BrandImage
                            src={product.iconSrc}
                            alt={`${product.name} ikonu`}
                            width={28}
                            height={28}
                            className="h-full w-full object-contain"
                            fallbackNode={
                              <span
                                className="font-display text-xs font-extrabold"
                                style={{ color: product.accentTextColor }}
                              >
                                {product.monogram}
                              </span>
                            }
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-[#181D24]">
                            {product.name}
                          </span>
                          <span className="block text-xs text-[#47515E]">
                            {product.subtitle}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {NAV_LINKS.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#181D24] hover:bg-white/60"
                >
                  {item.label}
                </Link>
              ))}

              <a
                href={COMPANY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8F9FB] px-3.5 py-2.5 text-sm font-semibold text-[#1E242B]"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#16A34A"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
                </svg>
                <span>WhatsApp İletişim</span>
              </a>

              <div className="pt-1">
                <Link
                  href="/#iletisim"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#1C8BF2] px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>Ücretsiz Canlı Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
