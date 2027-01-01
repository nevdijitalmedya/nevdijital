import type { Metadata } from "next";
import {
  ProductDetailTemplate,
  type ProductPageConfig,
} from "@/components/products/ProductDetailTemplate";

export const metadata: Metadata = {
  title: "NevOasis — Stratejik Karar Mimarisi",
  description:
    "Kampanya, yeni ürün, fiyat ve ihracat kararlarınızı gerçek sermaye harcamadan önce 72 saat (3 iş günü) içinde test edin. Riskleri bütçe yanmadan görün.",
};

const NEVOASIS_CONFIG: ProductPageConfig = {
  id: "nevoasis",
  badge: "Stratejik Karar Mimarisi",
  name: "NevOasis",
  headline: "Bütçe Yanmadan Önce Riskleri Görün.",
  subtitle:
    "Kampanya, yeni ürün, fiyatlandırma ve ihracat kararlarınızı gerçek sermaye harcamadan önce 72 saat (3 iş günü) içinde test edin. Tahmin yerine doğrulanmış senaryolarla ilerleyin.",
  logoSrc: "/brand/nev-oasis-logo.png",
  iconSrc: "/brand/nev-oasis-icon.png",
  accentColor: "#F59E0B",
  accentTextColor: "#B45309",
  softBgColor: "#FFFBEB",
  softBorderColor: "#FDE68A",
  contactTopic: "Pazar Analizi, Reklam Bütçesi & İmaj Yönlendirme (NevOasis)",
  previewTitle: "NevOasis Karar & Bütçe Kalkanı",
  previewSubtitle: "Harcama öncesi senaryo doğrulama özeti",
  previewMetrics: [
    {
      label: "Teslim Süresi",
      value: "72 Saat (3 İş Günü)",
      note: "Haftalarca beklemeden hızlı ve uygulanabilir değerlendirme raporu.",
    },
    {
      label: "Erken Uyarı Bariyeri",
      value: "İsrafı Önceden Yakalar",
      note: "Zayıf teklif, yanlış fiyat veya hedef kitle uyumsuzluğunu harcama öncesi işaretler.",
    },
    {
      label: "Karar Güvencesi",
      value: "Ölçülebilir Aksiyon Planı",
      note: "Neyin çalışıp neyin risk taşıdığını net öncelik sırasıyla sunar.",
    },
    {
      label: "Başlangıç Esnekliği",
      value: "Tek Seferlik Test İmkânı",
      note: "Ağır sözleşme olmadan tek bir proje veya kampanya ile deneyebilirsiniz.",
    },
  ],
  previewTags: [
    "İhracat Pazar Testi",
    "Yeni Ürün Doğrulama",
    "Fiyat & Teklif Senaryosu",
    "Reklam Bütçesi Koruma",
  ],
  featuresHeading:
    "Büyük Yatırımlara ve Kampanyalara Girmeden Önce Size Neler Kazandırır?",
  features: [
    {
      title: "Harcama Öncesi Senaryo ve Risk Testi",
      description:
        "Yeni bir ürüne üretim bandı açmadan, yeni bir ülkeye ihracat bütçesi ayırmadan veya yüksek tutarlı kampanyaya çıkmadan önce zayıf noktaları önceden görün.",
    },
    {
      title: "Reklam İsrafını Önleyen Erken Uyarı",
      description:
        "Mesajınızın, fiyatınızın veya kanal seçiminizin nerede takılacağını bütçe yanmadan tespit edin; paranızı sonuç vermeyecek denemelere harcamayın.",
    },
    {
      title: "Net ve Ölçülebilir Aksiyon Planı",
      description:
        "Karmaşık teorik raporlar yerine; ekibinizin ertesi gün doğrudan uygulayabileceği sade, anlaşılır ve önceliklendirilmiş bir yol haritası alın.",
    },
    {
      title: "Kurumlar İçin Ortak Simülasyon Merkezi Modeli",
      description:
        "STK'lar, ihracatçı birlikleri, teknoparklar ve yatırım fonları sabit yazılım veya teknik ekip maliyeti üstlenmeden üyelerine kendi logolarıyla pazar doğrulama hizmeti sunabilir.",
    },
  ],
  stepsHeading: "NevOasis İle 3 Adımda Risksiz Karar Süreci",
  steps: [
    {
      step: "01",
      title: "Hedefinizi ve Karar Senaryonuzu Paylaşın",
      description:
        "Test etmek istediğiniz kampanya, fiyat değişikliği, yeni ürün veya ihracat pazarını sade bir brief ile aktarın.",
    },
    {
      step: "02",
      title: "72 Saatte Çok Yönlü Senaryo Testi",
      description:
        "NevOasis, teklifinizin güçlü ve kırılgan yönlerini değerlendirir; olası bütçe kaybı noktalarını ortaya çıkarır.",
    },
    {
      step: "03",
      title: "Uygulanabilir Aksiyon Planıyla Güvenle İlerleyin",
      description:
        "Riskleri giderilmiş teklifiniz, net öncelik listeniz ve karar güveniyle pazara çok daha güçlü çıkın.",
    },
  ],
  idealForHeading: "NevOasis Hangi Kurumlar İçin Kritik Değer Üretir?",
  idealFor: [
    "Yeni pazara açılacak veya üretim yatırımı planlayan sanayi ve ihracat firmaları",
    "Yüksek reklam bütçesini verimsiz kampanyalarda yakmak istemeyen markalar ve ajanslar",
    "Büyük geliştirme maliyetine girmeden ürün-pazar uyumunu doğrulamak isteyen girişimler",
    "Üyelerine veya kuluçka gruplarına pazar doğrulama desteği sunmak isteyen birlikler, teknoparklar ve fonlar",
  ],
};

export default function NevOasisPage() {
  return <ProductDetailTemplate config={NEVOASIS_CONFIG} />;
}
