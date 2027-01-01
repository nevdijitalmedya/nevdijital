import type { Metadata } from "next";
import {
  ProductDetailTemplate,
  type ProductPageConfig,
} from "@/components/products/ProductDetailTemplate";

export const metadata: Metadata = {
  title: "NevCore — Operasyon & Entegrasyon Yönetimi",
  description:
    "E-ticaret siteniz, pazaryeri mağazalarınız, ayrı TL ve USD ihracat kasalarınız, canlı stok ve ekip görevleriniz tek yönetici ekranında birleşsin.",
};

const NEVCORE_CONFIG: ProductPageConfig = {
  id: "nevcore",
  badge: "Operasyon & Entegrasyon Yönetimi",
  name: "NevCore",
  headline: "Satış, Çift Kasa Finans, Stok ve Ekip Tek Ekranda.",
  subtitle:
    "E-ticaret siteniz, pazaryeri mağazalarınız, birbirine karışmayan TL ve USD ihracat kasalarınız, canlı stok takibi ve ekip görev panonuz tek bir yönetici ekranında birleşsin.",
  logoSrc: "/brand/nev-core-logo.png",
  iconSrc: "/brand/nev-core-icon.png",
  accentColor: "#10B981",
  accentTextColor: "#047857",
  softBgColor: "#ECFDF5",
  softBorderColor: "#A7F3D0",
  contactTopic: "İç Sistem Entegrasyonu & Otomasyon (NevCore / NevPilot)",
  previewTitle: "NevCore Yönetici Ekranı — Canlı Operasyon Özeti",
  previewSubtitle: "Pazaryerleri, ayrı döviz kasaları ve otomatik stok uyumu",
  previewMetrics: [
    {
      label: "Yurt İçi Kasa (TL)",
      value: "Ayrı TL Tahsilat Akışı",
      note: "Trendyol, ÇiçekSepeti ve web sitesi satışları kendi TL kasasında takip edilir.",
    },
    {
      label: "İhracat Kasa (USD)",
      value: "Bağımsız USD Dengesi",
      note: "Amazon ve yurt dışı siparişleri kur karmaşası olmadan ayrı USD kasasında izlenir.",
    },
    {
      label: "Canlı Stok Yönetimi",
      value: "Otomatik Stok Düşümü",
      note: "Bir kanalda ürün satıldığında diğer tüm mağazalardaki stok anında güncellenir.",
    },
    {
      label: "Müşteri & Ekip Takibi",
      value: "Müşteri Takibi & Görevler",
      note: "Müşteri geçmişi, teklif hatırlatmaları ve ekip görev panosu aynı ekranda çalışır.",
    },
  ],
  previewTags: [
    "Trendyol & ÇiçekSepeti",
    "Amazon Entegrasyonu",
    "Ayrı TL / USD Çift Kasa",
    "Otomatik Stok & Görev Panosu",
  ],
  featuresHeading:
    "Dağınık Mağaza, Stok ve Finans Ekranlarını Tek Merkezde Birleştirin",
  features: [
    {
      title: "Trendyol, ÇiçekSepeti, Amazon ve Web Sitesi Bağlantısı",
      description:
        "Tüm pazaryeri mağazalarınız ve kendi e-ticaret siteniz tek panele bağlanır. Siparişleri ayrı ayrı ekranlardan toplama zahmeti tamamen ortadan kalkar.",
    },
    {
      title: "Birbirine Karışmayan Çift Kasa Finans Takibi (TL & USD)",
      description:
        "Yurt içi TL gelir-giderleriniz ile yurt dışı USD ihracat kasanız birbirinden tamamen bağımsız izlenir; gerçek kârlılığınızı tek bakışta net olarak görürsünüz.",
    },
    {
      title: "Otomatik Stok Düşümü ve Kritik Stok Uyarıları",
      description:
        "Hangi kanaldan satış yapılırsa yapılsın stok tüm mağazalarda eş zamanlı düşer. Stoksuz satış iptallerini ve ceza risklerini sıfıra indirirsiniz.",
    },
    {
      title: "Akıllı Müşteri Takibi ve Ekip Görev Panosu",
      description:
        "Müşteri etkileşimlerini, açık siparişleri ve ekip içi teslim sorumluluklarını aynı ekran üzerinde görerek iş takibini hızlandırın.",
    },
  ],
  stepsHeading: "NevCore Altyapısına 3 Adımda Geçiş",
  steps: [
    {
      step: "01",
      title: "Mağazalarınızı ve Mevcut Programlarınızı Bağlayalım",
      description:
        "Pazaryeri hesaplarınız, e-ticaret siteniz ve kullandığınız muhasebe/stok programları mevcut düzeniniz bozulmadan entegre edilir.",
    },
    {
      step: "02",
      title: "Çift Kasa ve Stok Kurallarını Tanımlayalım",
      description:
        "Yurt içi (TL) ve ihracat (USD) kasa yapınız, kritik stok eşikleriniz ve ekip yetkilendirmeleriniz şirketinize göre ayarlanır.",
    },
    {
      step: "03",
      title: "Tüm Operasyonu Tek Yönetici Ekranından Yönetin",
      description:
        "Satış, kasa dengesi, canlı stok ve ekip görevlerini sabah kahvenizi içerken tek sayfada net biçimde takip edin.",
    },
  ],
  idealForHeading: "NevCore Hangi İşletmelere En Çok Zaman Kazandırır?",
  idealFor: [
    "Birden fazla pazaryerinde ve kendi e-ticaret sitesinde eş zamanlı satış yapan markalar",
    "Hem yurt içi (TL) hem ihracat (USD) operasyonu yürütüp kasalarını net ayırmak isteyen firmalar",
    "Stok güncellemelerini elle yapmaktan kaynaklanan iptal ve hataları bitirmek isteyen ekipler",
    "Satış, finans, müşteri takibi ve ekip görevlerini tek yönetici ekranında görmek isteyen işletme sahipleri",
  ],
};

export default function NevCorePage() {
  return <ProductDetailTemplate config={NEVCORE_CONFIG} />;
}

