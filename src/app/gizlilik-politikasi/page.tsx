import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { COMPANY_CONTACT } from "@/data/site";

export const metadata: Metadata = {
  title: "Gizlilik Politikası",
  description:
    "NEV Dijital web sitesi veri güvenliği, şifreleme ve gizlilik ilkeleri.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="KURUMSAL GÜVENLİK"
      title="Gizlilik Politikası"
      updatedAt="2026"
      currentPath="/gizlilik-politikasi"
    >
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          1. Genel İlkeler
        </h2>
        <p>
          <strong className="text-[#0F172A]">NEV Dijital</strong> olarak,
          nevdijital.com adresini ziyaret eden ve iletişim formlarımız
          aracılığıyla bizimle bilgi paylaşan tüm kurumsal ziyaretçilerimizin
          gizliliğini korumayı temel sorumluluğumuz kabul ediyoruz.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          2. İletişim ve Veri Güvenliği
        </h2>
        <p>
          Web sitemiz üzerinden iletilen tüm iletişim bilgileri SSL/TLS
          şifreleme protokolleri ile korunmaktadır. Paylaştığınız bilgiler
          yalnızca talep ettiğiniz ön görüşme, demo veya sistem denetimi
          sürecini yürütmek amacıyla yetkili teknik ve kurumsal ekibimiz
          tarafından değerlendirilir.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          3. Üçüncü Taraflarla Paylaşım Kısıtı
        </h2>
        <p>
          Kurumunuza ait iletişim bilgileri, proje detayları ve teknik bilgiler
          açık izniniz veya yasal bir zorunluluk olmadıkça hiçbir üçüncü kişi,
          ajans veya kurumla paylaşılmaz.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          4. İletişim
        </h2>
        <p>
          Gizlilik politikamızla ilgili her türlü sorunuz için{" "}
          <a
            href={`mailto:${COMPANY_CONTACT.email}`}
            className="font-semibold text-[#0F172A] underline"
          >
            {COMPANY_CONTACT.email}
          </a>{" "}
          adresi veya{" "}
          <a
            href={COMPANY_CONTACT.phoneHref}
            className="font-semibold text-[#0F172A] underline"
          >
            {COMPANY_CONTACT.phoneDisplay}
          </a>{" "}
          numaralı telefon üzerinden bize ulaşabilirsiniz.
        </p>
      </section>
    </LegalPageLayout>
  );
}

