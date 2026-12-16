import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { PRODUCT_SUMMARIES } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070A12]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="NEV Dijital Ana Sayfa">
              <BrandLogo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              KVKK uyumlu kapalı devre güvenlik, kesintisiz çalışma (uptime) ve
              gerçek kurumsal muhataplık disipliniyle dijital dönüşüm, özel
              yazılım, sistem denetimi ve B2B yazılım ürünleri sunuyoruz.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.12em] text-ink uppercase">
              Hızlı Menü
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#donusum"
                  className="whitespace-nowrap text-ink-muted transition-colors hover:text-ink"
                >
                  Dönüşüm &amp; Yazılım
                </Link>
              </li>
              <li>
                <Link
                  href="/#sektorler"
                  className="whitespace-nowrap text-ink-muted transition-colors hover:text-ink"
                >
                  Sektörler
                </Link>
              </li>
              <li>
                <Link
                  href="/#is-birlikleri"
                  className="whitespace-nowrap text-ink-muted transition-colors hover:text-ink"
                >
                  İş Birlikleri
                </Link>
              </li>
              <li>
                <Link
                  href="/#neden-nev"
                  className="whitespace-nowrap text-ink-muted transition-colors hover:text-ink"
                >
                  Neden NEV?
                </Link>
              </li>
              <li>
                <Link
                  href="/#iletisim"
                  className="whitespace-nowrap text-ink-muted transition-colors hover:text-ink"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.12em] text-ink uppercase">
              Ürünlerimiz
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_SUMMARIES.map((product) => (
                <li key={product.id}>
                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-ink-muted transition-colors hover:text-ink"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: product.primaryColor }}
                    />
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.12em] text-ink uppercase">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-teal" />
                <a
                  href="mailto:info@nevdijital.com"
                  className="transition-colors hover:text-ink"
                >
                  info@nevdijital.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-indigo" />
                <a
                  href="tel:+905433619239"
                  className="transition-colors hover:text-ink"
                >
                  +90 543 361 92 39
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" />
                <span>İstanbul</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-ink-muted sm:flex-row">
          <p>© 2026 NEV Dijital. Tüm hakları saklıdır.</p>
          <p className="text-ink-muted/80">
            Kurumsal Güvenlik · Sistem Denetimi · Gerçek Teknik Muhataplık
          </p>
        </div>
      </div>
    </footer>
  );
}

