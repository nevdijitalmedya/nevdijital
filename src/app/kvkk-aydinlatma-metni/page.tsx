import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { COMPANY_CONTACT } from "@/data/site";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description:
    "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında NEV Dijital aydınlatma metni.",
};

export default function KvkkPage() {
  return (
    <LegalPageLayout
      eyebrow="6698 SAYILI KANUN KAPSAMINDA"
      title="KVKK Aydınlatma Metni"
      updatedAt="2026"
      currentPath="/kvkk-aydinlatma-metni"
    >
      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          1. Veri Sorumlusunun Kimliği
        </h2>
        <p>
          6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;)
          uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla{" "}
          <strong className="text-[#0F172A]">NEV Dijital</strong> (
          {COMPANY_CONTACT.address}) tarafından aşağıda açıklanan kapsamda
          işlenmektedir.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          2. İşlenen Kişisel Veriler
        </h2>
        <p>
          Web sitemizde yer alan ücretsiz demo ve ön görüşme formu aracılığıyla;
          adınız soyadınız, işletme veya kurum adınız, telefon numaranız veya
          e-posta adresiniz, ilgilendiğiniz hizmet/ürün bilgisi ve varsa
          paylaştığınız kısa not bilgileriniz işlenebilmektedir.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          3. Kişisel Verilerin İşlenme Amaçları ve Hukuki Sebepleri
        </h2>
        <p>
          Toplanan kişisel verileriniz; ön görüşme ve canlı demo taleplerinizin
          yanıtlanması, kurumsal yazılım, sistem denetimi veya entegrasyon
          ihtiyaçlarınızın değerlendirilmesi ve sizinle iletişim kurulması
          amaçlarıyla KVKK&apos;nın 5. maddesinde belirtilen bir sözleşmenin
          kurulması veya ifasıyla doğrudan doğruya ilgili olması ve veri
          sorumlusunun meşru menfaatleri hukuki sebeplerine dayanılarak işlenir.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          4. Kapalı Devre Veri Güvenliği ve Aktarım İlkeleri
        </h2>
        <p>
          Kişisel verileriniz kapalı devre ve şifreli altyapıda korunur;
          onayınız veya kanuni zorunluluk bulunmaksızın üçüncü taraflarla
          paylaşılmaz, ticari amaçla satılmaz ve dışa açık yapay zekâ
          modellerinin eğitiminde kullanılmaz.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-lg font-bold text-[#0F172A]">
          5. KVKK Madde 11 Kapsamındaki Haklarınız
        </h2>
        <p>
          KVKK&apos;nın 11. maddesi uyarınca; kişisel verilerinizin işlenip
          işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve
          amacına uygun kullanılıp kullanılmadığını öğrenme, eksik veya yanlış
          işlenmişse düzeltilmesini isteme ve kanuni şartlar çerçevesinde
          silinmesini veya yok edilmesini talep etme haklarına sahipsiniz.
          Başvurularınızı{" "}
          <a
            href={`mailto:${COMPANY_CONTACT.email}`}
            className="font-semibold text-[#0F172A] underline"
          >
            {COMPANY_CONTACT.email}
          </a>{" "}
          adresine iletebilirsiniz.
        </p>
      </section>
    </LegalPageLayout>
  );
}

