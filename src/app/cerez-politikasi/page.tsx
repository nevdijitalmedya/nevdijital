import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { COMPANY_CONTACT } from "@/data/site";

export const metadata: Metadata = {
  title: "Çerez Politikası",
  description:
    "NEV Dijital web sitesinde kullanılan çerez türleri ve tarayıcı üzerinden çerez yönetimi hakkında bilgilendirme.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="ÇEREZ KULLANIMI"
      title="Çerez Politikası"
      updatedAt="2026"
      currentPath="/cerez-politikasi"
    >
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          1. Çerez Nedir?
        </h2>
        <p>
          Çerezler, ziyaret ettiğiniz web siteleri tarafından tarayıcınız
          aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır.
          Sitenin güvenli çalışması ve temel gezinme deneyiminin sağlanması için
          kullanılırlar.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          2. Kullanılan Çerez Türleri
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-[#0F172A]">Zorunlu Çerezler:</strong> Web
            sitesinin temel gezinme ve güvenlik işlevlerinin düzgün çalışması
            için gereklidir.
          </li>
          <li>
            <strong className="text-[#0F172A]">
              Performans ve İşlevsellik Çerezleri:
            </strong>{" "}
            Sayfa yükleme hızını ve kullanıcı tercihlerini iyileştirmeye
            yardımcı olur.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          3. Çerezlerin Yönetimi
        </h2>
        <p>
          Tarayıcınızın ayarlar menüsünden çerezleri dilediğiniz zaman
          engelleyebilir, mevcut çerezleri silebilir veya çerez kullanımına
          ilişkin bildirim almayı seçebilirsiniz. Çerez politikamız hakkında
          detaylı bilgi için{" "}
          <a
            href={`mailto:${COMPANY_CONTACT.email}`}
            className="font-semibold text-[#0F172A] underline"
          >
            {COMPANY_CONTACT.email}
          </a>{" "}
          üzerinden bizimle iletişime geçebilirsiniz.
        </p>
      </section>
    </LegalPageLayout>
  );
}

