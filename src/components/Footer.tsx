import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COMPANY_CONTACT, LEGAL_LINKS, PRODUCT_SUMMARIES } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#161D27] text-white">
      <div className="dot-matrix-dark pointer-events-none absolute inset-0 opacity-75" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="NEV Dijital Ana Sayfa">
              <BrandLogo variant="dark" showSubtitle />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              KVKK uyumlu kapalı devre altyapı, canlı veri takibi ve tek kurumsal
              muhataplık disipliniyle pazar istihbaratı, reklam bütçesi
              yönetimi, dijital imaj yönlendirmesi ve iç sistem entegrasyonu
              sunuyoruz.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold tracking-[0.12em] text-white uppercase">
              Hızlı Menü
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#donusum"
                  className="whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
                >
                  Çalışma Modelimiz
                </Link>
              </li>
              <li>
                <Link
                  href="/#urunler"
                  className="whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
                >
                  Sistemlerimiz
                </Link>
              </li>
              <li>
                <Link
                  href="/#sektorler"
                  className="whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
                >
                  Sektörler
                </Link>
              </li>
              <li>
                <Link
                  href="/#is-birlikleri"
                  className="whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
                >
                  İş Birlikleri
                </Link>
              </li>
              <li>
                <Link
                  href="/#neden-nev"
                  className="whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
                >
                  Neden NEV?
                </Link>
              </li>
              <li>
                <Link
                  href="/#iletisim"
                  className="whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.12em] text-white uppercase">
              Sistemlerimiz
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_SUMMARIES.map((product) => (
                <li key={product.id}>
                  <Link
                    href={product.href}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: product.accentColor }}
                    />
                    <span>{product.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold tracking-[0.12em] text-white uppercase">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#1C8BF2]" />
                <a
                  href={`mailto:${COMPANY_CONTACT.email}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#10B981]" />
                <a
                  href={COMPANY_CONTACT.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span className="leading-relaxed">{COMPANY_CONTACT.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#CBD5E1] sm:flex-row sm:items-center">
          <p>© 2026 NEV Dijital. Tüm hakları saklıdır.</p>
          <nav aria-label="Yasal bağlantılar" className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[#CBD5E1] transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
