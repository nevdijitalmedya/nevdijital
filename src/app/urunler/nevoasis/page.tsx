import type { Metadata } from "next";
import {
  ProductDetailTemplate,
  type ProductPageConfig,
} from "@/components/products/ProductDetailTemplate";
import {
  AdAlignmentVector,
  IdealForVectorBadge,
  PulseCalibrationVector,
  RiskRadarVector,
  StepAlignmentIcon,
  StepDiagnosisIcon,
  StepPulseIcon,
  VerificationHubVector,
  WorkflowDiagramVector,
} from "@/components/products/NevOasisVectors";

export const metadata: Metadata = {
  title: "NevOasis — Stratejik Karar Mimarisi",
  description:
    "Yeni ürün, kampanya ve ihracat adımlarınızı harcama öncesi 72 saatte analiz edin; dijital vitrininizi hizalayıp reklam bütçenizi canlı saha verisiyle yönetin.",
};

const NEVOASIS_CONFIG: ProductPageConfig = {
  id: "nevoasis",
  badge: "Stratejik Karar Mimarisi",
  name: "NevOasis",
  headline: "Bütçenizi Korumakla Kalmayın, Canlı Veriyle Yönetin.",
  subtitle:
    "Yeni ürün, kampanya ve ihracat adımlarınızı harcama öncesi 72 saatte analiz ediyor; dijital vitrininizi ve reklam araçlarınızı alıcı itirazlarına göre hizalayıp bütçenizi 15 günlük saha nabzı ve aylık gerçek satış verisiyle canlı optimize ediyoruz.",
  logoSrc: "/brand/nev-oasis-logo.png",
  iconSrc: "/brand/nev-oasis-icon.png",
  accentColor: "#F59E0B",
  accentTextColor: "#B45309",
  softBgColor: "#FFFBEB",
  softBorderColor: "#FDE68A",
  contactTopic: "Pazar Analizi, Reklam Bütçesi & İmaj Yönlendirme (NevOasis)",
  secondaryCtaLabel: "Çalışma Akışını İncele",
  secondaryCtaHref: "#calisma-akisi",
  previewTitle: "NevOasis Canlı Karar & Verimlilik Özeti",
  previewSubtitle: "Harcama öncesi teşhisten aylık canlı optimizasyona tek mimari",
  previewMetrics: [
    {
      label: "Teşhis Süresi",
      value: "72 Saat (3 İş Günü)",
      note: "TÜİK, ETBİS, BDDK ve canlı saha verileriyle 32 demografik hücre ve Tersine Risk analizi.",
    },
    {
      label: "İmaj & Bütçe Hizalama",
      value: "Aktif Reklam Verimliliği",
      note: "Dijital vitrin ve reklam araçlarını alıcı itirazlarına göre yönlendirir; talep eden firmalarda reklamları aktif yönetir.",
    },
    {
      label: "Süreklilik Ritmi",
      value: "15 Günlük Nabız & Kalibrasyon",
      note: "Rafa kalkan tek seferlik rapor yerine, gerçek satış verisiyle reklam yorgunluğu başlamadan önlem alır.",
    },
    {
      label: "Veri Güvencesi",
      value: "KVKK & Kapalı Devre",
      note: "Ticari sırlarınız açık yapay zekâ araçlarına aktarılmaz; yerli ve şifreli kapalı devre altyapıda korunur.",
    },
  ],
  previewTags: [
    "Pazar & İhracat Teşhisi",
    "Çoklu Reklam Bütçesi",
    "Dijital İmaj Yönlendirme",
    "Canlı Satış Kalibrasyonu",
  ],
  featuresHeading:
    "NevOasis İşletmenize Harcama Öncesi ve Sonrasında Neler Kazandırır?",
  features: [
    {
      title: "72 Saatte Pazar, Fiyat ve Tersine Risk Analizi",
      description:
        "Yeni ürün, kampanya veya ihracat yatırımı öncesinde gerçek piyasa tepkisini ve alıcı itirazlarını 32 demografik hücrede ölçün; sermayenizi plansız denemelerden koruyun.",
      vector: <RiskRadarVector />,
    },
    {
      title: "Dijital İmaj Yönlendirme ve Aktif Reklam Yönetimi",
      description:
        "Web sitenizi, teklif dilinizi ve reklam-pazarlama araçlarınızı alıcı beklentisine göre hizalayın. Çoklu reklam bütçenizi planlayıp, talep ederseniz kampanyalarınızı doğrudan yönetelim.",
      vector: <AdAlignmentVector />,
    },
    {
      title: "15 Günlük Saha Nabzı ve Aylık Canlı Kalibrasyon",
      description:
        "Tek seferlik analizle yetinmeyin. Kampanya yayına alındıktan 15 gün sonra hızlı saha nabzı alıyor, ay sonunda gerçek satış verilerinizle strateji ve bütçenizi yeniden dengeliyoruz.",
      vector: <PulseCalibrationVector />,
    },
    {
      title: "Kurumlar İçin Ortak Doğrulama Merkezi Modeli",
      description:
        "İş dernekleri, ihracatçı birlikleri ve ajanslar; sabit yazılım veya teknik ekip maliyeti üstlenmeden üyelerine ya da müşterilerine kendi kurumsal çatıları altında pazar ve bütçe doğrulama hizmeti sunabilir.",
      vector: <VerificationHubVector />,
    },
  ],
  stepsEyebrow: "CANLI ÇALIŞMA AKIŞI",
  stepsHeading: "NevOasis İle 3 Aşamada Yaşayan Verimlilik Süreci",
  workflowDiagram: <WorkflowDiagramVector />,
  steps: [
    {
      step: "01",
      title: "Teşhis ve Dijital Vitrin Analizi (72 Saat)",
      description:
        "Hedef ürün, kampanya veya ihracat planınızı kısa bir ön görüşmeyle alır; pazar tepkisini, alıcı itirazlarını ve mevcut dijital vitrininizdeki güven açıklarını 3 iş gününde netleştiririz.",
      icon: <StepDiagnosisIcon />,
    },
    {
      step: "02",
      title: "İmaj Hizalama, Bütçe Planlama ve Aktif Yönetim",
      description:
        "Reklam ve pazarlama araçlarınızı gerçek alıcı itirazlarına göre yönlendirir, dijital kanallarda çoklu reklam bütçenizi planlar ve talep eden firmalarda kampanyaları aktif olarak yönetiriz.",
      icon: <StepAlignmentIcon />,
    },
    {
      step: "03",
      title: "15 Günlük Saha Nabzı ve Aylık Canlı Optimizasyon",
      description:
        "Piyasa her hafta değişir. 15. gün hızlı saha nabzı ve ay sonu gerçek satış verisi kalibrasyonuyla reklam yorgunluğu başlamadan önce önlemler almanızı sağlarız.",
      icon: <StepPulseIcon />,
    },
  ],
  idealForBadge: <IdealForVectorBadge />,
  idealForHeading: "NevOasis Hangi Kurumlar İçin Kritik Değer Üretir?",
  idealFor: [
    "Yeni pazara açılacak, yeni ürün çıkaracak veya ihracat yatırımı planlayan üretim ve sanayi firmaları",
    "Reklam bütçesini verimsiz kampanyalarda eritmek istemeyen, dijital vitrinini ve dönüşümünü güçlendirmek isteyen markalar ve e-ticaret işletmeleri",
    "Müşterileri için kampanya öncesi bütçe koruma ve dönüşüm odaklı imaj yönlendirme sunmak isteyen ajanslar ve pazarlama ekipleri",
    "Üyelerine veya müşterilerine ortak doğrulama merkezi desteği sunmak isteyen iş dernekleri ve ihracatçı birlikleri",
  ],
};

export default function NevOasisPage() {
  return <ProductDetailTemplate config={NEVOASIS_CONFIG} />;
}
