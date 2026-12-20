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
    subtitle: "Stratejik Karar Mimarisi",
    navDescription:
      "Kampanya, fiyat ve ihracat kararlarını harcama öncesi 1–2 iş gününde test edin.",
    heroBadge: "Risk Koruması Aktif",
    heroBenefit: "Harcama öncesi 1–2 iş gününde senaryo ve bütçe doğrulaması",
    summary:
      "Yeni ürün, fiyatlandırma, kampanya veya ihracat yatırımlarınızı gerçek sermaye bağlamadan önce 1–2 iş gününde simüle edin.",
    bullets: [
      "Harcama öncesi çoklu senaryo ve bütçe testi",
      "Reklam ve pazar israfını önleyen erken risk uyarısı",
      "Yönetim kuruluna hazır, ölçülebilir aksiyon raporu",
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
    subtitle: "Sosyal Medya Yönetim Otomasyonu",
    navDescription:
      "Marka kurallarınıza sadık içerik üretimi ve tek merkezden mesaj yönetimi.",
    heroBadge: "Tek Tık Onay",
    heroBenefit:
      "Marka kalkanıyla çoklu kanal yayın takvimi, SEO ve gelen kutusu",
    summary:
      "Tüm dijital kanallarınızda marka dilinizi bozmadan düzenli içerik üretin ve müşteri iletişimini tek panelden yönetin.",
    bullets: [
      "Kuruma özel marka kuralları ve yasaklı kelime kalkanı",
      "Yapay zekâ sınıflandırmalı birleşik gelen kutusu",
      "İster tam otopilot, ister mobilden tek tık onay akışı",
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
    subtitle: "Operasyon & Entegrasyon Yönetimi",
    navDescription:
      "Pazaryeri mağazaları, canlı stok, ayrı TL/USD kasalar ve ekip takibi tek ekranda.",
    heroBadge: "Canlı Senkron",
    heroBenefit:
      "Pazaryeri siparişleri, anlık stok düşümü ve ayrı TL / USD kasalar",
    summary:
      "Çoklu pazaryeri satışlarınızı, depo envanterinizi ve iç/dış piyasa finans akışınızı tek yönetici ekranında birleştirin.",
    bullets: [
      "Trendyol, ÇiçekSepeti, Amazon ve web sitesi canlı senkronu",
      "Birbirine karışmayan ayrı TL ve USD kasa takibi",
      "Otomatik stok düşümü, müşteri kartları ve ekip görev panosu",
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
  { label: "Dönüşüm & Yazılım", href: "/#donusum" },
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
  "Dijital Dönüşüm, Özel Yazılım ve Otomasyon",
  "Mevcut Sistem Denetimi, Güvenlik ve İyileştirme",
  "NevOasis — Stratejik Karar Mimarisi",
  "NevPilot — Sosyal Medya Yönetim Otomasyonu",
  "NevCore — Operasyon & Entegrasyon Yönetimi",
  "Kurumsal İş Birliği — Dernek, İhracatçı Birliği, Teknopark, Fon",
] as const;
