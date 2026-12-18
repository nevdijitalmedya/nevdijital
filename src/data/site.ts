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
  address:
    "Batışehir Sitesi, Batışehir Caddesi, K2 Rezidans Kat: 1, Bağcılar / İstanbul",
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
      "Kampanya, yeni ürün, fiyat ve ihracat kararlarınızı gerçek sermaye harcamadan önce 1–2 iş gününde test edin. Riskleri bütçe yanmadan görün ve kararlarınızı güvenceye alın.",
    bullets: [
      "Harcama öncesi senaryo ve risk testi",
      "Reklam israfını önleyen erken uyarı",
      "Net, ölçülebilir aksiyon planı",
    ],
    ctaLabel: "NevOasis'i İncele",
    href: "/urunler/nevoasis",
    logoSrc: "/brand/nev-oasis-logo.png",
    iconSrc: "/brand/nev-oasis-icon.png",
    cardImage: "/images/Screenshot_3.jpg",
    cardImageAlt: "NevOasis Stratejik Karar Mimarisi değerlendirme ekranı",
    accentColor: "#F59E0B",
    accentTextColor: "#B45309",
    softBgColor: "#FFFBEB",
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
    heroBenefit: "Çoklu kanal yayın takvimi, SEO ve marka koruma kalkanı",
    summary:
      "Marka kurallarınıza sadık kalarak metin, görsel, kısa video ve SEO içeriklerinizi sıfırdan üretin. Sosyal medya kanallarınızı, web sitenizi ve müşteri mesajlarınızı tek merkezden yönetin.",
    bullets: [
      "Marka kuralları ve yasaklı kelime kalkanı",
      "Yapay zekâ sınıflandırmalı tek gelen kutusu",
      "İster otopilot, ister mobilden tek tık onay",
    ],
    ctaLabel: "NevPilot'u İncele",
    href: "/urunler/nevpilot",
    logoSrc: "/brand/nev-pilot-logo.png",
    iconSrc: "/brand/nev-pilot-icon.png",
    cardImage: "/images/Screenshot_25.jpg",
    cardImageAlt: "NevPilot Sosyal Medya Yönetim Otomasyonu arayüzü",
    accentColor: "#1C8BF2",
    accentTextColor: "#0369A1",
    softBgColor: "#EFF6FF",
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
    heroBenefit: "Pazaryeri siparişleri, canlı stok ve ayrı TL / USD kasalar",
    summary:
      "E-ticaret siteniz, pazaryeri mağazalarınız, ayrı TL ve USD ihracat kasalarınız, canlı stok ve ekip görevleriniz tek yönetici ekranında birleşsin.",
    bullets: [
      "Trendyol, ÇiçekSepeti ve Amazon bağlantısı",
      "Birbirine karışmayan TL ve USD kasa takibi",
      "Otomatik stok düşümü, müşteri takibi ve görev panosu",
    ],
    ctaLabel: "NevCore'u İncele",
    href: "/urunler/nevcore",
    logoSrc: "/brand/nev-core-logo.png",
    iconSrc: "/brand/nev-core-icon.png",
    cardImage: "/images/Screenshot_21.jpg",
    cardImageAlt: "NevCore Operasyon ve Entegrasyon Yönetimi paneli",
    accentColor: "#10B981",
    accentTextColor: "#047857",
    softBgColor: "#ECFDF5",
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
