"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { BrandLogo } from "@/components/BrandLogo";
import { NAV_LINKS, PRODUCT_SUMMARIES } from "@/data/site";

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
      className={`sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        scrolled
          ? "border-[#E2E8F0] bg-white/95 shadow-xs backdrop-blur-xl"
          : "border-[#E2E8F0]/80 bg-white/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="NEV Dijital Ana Sayfa"
          className="rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Ana gezinme"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href={NAV_LINKS[0].href}
            className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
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
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            >
              Ürünlerimiz
              <ChevronDown
                className={`h-4 w-4 text-[#475569] transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180 text-[#0F172A]" : ""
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
                  className="absolute left-1/2 top-full w-[430px] -translate-x-1/2 pt-2"
                >
                  <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-xl shadow-slate-900/10">
                    <div className="px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#475569] uppercase">
                      Kurumsal Yazılım Ürünlerimiz
                    </div>
                    <div className="space-y-1">
                      {PRODUCT_SUMMARIES.map((product) => (
                        <Link
                          key={product.id}
                          href={product.href}
                          onClick={() => setDropdownOpen(false)}
                          className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors hover:bg-[#F8FAFC]"
                        >
                          <span
                            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border"
                            style={{
                              backgroundColor: product.softBgColor,
                              borderColor: product.softBorderColor,
                            }}
                          >
                            <BrandImage
                              src={product.iconSrc}
                              alt={`${product.name} ikonu`}
                              width={24}
                              height={24}
                              className="h-6 w-6 object-contain"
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
                              <span className="font-display text-sm font-bold text-[#0F172A]">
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
                            <span className="mt-1 block text-xs leading-relaxed text-[#475569]">
                              {product.navDescription}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-1 border-t border-[#E2E8F0] px-3 pt-2 pb-1.5">
                      <Link
                        href="/#urunler"
                        onClick={() => setDropdownOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:text-[#1C8BF2]"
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
              className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/#iletisim"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1E293B] sm:inline-flex"
          >
            <span>Ücretsiz Ön Görüşme</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] transition-colors hover:bg-[#E2E8F0]/60 lg:hidden"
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
            className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
              <Link
                href={NAV_LINKS[0].href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
              >
                {NAV_LINKS[0].label}
              </Link>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-2">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen((p) => !p)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm font-bold text-[#0F172A]"
                >
                  <span>Ürünlerimiz</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#475569] transition-transform ${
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
                        className="flex items-start gap-3 rounded-lg bg-white p-2.5 transition-colors hover:bg-[#F8FAFC]"
                      >
                        <span
                          className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border"
                          style={{
                            backgroundColor: product.softBgColor,
                            borderColor: product.softBorderColor,
                          }}
                        >
                          <BrandImage
                            src={product.iconSrc}
                            alt={`${product.name} ikonu`}
                            width={20}
                            height={20}
                            className="h-5 w-5 object-contain"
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
                          <span className="block text-sm font-bold text-[#0F172A]">
                            {product.name}
                          </span>
                          <span className="block text-xs text-[#475569]">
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
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-2">
                <Link
                  href="/#iletisim"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0F172A] px-4 py-3 text-sm font-semibold text-white"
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
