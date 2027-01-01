import type { Metadata } from "next";
import {
  ProductDetailTemplate,
  type ProductPageConfig,
} from "@/components/products/ProductDetailTemplate";

export const metadata: Metadata = {
  title: "NevPilot — Sosyal Medya Yönetim Otomasyonu",
  description:
    "Marka kurallarınıza sadık kalarak metin, görsel, kısa video ve SEO içeriklerinizi sıfırdan üretin. Sosyal medya kanallarınızı, web sitenizi ve müşteri mesajlarınızı tek merkezden yönetin.",
};

const NEVPILOT_CONFIG: ProductPageConfig = {
  id: "nevpilot",
  badge: "Sosyal Medya Yönetim Otomasyonu",
  name: "NevPilot",
  headline: "İçerik Üretimi ve Dijital Yönetimde Kesintisiz Düzen.",
  subtitle:
    "Marka kurallarınıza sadık kalarak metin, görsel, kısa video ve SEO içeriklerinizi sıfırdan üretin. Sosyal medya kanallarınızı, web sitenizi ve müşteri mesajlarınızı tek merkezden yönetin.",
  logoSrc: "/brand/nev-pilot-logo.png",
  iconSrc: "/brand/nev-pilot-icon.png",
  accentColor: "#1C8BF2",
  accentTextColor: "#0369A1",
  softBgColor: "#EFF6FF",
  softBorderColor: "#BFDBFE",
  contactTopic: "İç Sistem Entegrasyonu & Otomasyon (NevCore / NevPilot)",
  previewTitle: "NevPilot Otopilot Yayın & Gelen Kutusu",
  previewSubtitle: "Marka korumalı üretim ve mobilden tek tık onay akışı",
  previewMetrics: [
    {
      label: "Marka Güvenliği",
      value: "Yasaklı Kelime Kalkanı",
      note: "Tonunuzu, sektör kurallarınızı ve hassas ifadeleri her paylaşımda otomatik denetler.",
    },
    {
      label: "Onay Kontrolü",
      value: "Otopilot veya Tek Tık Onay",
      note: "İster tamamen otomatik yayınlayın, ister telefonunuzdan tek dokunuşla onay verin.",
    },
    {
      label: "Çoklu Üretim",
      value: "Metin, Görsel, Video, SEO",
      note: "Sosyal medya gönderileri, kısa videolar ve SEO uyumlu içerikler tek yerden çıkar.",
    },
    {
      label: "Tek Gelen Kutusu",
      value: "Yapay Zekâ Sınıflandırma",
      note: "Farklı kanallardan gelen müşteri mesajlarını öncelik sırasına göre düzenli olarak ayırır.",
    },
  ],
  previewTags: [
    "Marka Kuralları Kalkanı",
    "Mobilden Tek Tık Onay",
    "Şifresiz Ajans Onay Akışı",
    "SEO & Kısa Video Üretimi",
  ],
  featuresHeading:
    "Dijital Varlığınızı ve Müşteri İletişiminizi Tek Merkezden Nasıl Yönetir?",
  features: [
    {
      title: "Marka Kuralları ve Yasaklı Kelime Kalkanı",
      description:
        "Şirketinizin konuşma üslubu, görsel çizgisi ve kullanılmaması gereken ifadeler sisteme tanımlanır. Üretilen hiçbir içerik marka çizginizin dışına çıkmaz.",
    },
    {
      title: "Sıfırdan Çoklu Format İçerik Üretimi",
      description:
        "Sosyal medya metinleri, özgün görseller, kısa videolar ve web siteniz için düzenli SEO içerikleri aksamadan ve sürekli olarak hazırlanır.",
    },
    {
      title: "Yapay Zekâ Sınıflandırmalı Tek Gelen Kutusu",
      description:
        "Sosyal medya ve web kanallarınızdan gelen müşteri soruları ve yorumları tek ekranda toplanır, konusuna ve aciliyetine göre sınıflandırılarak hiçbir mesajın kaçmaması sağlanır.",
    },
    {
      title: "İster Tam Otopilot, İster Mobilden Tek Tık Onay",
      description:
        "Kontrol tamamen sizdedir. Ajanslar için sunulan şifresiz müşteri onay akışı sayesinde müşteriler hesap şifresi paylaşmadan mobil ekranlarından tek tıkla içerikleri onaylayabilir.",
    },
  ],
  stepsHeading: "NevPilot İle 3 Adımda Aksamayan Dijital Yönetim",
  steps: [
    {
      step: "01",
      title: "Marka Kimliğinizi ve Kurallarınızı Tanımlayın",
      description:
        "Diliniz, hizmetleriniz, görsel tarzınız ve yasaklı kelime listeniz sisteme tek seferde işlenir.",
    },
    {
      step: "02",
      title: "İçerikler Üretilsin, Kanallarınız Bağlansın",
      description:
        "Sosyal medya, web sitesi ve gelen kutusu tek panelde birleşir; haftalık ve aylık içerik akışınız otomatik hazırlanır.",
    },
    {
      step: "03",
      title: "Tek Tıkla Onaylayın veya Otopilota Bırakın",
      description:
        "İçerikler zamanında yayınlanır, gelen mesajlar anında sınıflandırılır ve markanız her gün düzenli biçimde görünür kalır.",
    },
  ],
  idealForHeading: "NevPilot Kimler İçin Tasarlandı?",
  idealFor: [
    "Düzenli içerik üretmekte zorlanan ve sosyal medya takibinde zaman kaybeden markalar",
    "Çok sayıda müşteriyi yöneten ve şifresiz onay akışı isteyen ajanslar ve pazarlama ekipleri",
    "Web sitesi SEO içeriklerini ve sosyal medya kanallarını tek merkezden yürütmek isteyen işletmeler",
    "Müşteri mesajlarını tek gelen kutusunda toplayıp hızlı dönüş sağlamak isteyen ekipler",
  ],
};

export default function NevPilotPage() {
  return <ProductDetailTemplate config={NEVPILOT_CONFIG} />;
}
