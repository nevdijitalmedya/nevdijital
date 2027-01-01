export interface ProductSummary {
  id: "nevoasis" | "nevpilot" | "nevcore";
  name: string;
  monogram: "NO" | "NP" | "NC";
  subtitle: string;
  navDescription: string;
  heroBadge: string;
  heroBenefit: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  href: string;
  logoSrc: string;
  iconSrc: string;
  cardImage: string;
  cardImageAlt: string;
  accentColor: string;
  accentTextColor: string;
  softBgColor: string;
  softBorderColor: string;
}

export const COMPANY_CONTACT = {
  brandName: "NEV Dijital",
  email: "info@nevdijital.com",
  phoneDisplay: "+90 543 361 92 39",
  phoneHref: "tel:+905433619239",
  whatsappHref: "https://wa.me/905433619239",
  shortAddress: "Batışehir Sitesi, K2 Rezidans Kat: 1 İstanbul",
  address: "Batışehir Sitesi, K2 Rezidans Kat: 1 İstanbul",
  city: "İstanbul",
  domain: "https://nevdijital.com",
} as const;

export const PRODUCT_SUMMARIES: ProductSummary[] = [
  {
    id: "nevoasis",
    name: "NevOasis",
    monogram: "NO",
    subtitle: "PAZAR İSTİHBARATI, REKLAM BÜTÇESİ & STRATEJİ REHBERLİĞİ",
    navDescription:
      "Yeni ürün, kampanya ve ihracat kararlarını 72 saatte doğrulayın; bütçenizi canlı saha verisiyle yönetin.",
    heroBadge: "Risk Koruması Aktif",
    heroBenefit: "Harcama öncesi 72 saatte senaryo ve bütçe doğrulaması",
    summary:
      "Pazar istihbaratı, reklam bütçesi planlaması ve strateji rehberliğiyle yeni ürün, kampanya veya ihracat adımlarınızı 72 saatte doğrulayın; reklam ve pazarlama araçlarınızı hizalayıp bütçenizi gerçek saha verisiyle yönetin.",
    bullets: [
      "72 saatte 32 demografik hücre ve Tersine Risk analizi",
      "Çoklu reklam bütçesi planlaması, dijital imaj yönlendirme ve aktif reklam yönetimi",
      "15 günlük nabız ve aylık gerçek satış verisiyle canlı strateji güncellemesi",
    ],
    ctaLabel: "NevOasis'i İncele",
    href: "/urunler/nevoasis",
    logoSrc: "/brand/nev-oasis-logo.png",
    iconSrc: "/brand/nev-oasis-icon.png",
    cardImage: "/images/Screenshot_3.jpg",
    cardImageAlt: "NevOasis Stratejik Karar Mimarisi değerlendirme ekranı",
    accentColor: "#F59E0B",
    accentTextColor: "#92400E",
    softBgColor: "#FEF3C7",
    softBorderColor: "#FDE68A",
  },
  {
    id: "nevpilot",
    name: "NevPilot",
    monogram: "NP",
    subtitle: "SOSYAL MEDYA OTOMASYON ALTYAPISI",
    navDescription:
      "Kurumsal dilinizi bozmadan düzenli içerik akışı ve tek panelden müşteri iletişimi.",
    heroBadge: "Tek Tık Onay",
    heroBenefit:
      "Marka kalkanıyla çoklu kanal yayın takvimi, SEO ve gelen kutusu",
    summary:
      "Kurumsal sosyal medya otomasyon altyapımızla tüm dijital kanallarınızda marka dilinizi bozmadan düzenli içerik akışı oluşturun ve gelen müşteri iletişimini tek panelden yönetin.",
    bullets: [
      "Kuruma özel marka kuralları ve yasaklı kelime kalkanı",
      "Yapay zekâ sınıflandırmalı birleşik gelen kutusu",
      "İster tam otomasyon, ister mobilden tek tık onay akışı",
    ],
    ctaLabel: "NevPilot'u İncele",
    href: "/urunler/nevpilot",
    logoSrc: "/brand/nev-pilot-logo.png",
    iconSrc: "/brand/nev-pilot-icon.png",
    cardImage: "/images/Screenshot_25.jpg",
    cardImageAlt: "NevPilot Sosyal Medya Yönetim Otomasyonu arayüzü",
    accentColor: "#1C8BF2",
    accentTextColor: "#1E40AF",
    softBgColor: "#DBEAFE",
    softBorderColor: "#BFDBFE",
  },
  {
    id: "nevcore",
    name: "NevCore",
    monogram: "NC",
    subtitle: "OPERASYON, ENTEGRASYON & KASA YÖNETİMİ",
    navDescription:
      "Pazaryerleri, depo envanteri, ERP bağlantısı ve ayrı TL/USD kasa akışı tek ekranda.",
    heroBadge: "Canlı Senkron",
    heroBenefit:
      "Pazaryeri siparişleri, anlık stok düşümü ve ayrı TL / USD kasalar",
    summary:
      "Operasyon, entegrasyon ve kasa yönetimi altyapımızla çoklu pazaryeri satışlarınızı, depo envanterinizi, mevcut ERP programlarınızı ve iç/dış piyasa kasa akışınızı tek yönetici ekranında birleştirin.",
    bullets: [
      "Trendyol, Hepsiburada, Amazon ve web sitesi canlı stok senkronu",
      "Birbirine karışmayan ayrı TL ve USD kasa takibi",
      "Mevcut muhasebe/ERP yazılımlarını değiştirmeden çift yönlü entegrasyon",
    ],
    ctaLabel: "NevCore'u İncele",
    href: "/urunler/nevcore",
    logoSrc: "/brand/nev-core-logo.png",
    iconSrc: "/brand/nev-core-icon.png",
    cardImage: "/images/Screenshot_21.jpg",
    cardImageAlt: "NevCore Operasyon ve Entegrasyon Yönetimi paneli",
    accentColor: "#10B981",
    accentTextColor: "#065F46",
    softBgColor: "#D1FAE5",
    softBorderColor: "#A7F3D0",
  },
];

export const NAV_LINKS = [
  { label: "Çalışma Modelimiz", href: "/#donusum" },
  { label: "Sektörler", href: "/#sektorler" },
  { label: "İş Birlikleri", href: "/#is-birlikleri" },
  { label: "Neden NEV?", href: "/#neden-nev" },
] as const;

export const LEGAL_LINKS = [
  { label: "KVKK Aydınlatma Metni", href: "/kvkk-aydinlatma-metni" },
  { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
  { label: "Çerez Politikası", href: "/cerez-politikasi" },
] as const;

export const CONTACT_TOPICS = [
  "Pazar Analizi, Reklam Bütçesi & İmaj Yönlendirme (NevOasis)",
  "Aktif Reklam Yönetimi & Canlı Optimizasyon",
  "Sistem Entegrasyonu & Otomasyon (NevCore / NevPilot)",
  "Kurumsal İş Birliği & Ortak Doğrulama Merkezi",
] as const;
