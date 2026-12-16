export interface ProductSummary {
  id: "nevoasis" | "nevpilot" | "is-yonetim-kokpiti";
  name: string;
  shortName: string;
  tag: string;
  navDescription: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  href: string;
  primaryColor: string;
  secondaryColor: string;
}

export const PRODUCT_SUMMARIES: ProductSummary[] = [
  {
    id: "nevoasis",
    name: "NevOasis",
    shortName: "NevOasis",
    tag: "Strateji Testi & Bütçe Sigortası",
    navDescription:
      "Kampanya, fiyat ve ihracat kararlarını harcama öncesi 1–2 günde test edin.",
    summary:
      "Kampanya, yeni ürün, fiyat ve ihracat kararlarınızı gerçek sermaye harcamadan önce 1–2 iş gününde test edin. Riskleri bütçe yanmadan önce görün ve kararlarınızı güvenceye alın.",
    bullets: [
      "Harcama öncesi senaryo ve risk testi",
      "Reklam israfını önleyen erken uyarı",
      "Net, ölçülebilir aksiyon planı",
    ],
    ctaLabel: "NevOasis'i İncele",
    href: "/urunler/nevoasis",
    primaryColor: "#14B8A6",
    secondaryColor: "#F43F5E",
  },
  {
    id: "nevpilot",
    name: "NevPilot",
    shortName: "NevPilot",
    tag: "Otopilot Dijital Yönetim Ekibi",
    navDescription:
      "Marka kurallarınıza sadık içerik üretimi ve tek merkezden mesaj yönetimi.",
    summary:
      "Marka kurallarınıza sadık kalarak metin, görsel, kısa video ve SEO içeriklerinizi sıfırdan üretin. Tüm sosyal medya kanallarınızı, web sitenizi ve müşteri mesajlarınızı tek merkezden yönetin.",
    bullets: [
      "Marka kuralları ve yasaklı kelime kalkanı",
      "Yapay zekâ sınıflandırmalı tek gelen kutusu",
      "İster otopilot, ister mobilden tek tık onay",
    ],
    ctaLabel: "NevPilot'u İncele",
    href: "/urunler/nevpilot",
    primaryColor: "#6366F1",
    secondaryColor: "#10B981",
  },
  {
    id: "is-yonetim-kokpiti",
    name: "İş Yönetim Kokpiti",
    shortName: "İş Yönetim Kokpiti",
    tag: "Pazarlama & İş Yönetim Entegrasyonu",
    navDescription:
      "E-ticaret, pazaryeri, çift kasa finans, canlı stok ve ekip takibi tek ekranda.",
    summary:
      "E-ticaret siteniz, pazaryeri mağazalarınız, ayrı TL/USD ihracat kasalarınız, canlı stok ve ekip görevleriniz tek yönetici ekranında birleşsin.",
    bullets: [
      "Trendyol, ÇiçekSepeti ve Amazon bağlantısı",
      "Birbirine karışmayan TL ve USD kasa takibi",
      "Otomatik stok düşümü, AI müşteri takibi ve görev panosu",
    ],
    ctaLabel: "Detayları İncele",
    href: "/urunler/is-yonetim-kokpiti",
    primaryColor: "#F59E0B",
    secondaryColor: "#38BDF8",
  },
];

export const NAV_LINKS = [
  { label: "Dönüşüm & Yazılım", href: "/#donusum" },
  { label: "Sektörler", href: "/#sektorler" },
  { label: "İş Birlikleri", href: "/#is-birlikleri" },
  { label: "Neden NEV?", href: "/#neden-nev" },
] as const;

export const CONTACT_TOPICS = [
  "Dijital Dönüşüm, Özel Yazılım ve Otomasyon",
  "Mevcut Sistem Denetimi, Güvenlik ve İyileştirme",
  "NevOasis — Strateji Testi & Bütçe Sigortası",
  "NevPilot — Otopilot Dijital Yönetim Ekibi",
  "İş Yönetim Kokpiti — Pazarlama & İş Entegrasyonu",
  "Kurumsal İş Birliği — Dernek, İhracatçı Birliği, Teknopark, Fon",
] as const;

