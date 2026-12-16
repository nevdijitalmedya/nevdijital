"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_LINKS, PRODUCT_SUMMARIES } from "@/data/site";

const PRODUCT_ICONS = {
  nevoasis: ShieldCheck,
  nevpilot: Sparkles,
  "is-yonetim-kokpiti": LayoutDashboard,
} as const;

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
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#090D16]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-[#090D16]/60 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="NEV Dijital Ana Sayfa"
          className="rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Ana gezinme"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href={NAV_LINKS[0].href}
            className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-white/[0.04] hover:text-ink"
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
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-white/[0.04] hover:text-ink"
            >
              Ürünlerimiz
              <ChevronDown
                className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-ink" : ""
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
                  className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-2"
                >
                  <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101726]/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
                    <div className="px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-ink-muted uppercase">
                      B2B Yazılım Ekosistemi
                    </div>
                    <div className="space-y-1">
                      {PRODUCT_SUMMARIES.map((product) => {
                        const Icon = PRODUCT_ICONS[product.id];
                        return (
                          <Link
                            key={product.id}
                            href={product.href}
                            onClick={() => setDropdownOpen(false)}
                            className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-white/[0.05]"
                          >
                            <span
                              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08]"
                              style={{
                                backgroundColor: `${product.primaryColor}18`,
                                color: product.primaryColor,
                              }}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center justify-between gap-2">
                                <span className="font-display text-sm font-semibold text-ink group-hover:text-white">
                                  {product.name}
                                </span>
                                <span
                                  className="rounded-full px-2 py-0.5 text-[10px] font-medium whitespace-nowrap"
                                  style={{
                                    backgroundColor: `${product.primaryColor}16`,
                                    color: product.primaryColor,
                                  }}
                                >
                                  {product.id === "nevoasis"
                                    ? "Strateji Testi"
                                    : product.id === "nevpilot"
                                      ? "Otopilot Ekip"
                                      : "Entegrasyon"}
                                </span>
                              </span>
                              <span className="mt-1 block text-xs leading-relaxed text-ink-muted">
                                {product.navDescription}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-1 border-t border-white/[0.06] px-3 pt-2 pb-1.5">
                      <Link
                        href="/#urunler"
                        onClick={() => setDropdownOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-teal transition-colors hover:text-ink"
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
              className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-ink-secondary transition-colors hover:bg-white/[0.04] hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#iletisim"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-brand-indigo px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-indigo/25 transition-all hover:bg-[#5558E8] hover:shadow-brand-indigo/40 sm:inline-flex"
          >
            <span>Ücretsiz Ön Görüşme</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-ink transition-colors hover:bg-white/[0.08] lg:hidden"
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
            className="overflow-hidden border-t border-white/[0.08] bg-[#0B101C]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
              <Link
                href={NAV_LINKS[0].href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-secondary hover:bg-white/[0.05] hover:text-ink"
              >
                {NAV_LINKS[0].label}
              </Link>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((p) => !p)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm font-semibold text-ink"
                >
                  <span>Ürünlerimiz</span>
                  <ChevronDown
                    className={`h-4 w-4 text-ink-muted transition-transform ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileProductsOpen && (
                  <div className="mt-1.5 space-y-1">
                    {PRODUCT_SUMMARIES.map((product) => {
                      const Icon = PRODUCT_ICONS[product.id];
                      return (
                        <Link
                          key={product.id}
                          href={product.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-white/[0.05]"
                        >
                          <span
                            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{
                              backgroundColor: `${product.primaryColor}18`,
                              color: product.primaryColor,
                            }}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-ink">
                              {product.name}
                            </span>
                            <span className="block text-xs text-ink-muted">
                              {product.navDescription}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {NAV_LINKS.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-secondary hover:bg-white/[0.05] hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-2">
                <Link
                  href="/#iletisim"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-indigo px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-indigo/25"
                >
                  <span>Ücretsiz Ön Görüşme</span>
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

