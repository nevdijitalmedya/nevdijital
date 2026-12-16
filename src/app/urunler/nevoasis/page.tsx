import type { Metadata } from "next";
import {
  ProductDetailTemplate,
  type ProductPageConfig,
} from "@/components/products/ProductDetailTemplate";

export const metadata: Metadata = {
  title: "NevOasis — Strateji Testi & Bütçe Sigortası",
  description:
    "Kampanya, yeni ürün, fiyat ve ihracat kararlarınızı gerçek sermaye harcamadan önce 1–2 iş gününde test edin. Riskleri bütçe yanmadan önce görün.",
};

const NEVOASIS_CONFIG: ProductPageConfig = {
  id: "nevoasis",
  badge: "Strateji Testi & Bütçe Sigortası",
  name: "NevOasis",
  headline: "Bütçe Yanmadan Önce Riskleri Görün.",
  subtitle:
    "Kampanya, yeni ürün, fiyatlandırma ve ihracat kararlarınızı gerçek sermaye harcamadan önce 1–2 iş gününde test edin. Tahmin yerine doğrulanmış senaryolarla ilerleyin.",
  primaryColor: "#14B8A6",
  secondaryColor: "#F43F5E",
  contactTopic: "NevOasis — Strateji Testi & Bütçe Sigortası",
  previewTitle: "NevOasis Karar & Bütçe Kalkanı",
  previewSubtitle: "Harcama öncesi senaryo doğrulama özeti",
  previewMetrics: [
    {
      label: "Teslim Süresi",
      value: "1–2 İş Günü",
      note: "Haftalarca beklemeden hızlı ve uygulanabilir değerlendirme raporu.",
      tone: "primary",
    },
    {
      label: "Erken Uyarı Bariyeri",
      value: "İsrafı Önceden Yakalar",
      note: "Zayıf teklif, yanlış fiyat veya hedef kitle uyumsuzluğunu harcama öncesi işaretler.",
      tone: "secondary",
    },
    {
      label: "Karar Güvencesi",
      value: "Ölçülebilir Aksiyon Planı",
      note: "Neyin çalışıp neyin risk taşıdığını net öncelik sırasıyla sunar.",
      tone: "primary",
    },
    {
      label: "Başlangıç Esnekliği",
      value: "Tek Seferlik Test İmkânı",
      note: "Ağır sözleşme olmadan tek bir proje veya kampanya ile deneyebilirsiniz.",
      tone: "secondary",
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
      title: "1–2 İş Gününde Çok Yönlü Senaryo Testi",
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

