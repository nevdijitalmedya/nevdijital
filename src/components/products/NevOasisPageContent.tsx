"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { BrandImage } from "@/components/BrandImage";
import { AdFatigueChart } from "@/components/products/AdFatigueChart";
import { PRODUCT_SUMMARIES } from "@/data/site";

const HERO_METRICS = [
  {
    label: "İlk Teşhis Süresi",
    value: "72 Saat (3 İş Günü)",
    note: "Haftalarca beklemek yerine 3 iş gününde net karar ve aksiyon planı.",
  },
  {
    label: "Otonom Alıcı Ölçeği",
    value: "640 – 2.500 Alıcı",
    note: "Gerçek verilerle kalibre edilmiş aktif alıcılar ve pasif gözlemciler.",
  },
  {
    label: "Coğrafi & Demografik Yapı",
    value: "20 Alt Bölge · 32 Hücre",
    note: "Türkiye (8), Avrupa (6) ve Amerika (6) bölgelerinde 4 gelir × 4 yaş × 2 cinsiyet kırılımı.",
  },
  {
    label: "Örtüşme Tutarlılığı",
    value: "%85 – %92",
    note: "±%3,87 istatistiksel sapma payı ve KVKK uyumlu yerli kapalı devre güvenlik.",
  },
];

const DATA_LAYERS = [
  {
    layer: "1. Açık Kaynak Kurumsal Veri Bankaları",
    sources:
      "TÜİK gelir, nüfus ve tüketici güven verileri; Ticaret Bakanlığı ETBİS e-ticaret hacim istatistikleri; BDDK kartlı harcama eğilimleri; Avrupa ve Amerika resmi istatistik kurumları",
    value:
      "Hangi gelir grubunun gerçek harcama gücüne sahip olduğunu ve sektördeki büyüme zeminini resmi verilerle ortaya koyar.",
  },
  {
    layer: "2. Canlı Pazaryeri ve Satış Dinamikleri",
    sources:
      "Trendyol, Hepsiburada, Amazon ve benzeri büyük pazaryerlerindeki güncel satış sıralamaları, fiyat bantları ve kategori rekabeti",
    value:
      "Ürününüzün gireceği rafta fiyatların nerede kümelendiğini ve tüketicinin hangi fiyat bandında gerçekten satın alma yaptığını gösterir.",
  },
  {
    layer: "3. Gerçek Müşteri Yorumları ve Şikâyet Kayıtları",
    sources:
      "Pazaryerlerindeki düşük puanlı değerlendirmeler, Şikayetvar kayıtları ve açık tüketici platformlarındaki gerçek iade gerekçeleri",
    value:
      "Müşterilerin rakiplerinizde en çok neye tepki gösterdiğini (kargo, kalite, garanti, kullanım zorluğu vb.) görüp ürünü baştan güçlü kurmanızı sağlar.",
  },
  {
    layer: "4. Rakip Reklam Kütüphaneleri",
    sources:
      "Dijital reklam arşivlerinde 50 günden uzun süredir kesintisiz yayınlanan ve sahada satış getirerek bütçesini hak eden rakip reklamları",
    value:
      "Piyasada hangi vaatlerin gerçekten çalıştığını, hangilerinin bütçe tükettiğini siz harcama yapmadan deşifre eder.",
  },
  {
    layer: "5. Web Sitesi, Dijital Vitrin ve Teklif Taraması",
    sources:
      "Mevcut web siteniz, ürün sayfalarınız, katalog veya teklif sunumlarınızdaki açıklama dili, fiyat şeffaflığı, iade/garanti ve güven unsurları",
    value:
      "Müşterinin tam satın alacakken vazgeçmesine yol açan küçük ama kritik dijital vitrin açıklarını önceden tespit eder.",
  },
  {
    layer: "6. Firmanın Kendi Verileri (İsteğe Bağlı – Kapalı Devre)",
    sources:
      "Varsa geçmiş satış kayıtlarınız, müşteri profiliniz (CRM) veya önceki kampanya sonuçlarınız (KVKK uyumlu kapalı devre ortamda)",
    value:
      "Test ortamını firmanızın gerçek müşteri hafızasıyla eşleştirerek projeye özel doğruluk hassasiyetini en üst düzeye çıkarır.",
  },
];

const VERIFICATION_DEPTHS = [
  {
    title: "Standart Bölgesel Panel",
    badge: "%75 – %80 Örtüşme",
    description:
      "TÜİK ve bölgesel demografik istatistiklerle kalibre edilir; hızlı fikir, reklam mesajı ve genel tüketim ürünü testleri için idealdir.",
  },
  {
    title: "Canlı Saha Hafızalı Model",
    badge: "%85 – %90 Örtüşme",
    description:
      "Her sentetik alıcıya gerçek pazaryeri yorumları ve müşteri şikâyetlerinden oluşan tüketici hafızası yüklenir; sanayi, kozmetik, elektronik ve niş ürünler için yüksek isabet üretir.",
  },
  {
    title: "Kurumsal Dijital İkiz",
    badge: "%88 – %92 Örtüşme",
    description:
      "Firmanızın kendi KVKK uyumlu geçmiş satış ve müşteri kayıtlarıyla kurulur; fiyat güncellemesi, mevcut müşteri geçişi ve sadakat stratejilerinde en yüksek doğruluğu sağlar.",
  },
];

const SPHERE_FEATURES = [
  {
    title: "Aktif Alıcılar ve Pasif Gözlemciler",
    description:
      "Otonom Küremizde yalnızca doğrudan alışveriş yapan alıcılar değil; ürünü görüp çevresine tavsiye eden veya eleştiren pasif gözlemciler de yer alır. Böylece ürünün ağızdan ağıza yayılma gücü ve olası itibar krizleri de harcama öncesinde ölçülür.",
  },
  {
    title: "20 Coğrafi Alt Bölge Kapsamı",
    description:
      "Testler rastgele bir kalabalığa değil; Türkiye'de 8 (İstanbul, Marmara Sanayi, Ege, İç Anadolu, Akdeniz, Karadeniz, Doğu & Güneydoğu Anadolu, Ulusal Karma), Avrupa'da 6 (Batı Avrupa & DACH, Kuzey Avrupa & Birleşik Krallık, Güney Avrupa, Balkanlar, Orta-Doğu Avrupa, Tüm AB) ve Amerika'da 6 (ABD Batı, ABD Doğu, ABD İç Bölgeler, Kanada, Latin Amerika, Tüm AMER) alt bölgede yerel tüketim alışkanlıklarına göre yürütülür.",
  },
  {
    title: "32 Demografik Hücre İskeleti",
    description:
      "Her bölge 4 gelir grubu (AB, C1, C2, DE) × 4 yaş kuşağı (18–24, 25–34, 35–49, 50+) × 2 cinsiyet kırılımıyla 32 ayrı tüketici hücresine bölünerek her kesimin tepkisi ayrı ayrı hesaplanır.",
  },
  {
    title: "6 Gerçek Dış Koşul Altında Paralel Senaryolar",
    description:
      "NevOasis İleri Olasılık Mimarisi tek bir iyimser tahmine dayanmaz; Normal Piyasa, Ekonomik Daralma, Gündem/Kriz Hassasiyeti, Haber Yoğunluğu, Büyük İndirim Dönemleri (Efsane Cuma vb.) ve Mevsimsel Dalgalanma gibi 6 farklı makro koşul altında binlerce paralel senaryo çalıştırır.",
  },
];

const INCOME_OBJECTIONS = [
  {
    group: "AB Grubu",
    share: "%12",
    objection:
      "Sertifika, kurumsal güvence, marka otoritesi ve kalite kanıtı eksikliği",
    takeaway:
      "Üst segmentte fiyat indirimi değil, güçlü teknik kanıt ve kalite belgesi satışı belirler.",
  },
  {
    group: "C1 Grubu",
    share: "%22",
    objection:
      "Rakip pazaryeri yorumlarıyla birebir kıyaslama ve fiyat/performans sorgusu",
    takeaway:
      "Ürünün rakipten somut farkı ilk bakışta net karşılaştırmayla gösterilmelidir.",
  },
  {
    group: "C2 Grubu",
    share: "%32",
    objection:
      "Kargo ücreti, iade kolaylığı, garanti süresi ve ödeme/taksit bariyeri",
    takeaway:
      "Fiyat rekabetçi olsa bile belirsiz iade şartı veya ek kargo maliyeti satışı durdurur.",
  },
  {
    group: "DE Grubu",
    share: "%34",
    objection:
      "Bütçe hassasiyeti, ilk 3 saniyede net fiyat şeffaflığı ve temel fayda beklentisi",
    takeaway:
      "Karmaşık kampanyalar yerine sade, şeffaf ve doğrudan fayda sunan paket kurgusu gerekir.",
  },
];

const CHANNELS = [
  {
    name: "Meta / Instagram",
    detail:
      "Görsel etkileşim ve talep oluşturma gücü yüksektir; ilk 3 saniye kancası zayıfsa veya aynı reklam uzun süre dönerse hızlı doygunluk riski taşır.",
  },
  {
    name: "Google Arama / PMax",
    detail:
      "Doğrudan ürün veya çözüm arayan yüksek satın alma niyetli kitleye ulaşır; tıklama maliyeti, arama tavanı ve şeffaf fiyat gereksinimi ölçülür.",
  },
  {
    name: "Pazaryerleri (Trendyol, Hepsiburada, Amazon)",
    detail:
      "Komisyon maliyeti barındırır; ancak tüketicinin platforma duyduğu güven sayesinde özellikle C1 ve C2 gruplarında yüksek satış dönüşümü üretir.",
  },
  {
    name: "YouTube",
    detail:
      "Teknik ürün anlatımı, uzmanlık güveni ve yüksek tutarlı ürünlerde ikna sürecinin verimliliği analiz edilir.",
  },
  {
    name: "LinkedIn (B2B & İhracat)",
    detail:
      "Kurumsal karar vericilere, sanayi alıcılarına ve yurt dışı bayi/distribütör muhataplarına erişim verimliliği ölçülür.",
  },
  {
    name: "WhatsApp & Topluluk Kanalları",
    detail:
      "Doğrudan canlı muhatap, mikro tavsiye ve ağızdan ağıza yayılımın (ikincil etki) satışa katkısı hesaplanır.",
  },
];

const FATIGUE_ROWS = [
  {
    budget: "$1.500",
    impact: "17",
    marginal: "80",
    note: "Yüksek Verimli Büyüme Alanı",
    highlight: false,
  },
  {
    budget: "$3.250",
    impact: "51",
    marginal: "71",
    note: "Sağlıklı Ölçekleme Alanı",
    highlight: false,
  },
  {
    budget: "$5.000",
    impact: "72",
    marginal: "58",
    note: "Dengeli Büyüme Alanı",
    highlight: false,
  },
  {
    budget: "$6.500",
    impact: "82",
    marginal: "47",
    note: "43. Gün İdeal Doygunluk Sınırı (Optimum Bütçe)",
    highlight: true,
  },
  {
    budget: "$8.500",
    impact: "89",
    marginal: "33",
    note: "Reklam Yorgunluğu Başlangıcı",
    highlight: false,
  },
  {
    budget: "$10.750 – $13.000",
    impact: "93 – 95",
    marginal: "21 – 13",
    note: "Doygun Kitle / Düşük Verim",
    highlight: false,
  },
  {
    budget: "$15.000",
    impact: "96",
    marginal: "9",
    note: "Toplam $8.500 Boşa Gidecek Harcama Riski",
    highlight: false,
  },
];

const HOURS_72 = [
  {
    time: "0 – 18. Saat",
    title: "Gerçek Veri Hasadı",
    description:
      "TÜİK, ETBİS ve BDDK verileri derlenir; canlı pazaryeri fiyatları, müşteri şikâyetleri, web vitrini ve 50+ gündür çalışan rakip reklamları taranır.",
  },
  {
    time: "18 – 42. Saat",
    title: "Otonom Küre Çarpışma Testi",
    description:
      "Hedef alt bölgelerde ve 32 demografik hücrede 640–2.500 otonom sentetik alıcıyla binlerce paralel pazar senaryosu çalıştırılır.",
  },
  {
    time: "42 – 58. Saat",
    title: "Tersine Risk ve Kırılganlık Testi",
    description:
      "4 aşamalı risk filtresi ve 25 tüketici davranış eğilimiyle işin kırılgan noktaları, gelir grubu itirazları ve fiyat/güven engelleri çıkarılır.",
  },
  {
    time: "58 – 72. Saat",
    title: "Bütçe Kalkanı ve Aksiyon Planı",
    description:
      "Çoklu reklam bütçesi dağılımı, reklam yorgunluğu sınırı, 100 üzerinden geçer not ve 6 haftalık uygulanabilir eylem planı teslim edilir.",
  },
];

const POST_72_CYCLE = [
  {
    phase: "1. Hafta — Kurulum ve İmaj Hizalama",
    description:
      "Alıcı itirazlarına göre web vitrininiz, teklif diliniz ve reklam-pazarlama araçlarınız hizalanır; çoklu kanal bütçe planınız ve talep ederseniz aktif kampanyalarınız devreye alınır.",
  },
  {
    phase: "15. Gün — Hızlı Saha Nabzı",
    description:
      "İlk iki haftalık gerçek tepkiler ölçülür; reklam yorgunluğu başlamadan önce önlemler almanız ve bütçeyi çalışan kanallara kaydırmanız sağlanır.",
  },
  {
    phase: "Ay Sonu — Gerçek Satış Verisiyle Kalibrasyon",
    description:
      "Gerçekleşen satış ve talep sonuçları sisteme geri beslenir; reklam, organik ve ağızdan ağıza etkiler ayrıştırılarak yeni ayın stratejisi keskinleştirilir.",
  },
];

const DELIVERABLES = [
  {
    num: "01",
    title: "100 Üzerinden Pazar ve Risk Geçer Notu",
    description:
      "Projeniz, ürününüz veya kampanyanız için net bir puan ve gerekçeli \"Devam Et / Revize Et / Durdur\" karar özeti.",
  },
  {
    num: "02",
    title: "32 Demografik Hücre İtiraz ve Fiyat Haritası",
    description:
      "Hangi gelir ve yaş grubunun ürünü neden beğendiği, hangi noktada vazgeçtiği ve en yüksek dönüşümlü fiyat/paket kurgusu.",
  },
  {
    num: "03",
    title: "Çoklu Reklam Bütçesi ve Doygunluk Planı",
    description:
      "Hangi dijital kanala ne kadar bütçe ayrılması gerektiği, reklam yorgunluğunun kaçıncı günde başlayacağı ve boşa gidecek harcama sınırları.",
  },
  {
    num: "04",
    title: "Dijital Vitrin İyileştirme Listesi ve 6 Haftalık Eylem Planı",
    description:
      "Müşterinin gerçek itirazlarını kapatan net iletişim mesajları, web/teklif düzenleme rehberi ve ilk 6 haftalık adım adım uygulama planı.",
  },
  {
    num: "05",
    title: "Canlı Saha Kalibrasyonu Altyapısı",
    description:
      "15. gün nabzı ve ay sonu gerçek satış verisi eşleştirmesiyle sonraki ayların stratejisini sürekli keskinleştiren takip düzeni.",
  },
];

const APPLICATION_AREAS = [
  {
    area: "1. Yeni Ürün Geliştirme",
    risk: "Müşterinin almayacağı bir ürün için kalıp, hammadde, ambalaj ve stok sermayesi bağlama riski",
    gain: "Üretime geçmeden önce hangi ürün özelliklerinin sevildiğini, ideal fiyat bandını ve en çok satacak paket/set kurgusunu netleştirir.",
  },
  {
    area: "2. Yatırım ve Yeni Girişim",
    risk: "Yeni bir iş koluna, makine/hat yatırımına veya bayilik ağına körlemesine sermaye yatırma riski",
    gain: "İş modelinin kör noktalarını, olası başarısızlık sebeplerini, müşteri edinme zorluklarını ve gerçekçi geri dönüş sınırını önceden gösterir.",
  },
  {
    area: "3. Ar-Ge ve İnovasyon",
    risk: "Mühendislik ekiplerinin tüketicinin bedel ödemeyeceği özellikler için aylar harcaması riski",
    gain: "Ar-Ge kaynağını müşterinin gerçekten değer verdiği çözümlere yönlendirir; ürünü henüz tasarım aşamasındayken piyasa gerçeğine göre revize ettirir.",
  },
  {
    area: "4. Reklam ve Pazarlama Verimliliği",
    risk: "Yanlış kanalda, zayıf dijital vitrinle veya kitle reklama doyduktan sonra bütçenin boşa akması riski",
    gain: "Dijital kanallarda ideal bütçe dağılımını, yüksek dönüşümlü mesajları, reklam yorgunluğu sınırını ve isteğe bağlı aktif reklam yönetimini sağlar.",
  },
  {
    area: "5. Lansman, Yeni Pazar ve İhracat",
    risk: "Yeni bir şehirde veya Avrupa/Amerika pazarında depo, fuar, lojistik ve tanıtım bütçesinin yanması riski",
    gain: "Türkiye (8), Avrupa (6) ve Amerika (6) alt bölgelerindeki yerel alıcı itirazlarını, fiyat algısını ve rekabet bariyerlerini harcama öncesi test eder.",
  },
];

const METHOD_COMPARISON = [
  {
    criterion: "Sonuç Süresi",
    ai: "Anlık (saha verisiz ve yüzeysel)",
    traditional: "6 – 8 Hafta",
    nevoasis: "72 Saat (3 İş Günü — 15x Daha Hızlı)",
  },
  {
    criterion: "Veri Kaynağı",
    ai: "Genel internet metinleri",
    traditional: "Sınırlı manuel anket / odak grubu",
    nevoasis: "TÜİK, ETBİS, BDDK + canlı pazaryeri, şikâyet ve rakip verileri",
  },
  {
    criterion: "Yaklaşım Tarzı",
    ai: "Kullanıcıyı memnun eden aşırı iyimser yanıtlar",
    traditional: "Geçmişe dönük statik yorumlar",
    nevoasis: "Tersine Risk Testi: Başarısızlık nedenlerini önceden gösterir",
  },
  {
    criterion: "Maliyet Avantajı",
    ai: "Düşük ama hatalı kararla yüksek zarar riski",
    traditional: "Ülke başına yüksek araştırma bütçesi",
    nevoasis: "Geleneksel yöntemlere kıyasla %70 – %90 maliyet avantajı",
  },
  {
    criterion: "Reklam & Süreklilik",
    ai: "Yok",
    traditional: "Yok (tek seferlik rapor)",
    nevoasis:
      "Çoklu bütçe planı, imaj hizalama, aktif yönetim ve canlı kalibrasyon",
  },
  {
    criterion: "Veri Gizliliği",
    ai: "Açık sistemlere veri sızma riski",
    traditional: "Sözleşmeye bağlı",
    nevoasis: "Yerli, tamamen kapalı devre ve KVKK uyumlu şifreli altyapı",
  },
];

const GOVERNANCE_CARDS = [
  {
    title: "KVKK Uyumlu Yerli & Kapalı Devre Altyapı",
    description:
      "Henüz piyasaya çıkmamış ürün fikirleriniz, maliyet tablolarınız, ihracat hedefleriniz ve müşteri kayıtlarınız hiçbir açık yapay zekâ platformuna aktarılmaz; yalnızca kurumunuza özel kapalı devre alanda işlenir.",
  },
  {
    title: "Medya Bütçesinde Tam Şeffaflık",
    description:
      "Aktif reklam yönetimi tercih eden firmalarda dahi reklam harcamaları doğrudan firmanızın kendi hesaplarından platformlara ödenir; NEV Dijital medya bütçenize dokunmaz.",
  },
  {
    title: "Net Sorumluluk Sınırı",
    description:
      "Ticari operasyon ve nihai yatırım kararı her zaman firmanızdadır. Bizim görevimiz, gerçek verilerle erken riskleri göstermek, dijital vitrininizi hizalamak, bütçenizi verimli yönetmek ve saha verisiyle stratejinizi canlı tutmaktır.",
  },
  {
    title: "Ekosistem Bütünlüğü",
    description:
      "NevOasis ile büyüme kararını netleştiren firmalar, operasyonları büyüdüğünde mevcut muhasebe veya ERP programlarını değiştirmeden NevCore ve NevPilot ürünlerimizle tek merkezde birleşebilir.",
  },
];

const AUDIENCE_LIST = [
  "Üretim, Fabrika ve İhracat Firmaları: Yeni ürüne kalıp yaptırmadan veya Avrupa/Amerika pazarına açılmadan önce yerel alıcı itirazlarını ve fiyat dengesini görmek isteyen sanayiciler.",
  "E-Ticaret, Perakende ve Markalar: Reklam bütçesini verimsiz kampanyalarda eritmek istemeyen, dijital vitrinini ve dönüşüm oranını canlı veriyle büyütmek isteyen markalar.",
  "Ajanslar ve Pazarlama Ekipleri: Müşterilerine kampanya yayına alınmadan önce 72 saatlik bütçe kalkanı ve dönüşüm odaklı imaj yönlendirmesi sunmak isteyen ekipler.",
  "Startuplar ve Ar-Ge Merkezleri: Yüksek geliştirme ve lansman maliyetine girmeden önce ürün-pazar uyumunu ve fiyat kabulünü ölçülebilir verilerle doğrulamak isteyen girişimler.",
];

export function NevOasisPageContent() {
  const otherProducts = PRODUCT_SUMMARIES.filter((p) => p.id !== "nevoasis");

  const selectPartnershipTopic = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("nev:select-topic", {
          detail: "Kurumsal İş Birliği & Ortak Doğrulama Merkezi",
        })
      );
    }
  };

  return (
    <>
      {/* BÖLÜM 1: KAPAK (HERO) */}
      <section className="relative overflow-hidden bg-[#0F172A] pt-10 pb-14 text-white sm:pt-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="dot-matrix-dark pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#urunler"
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold text-slate-300 transition-colors hover:text-[#F59E0B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tüm Ürünlere Dön</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Sol Sütun */}
            <div className="min-w-0 lg:col-span-6">
              <div className="mb-5 inline-flex items-center rounded-xl bg-slate-200/95 px-3.5 py-2">
                <BrandImage
                  src="/brand/nev-oasis-logo.png"
                  alt="NevOasis — Stratejik Karar Mimarisi"
                  width={240}
                  height={56}
                  className="h-10 w-auto max-w-[230px] object-contain"
                  fallbackNode={
                    <span className="font-display text-lg font-bold text-[#0F172A]">
                      NEVOASIS
                    </span>
                  }
                />
              </div>

              <h1 className="font-display text-3xl font-semibold leading-[1.18] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-4xl lg:text-[40px]">
                NevOasis:{" "}
                <span className="text-[#F59E0B]">
                  Bütçenizi Korumakla Kalmayın, Canlı Veriyle Yönetin.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Kalıba, stoka, Ar-Ge sürecine, yeni pazar açılımına veya reklam
                bütçesine büyük sermaye bağlamadan önce gerçek piyasanın vereceği
                tepkisini 72 saatte güvenli test ortamında görün. Ardından
                dijital vitrininizi alıcı itirazlarına göre hizalayın, çoklu
                reklam bütçenizi planlayıp talep ederseniz aktif yönetelim ve 15
                günlük saha nabzıyla her ay canlı olarak optimize edelim.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:flex-nowrap">
                <Link
                  href="#iletisim"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F59E0B] px-5 py-3 text-[13.5px] font-semibold text-[#0F172A] shadow-sm transition-colors hover:bg-[#FBBF24]"
                >
                  <span>Ücretsiz Ön İnceleme Talep Edin</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#calisma-akisi"
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-5 py-3 text-[13.5px] font-semibold text-[#0F172A] transition-colors hover:bg-slate-100"
                >
                  72 Saatlik Süreci İnceleyin
                </Link>
              </div>
            </div>

            {/* Sağ Sütun — Temel Sistem Göstergeleri */}
            <div className="min-w-0 lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white p-6 text-[#0F172A] shadow-2xl sm:p-7">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-[#F59E0B]"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <p
                    className="font-display text-base font-semibold !text-slate-900"
                    style={{ color: "#0F172A" }}
                  >
                    Temel Sistem Göstergeleri
                  </p>
                  <span className="rounded-full bg-[#F59E0B] px-3 py-1 text-[11px] font-semibold whitespace-nowrap text-[#0F172A]">
                    Canlı Altyapı
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {HERO_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                    >
                      <p className="text-[11px] font-semibold text-[#64748B]">
                        {m.label}
                      </p>
                      <p className="mt-1.5 font-display text-base font-bold text-[#B45309]">
                        {m.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                        {m.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 2: NEDEN ÇARPIŞMA TESTİ? */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              NEDEN ÇARPIŞMA TESTİ?
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
              style={{ color: "#0F172A" }}
            >
              Yeni Bir Otomobili Test Etmeden Otoyola Çıkarmıyorsanız,
              Sermayenizi Neden Test Etmeden Piyasaya Sürüyorsunuz?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              Bir üretici, sanayici veya marka yöneticisi yeni bir ürüne kalıp
              yaptırmadan, Ar-Ge projesine aylarını vermeden, yurt dışına
              açılmadan ya da reklam bütçesine on binlerce dolar bağlamadan
              önce tek bir sorunun cevabını bilmek ister: &ldquo;Bu adımı
              attığımızda gerçek müşteriler nasıl tepki verecek ve paramızı
              nerede kaybedebiliriz?&rdquo; İktisat biliminin uzun yıllardır
              kanıtladığı temel bir karar gerçeği vardır: İşletmeler için yeni
              bir kazanç ihtimalindense, eldeki sermayenin yanlış bir
              yatırımda yanmasını engellemek 2,5 kat daha kritiktir.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-rose-200/80 bg-[#FFFBFB] p-6">
              <h3
                className="font-display text-base font-semibold !text-slate-900 sm:text-lg"
                style={{ color: "#0F172A" }}
              >
                Standart Yapay Zekâ Araçları (Aşırı İyimserlik Tuzağı)
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Günlük hayatta kullanılan açık yapay zekâ araçları kullanıcıyı
                memnun etmek üzere tasarlanmıştır. Ellerinde güncel satış hacmi,
                bölgesel gelir verisi veya gerçek müşteri şikâyetleri olmadığı
                için çoğunlukla &ldquo;Harika bir fikir, kesin tutar!&rdquo;
                yanıtı verir ve sahadaki gerçek engelleri gizler; üstelik ticari
                sırlarınızın açık sistemlere taşınma riskini doğurur.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3
                className="font-display text-base font-semibold !text-slate-900 sm:text-lg"
                style={{ color: "#0F172A" }}
              >
                Geleneksel Pazar Araştırmaları (Yüksek Maliyet ve Uzun Bekleme)
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Klasik anket ve odak grubu çalışmaları ülke başına yüksek
                bütçeler ve 6 ila 8 hafta bekleme süresi gerektirir. Rapor
                masanıza ulaştığında piyasa koşulları, fiyatlar ve rakipler
                çoktan değişmiş olur.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-[#FFFBEB] p-6">
            <h3
              className="font-display text-base font-semibold !text-slate-900 sm:text-lg"
              style={{ color: "#0F172A" }}
            >
              Otomobil Çarpışma Testi Mantığıyla Çalışan Yaşayan Sistem
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Mühendisler yeni bir araç tasarladığında onu doğrudan otoyola
              çıkarıp kaza yapmasını beklemez; önce kapalı bir test merkezinde
              çarpışma testine sokarak tamponun nereden kırıldığını, frenin
              nerede yetersiz kaldığını görür ve araç yola çıkmadan tüm zayıf
              noktaları düzeltirler. NevOasis, işletmenizin yeni ürünü,
              yatırımı, Ar-Ge projesi, ihracat planı veya reklam kampanyası için
              kurulmuş dijital çarpışma testidir. Ancak rafa kalkan statik bir
              test raporuyla yetinmez; tespit edilen zayıf noktaları web
              sitenizde, teklif dilinizde ve reklam araçlarınızda hizalayıp
              sahadaki gerçek satış verileriyle her ay canlı olarak yönetmenizi
              sağlar.
            </p>
          </div>
        </div>
      </section>

      {/* BÖLÜM 3: 6 KATMANLI VERİ MİMARİSİ & 3 DOĞRULAMA DERİNLİĞİ */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              VERİ MİMARİSİ
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
              style={{ color: "#0F172A" }}
            >
              Hazır Şablon Yok: Her Proje İçin Sıfırdan &ldquo;Terzi İşi
              Kalibrasyon&rdquo;
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Bir pazar analizinin isabet oranı, içine konulan bilginin
              gerçekliğine bağlıdır. NevOasis hiçbir sektöre aynı hazır kalıbı
              giydirmez; analize başlamadan önce hedef pazarınızdaki resmi kurum
              istatistiklerini ve canlı piyasa verilerini 6 ayrı katmanda
              sıfırdan derler.
            </p>
          </div>

          <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F172A] text-[11px] font-semibold tracking-[0.08em] text-white uppercase">
                  <th className="w-[24%] py-3.5 pl-5 pr-5">VERİ KATMANI</th>
                  <th className="w-[38%] py-3.5 pr-5">
                    KULLANILAN GERÇEK KAYNAKLAR
                  </th>
                  <th className="w-[38%] py-3.5 pr-5">
                    KARARINIZA SAĞLADIĞI SOMUT KATKI
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {DATA_LAYERS.map((row, idx) => (
                  <tr
                    key={row.layer}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                  >
                    <td className="min-w-0 py-4 pl-5 pr-5 align-top font-semibold whitespace-normal break-words text-[#0F172A]">
                      {row.layer}
                    </td>
                    <td className="min-w-0 py-4 pr-5 align-top leading-relaxed whitespace-normal break-words text-[#475569]">
                      {row.sources}
                    </td>
                    <td className="min-w-0 py-4 pr-5 align-top leading-relaxed whitespace-normal break-words text-[#0F172A]">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10">
            <h3
              className="font-display text-lg font-semibold !text-slate-900 sm:text-xl"
              style={{ color: "#0F172A" }}
            >
              İhtiyacınıza Göre 3 Veri Doğrulama Derinliği
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {VERIFICATION_DEPTHS.map((d) => (
                <div
                  key={d.title}
                  className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold whitespace-nowrap text-[#065F46]">
                      {d.badge}
                    </span>
                    <h4
                      className="mt-3 font-display text-base font-semibold !text-slate-900"
                      style={{ color: "#0F172A" }}
                    >
                      {d.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {d.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 4: OTONOM KÜREMİZ VE İLERİ OLASILIK MİMARİSİ */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              OTONOM KÜREMİZ
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
              style={{ color: "#0F172A" }}
            >
              640 ila 2.500 Otonom Alıcıyla Gerçekçi Piyasa Ortamı
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Veriler toplandıktan sonra NevOasis, Otonom Küremiz adını
              verdiğimiz kontrollü dijital pazar ortamını kurar. Bunu, içinde
              farklı yaşlarda, farklı gelir düzeylerinde ve farklı şehirlerde
              yaşayan yüzlerce gerçekçi müşterinin bulunduğu canlı bir test
              pazarı gibi düşünebilirsiniz.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SPHERE_FEATURES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <h3
                  className="font-display text-base font-semibold !text-slate-900 sm:text-lg"
                  style={{ color: "#0F172A" }}
                >
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÖLÜM 5: TERSİNE RİSK VE KIRILGANLIK TESTİ */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              TERSİNE RİSK TESTİ
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
              style={{ color: "#0F172A" }}
            >
              Övgü Değil Gerçek Koruma: İşin Nasıl Başarısız Olacağını Önceden
              Gösterir
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Başarılı bir ticari kararın ilk adımı, projenin neden satacağını
              hayal etmek değil, önce başarısız olma yollarını kapatmaktır.
              NevOasis ürününüzü övmek yerine 4 aşamalı risk filtresi ve 25
              temel tüketici davranış eğilimi üzerinden tarayarak hangi müşteri
              grubunun hangi noktada satın almaktan vazgeçeceğini harcama
              öncesi ortaya koyar.
            </p>
          </div>

          <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F172A] text-[11px] font-semibold tracking-[0.08em] text-white uppercase">
                  <th className="w-[16%] py-3.5 pl-5 pr-5">GELİR GRUBU</th>
                  <th className="w-[12%] py-3.5 pr-5">NÜFUS PAYI</th>
                  <th className="w-[36%] py-3.5 pr-5">
                    OTONOM KÜREMİZDE ÖNE ÇIKAN ALICI İTİRAZLARI
                  </th>
                  <th className="w-[36%] py-3.5 pr-5">
                    KARAR VERİCİ İÇİN SOMUT ÇIKARIM
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {INCOME_OBJECTIONS.map((row, idx) => (
                  <tr
                    key={row.group}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                  >
                    <td className="min-w-0 py-4 pl-5 pr-5 font-semibold whitespace-normal break-words text-[#0F172A]">
                      {row.group}
                    </td>
                    <td className="py-4 pr-5 font-bold whitespace-nowrap text-[#B45309]">
                      {row.share}
                    </td>
                    <td className="min-w-0 py-4 pr-5 leading-relaxed whitespace-normal break-words text-[#475569]">
                      {row.objection}
                    </td>
                    <td className="min-w-0 py-4 pr-5 leading-relaxed whitespace-normal break-words text-[#0F172A]">
                      {row.takeaway}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BÖLÜM 6: DİJİTAL İMAJ, ÇOKLU REKLAM BÜTÇESİ & REKLAM YORGUNLUĞU KALKANI */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              SAHA UYGULAMASI &amp; BÜTÇE KALKANI
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
              style={{ color: "#0F172A" }}
            >
              Teşhisi Sahaya Taşıyoruz: Hizalanmış Dijital Vitrin ve Verimli
              Reklam Yönetimi
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3
                className="font-display text-base font-semibold !text-slate-900 sm:text-lg"
                style={{ color: "#0F172A" }}
              >
                Dijital İmaj ve Mesaj Hizalama
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Tersine Risk testinde ortaya çıkan gerçek müşteri itirazlarını
                kapatacak şekilde web sitenizi, ürün sayfalarınızı, teklif
                dilinizi ve reklam-pazarlama araçlarınızı yönlendiriyoruz.
                Müşteriyi satın alma aşamasında durduran güven açıkları reklam
                yayına girmeden giderilir.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <h3
                className="font-display text-base font-semibold !text-slate-900 sm:text-lg"
                style={{ color: "#0F172A" }}
              >
                Çoklu Reklam Bütçesi Planlama ve Aktif Yönetim
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Her dijital reklam kanalının erişim maliyeti, satın alma niyeti
                ve doygunluk hızı farklıdır. NevOasis bütçenizi kanallar arasında
                gerçek dönüşüm potansiyeline göre paylaştırır; talep eden
                firmalarda ise bu plan doğrultusunda reklam hesaplarını ve
                kampanyaları doğrudan aktif olarak yönetiriz.
              </p>
            </div>
          </div>

          {/* 6 Dijital Kanal Karakteri */}
          <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F172A] text-[11px] font-semibold tracking-[0.08em] text-white uppercase">
                  <th className="w-[30%] py-3.5 pl-5 pr-5">DİJİTAL KANAL</th>
                  <th className="w-[70%] py-3.5 pr-5">
                    KANAL KARAKTERİ VE ÖLÇÜLEN VERİMLİLİK
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {CHANNELS.map((c, idx) => (
                  <tr
                    key={c.name}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                  >
                    <td className="min-w-0 py-3.5 pl-5 pr-5 font-semibold whitespace-normal break-words text-[#0F172A]">
                      {c.name}
                    </td>
                    <td className="min-w-0 py-3.5 pr-5 leading-relaxed whitespace-normal break-words text-[#475569]">
                      {c.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Reklam Yorgunluğu ve Bütçe Kalkanı Örnek Vakası */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
            <h3
              className="font-display text-lg font-semibold !text-slate-900 sm:text-xl"
              style={{ color: "#0F172A" }}
            >
              Reklam Yorgunluğu ve Bütçe Kalkanı (Örnek Vaka Analizi)
            </h3>
            <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-[#475569]">
              En sevdiğiniz şarkıyı bile günde 20 kez üst üste dinlediğinizde
              kapatırsınız. Pazarlamada buna Reklam Yorgunluğu denir: Hedef
              kitle belirli bir günden sonra reklama körleşir ve o sınır
              geçildikten sonra harcanan her kuruş neredeyse hiç ek satış
              getirmeden boşa gider. Aşağıdaki örnek senaryoda ayda $15.000
              reklam bütçesi planlayan bir firma için NevOasis, 43. günde ve
              $6.500 sınırında doygunluk başlayacağını önceden tespit ediyor.
            </p>

            <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6">
                <AdFatigueChart />
              </div>

              <div className="min-w-0 overflow-x-auto rounded-2xl border border-slate-200 bg-white lg:col-span-6">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#0F172A] text-[11px] font-semibold tracking-[0.06em] text-white uppercase">
                      <th className="py-3 pl-4 pr-3">BÜTÇE</th>
                      <th className="py-3 pr-3">SATIŞ ETKİSİ</th>
                      <th className="py-3 pr-3">EK VERİM</th>
                      <th className="py-3 pr-4">DURUM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {FATIGUE_ROWS.map((r) => (
                      <tr
                        key={r.budget}
                        className={
                          r.highlight
                            ? "bg-amber-50 font-semibold text-[#0F172A]"
                            : "bg-white text-[#475569]"
                        }
                      >
                        <td className="py-2.5 pl-4 pr-3 whitespace-nowrap text-[#0F172A]">
                          {r.budget}
                        </td>
                        <td className="py-2.5 pr-3 whitespace-nowrap">
                          {r.impact}
                        </td>
                        <td className="py-2.5 pr-3 whitespace-nowrap">
                          {r.marginal}
                        </td>
                        <td className="min-w-0 py-2.5 pr-4 whitespace-normal break-words">
                          {r.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-amber-200 bg-[#FFFBEB] px-5 py-4 text-sm leading-relaxed text-[#0F172A]">
              <strong>Vaka Özeti:</strong> Firma bu eşiği harcama yapmadan önce
              gördüğünde, $6.500 sınırında frene basar veya mesajını zamanında
              yeniler; böylece $8.500&apos;lık verimsiz harcamayı daha ilk aydan
              engeller.
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 7: 72 SAATTEN AYLIK CANLI KALİBRASYONA */}
      <section
        id="calisma-akisi"
        className="scroll-mt-24 bg-[#0F172A] py-12 text-white lg:py-14"
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F59E0B] uppercase">
              72 SAAT TEŞHİS &amp; AYLIK CANLI RİTİM
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-3xl">
              İlk 72 Saatlik 4 Aşamalı Teşhis ve Her Ay Kalibre Edilen Sistem
            </h2>
          </div>

          {/* 4'lü Yatay Zaman Kartı */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOURS_72.map((item) => (
              <div
                key={item.time}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#1E293B] p-5"
              >
                <span className="inline-flex w-fit rounded-full bg-[#F59E0B] px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap text-[#0F172A]">
                  {item.time}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* 72 Saat Sonrası Canlı Döngü */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {POST_72_CYCLE.map((c) => (
              <div
                key={c.phase}
                className="rounded-2xl border border-white/10 bg-[#162032] p-5"
              >
                <h3 className="font-display text-sm font-semibold text-[#38BDF8] sm:text-base">
                  {c.phase}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÖLÜM 7B: 5 SOMUT TESLİMAT */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3
            className="font-display text-xl font-semibold !text-slate-900 sm:text-2xl"
            style={{ color: "#0F172A" }}
          >
            72 Saat Sonunda Elinize Ne Geçer? (5 Somut Teslimat)
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DELIVERABLES.map((d) => (
              <div
                key={d.num}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF3C7] text-xs font-bold text-[#B45309]">
                  {d.num}
                </span>
                <h4
                  className="mt-3 font-display text-base font-semibold !text-slate-900"
                  style={{ color: "#0F172A" }}
                >
                  {d.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {d.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÖLÜM 8: 5 STRATEJİK UYGULAMA ALANI VE SANAYİCİ ÖRNEĞİ */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              UYGULAMA ALANLARI
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
              style={{ color: "#0F172A" }}
            >
              NevOasis Hangi Alanlarda Somut Koruma Sağlar?
            </h2>
          </div>

          <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F172A] text-[11px] font-semibold tracking-[0.08em] text-white uppercase">
                  <th className="w-[24%] py-3.5 pl-5 pr-5">UYGULAMA ALANI</th>
                  <th className="w-[38%] py-3.5 pr-5">
                    ÖNLEDİĞİ TEMEL SERMAYE RİSKİ
                  </th>
                  <th className="w-[38%] py-3.5 pr-5">
                    NEVOASIS 72 SAATTE NE KAZANDIRIR?
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {APPLICATION_AREAS.map((row, idx) => (
                  <tr
                    key={row.area}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                  >
                    <td className="min-w-0 py-4 pl-5 pr-5 font-semibold whitespace-normal break-words text-[#0F172A]">
                      {row.area}
                    </td>
                    <td className="min-w-0 py-4 pr-5 leading-relaxed whitespace-normal break-words text-[#475569]">
                      {row.risk}
                    </td>
                    <td className="min-w-0 py-4 pr-5 leading-relaxed whitespace-normal break-words text-[#0F172A]">
                      {row.gain}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Sahadan Somut Örnek Kartı */}
          <div className="mt-8 rounded-3xl border border-amber-200 bg-[#FFFBEB] p-6 sm:p-8">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B45309] uppercase">
              SAHADAN SOMUT ÖRNEK · %5 AKILLI KORUMA MANTIĞI
            </p>
            <h3
              className="mt-2 font-display text-xl font-semibold !text-slate-900 sm:text-2xl"
              style={{ color: "#0F172A" }}
            >
              Bir Üretici NevOasis İle $40.000&apos;lık Sermayesini Nasıl Korur?
            </h3>
            <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-[#475569]">
              Anadolu&apos;da üretim yapan bir sanayi firması, yeni geliştirdiği
              ürününü hem Türkiye pazaryerlerinde hem de Almanya pazarında
              satışa çıkarmayı planlıyor. Kalıp, ilk parti üretim, ambalaj,
              lojistik ve tanıtım için yaklaşık $40.000 bütçe ayırmış durumda.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-amber-200/80 bg-white p-5">
                <p className="text-xs font-bold text-[#B45309]">
                  Almanya Bulgusu
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Orta gelir grubunun ürün kalitesinden değil, garanti süresi ve
                  satış sonrası güvence belirsizliğinden çekindiği ortaya
                  çıkıyor.
                </p>
              </div>
              <div className="rounded-2xl border border-amber-200/80 bg-white p-5">
                <p className="text-xs font-bold text-[#2563EB]">
                  Türkiye Bulgusu
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  C2 gelir grubunun tekli ürün paketi yerine yedek parçalı seti
                  %35 daha fazla tercih ettiği tespit ediliyor.
                </p>
              </div>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                <p className="text-xs font-bold text-[#065F46]">
                  Korunan Ana Sermaye (%95)
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]">
                  Firma tek kuruşu boşa harcamadan ambalajını, garanti mesajını
                  ve set kurgusunu revize ederek sahaya çıkıyor; bütçesinin
                  küçük bir kısmını (~%5) akıllı koruma gibi kullanarak
                  $40.000&apos;lık sermayesinin %95&apos;ini güvence altına
                  alıyor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 9: YÖNTEMLERİN KARŞILAŞTIRMASI & 4 KURUMSAL GÜVENCE */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
              KARAR MASASINDA NET FARK
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
              style={{ color: "#0F172A" }}
            >
              Yöntemlerin Karşılaştırması ve Şeffaflık İlkelerimiz
            </h2>
          </div>

          <div className="mt-7 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0F172A] text-[11px] font-semibold tracking-[0.07em] text-white uppercase">
                  <th className="w-[18%] py-3.5 pl-5 pr-5">KRİTER</th>
                  <th className="w-[24%] py-3.5 pr-5 text-slate-300">
                    STANDART YAPAY ZEKÂ ARAÇLARI
                  </th>
                  <th className="w-[26%] py-3.5 pr-5 text-slate-300">
                    GELENEKSEL PAZAR ARAŞTIRMASI
                  </th>
                  <th className="w-[32%] py-3.5 pr-5 text-[#F59E0B]">
                    NEVOASIS (NEV DİJİTAL)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {METHOD_COMPARISON.map((row, idx) => (
                  <tr
                    key={row.criterion}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                  >
                    <td className="min-w-0 py-4 pl-5 pr-5 font-semibold whitespace-normal break-words text-[#0F172A]">
                      {row.criterion}
                    </td>
                    <td className="min-w-0 py-4 pr-5 leading-relaxed whitespace-normal break-words text-[#475569]">
                      {row.ai}
                    </td>
                    <td className="min-w-0 py-4 pr-5 leading-relaxed whitespace-normal break-words text-[#475569]">
                      {row.traditional}
                    </td>
                    <td className="min-w-0 bg-amber-50/50 py-4 pr-5 leading-relaxed font-medium whitespace-normal break-words text-[#0F172A]">
                      {row.nevoasis}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {GOVERNANCE_CARDS.map((g) => (
              <div
                key={g.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
                  <div>
                    <h3
                      className="font-display text-base font-semibold !text-slate-900"
                      style={{ color: "#0F172A" }}
                    >
                      {g.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {g.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BÖLÜM 10: KİMLER İÇİN UYGUN?, DİĞER ÜRÜNLER & ORTAK DOĞRULAMA MERKEZİ */}
      <section className="bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h2
                className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] !text-slate-900 [text-wrap:balance] sm:text-3xl"
                style={{ color: "#0F172A" }}
              >
                NevOasis Hangi Kurumlar İçin Kritik Değer Üretir?
              </h2>
              <ul className="mt-6 space-y-3.5">
                {AUDIENCE_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#475569]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                  Ekosistemdeki Diğer Ürünlerimiz
                </p>
                <div className="mt-4 space-y-3">
                  {otherProducts.map((other) => (
                    <Link
                      key={other.id}
                      href={other.href}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: other.accentColor }}
                        />
                        <span>
                          {other.name} —{" "}
                          <span className="font-normal text-[#475569]">
                            {other.id === "nevpilot"
                              ? "Sosyal Medya Yönetim Otomasyonu"
                              : "Operasyon & Entegrasyon Yönetimi"}
                          </span>
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#64748B]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Kurumsal İş Birliği Bandı */}
          <div className="mt-10 rounded-3xl bg-[#0F172A] p-7 text-white shadow-xl sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-3.5 py-1 text-[11px] font-semibold tracking-[0.1em] text-[#0F172A] uppercase">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>KURUMSAL İŞ BİRLİĞİ PROGRAMI</span>
                </div>

                <h3 className="mt-4 max-w-3xl font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-white [text-wrap:balance] sm:text-3xl">
                  İş Dernekleri, İhracatçı Birlikleri ve Ajanslar İçin Ortak
                  Doğrulama Merkezi
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Sabit yazılım veya teknik ekip maliyeti üstlenmeden
                  üyelerinize veya müşterilerinize kendi kurumsal çatınız
                  altında pazar, ihracat ve reklam bütçesi doğrulama hizmeti
                  sunabilirsiniz. Karar öncesinde belirleyeceğiniz bir üye firma
                  veya proje için 72 saatte ücretsiz örnek çalışma yaparak
                  sistemin somut çıktısını birlikte değerlendirelim.
                </p>
              </div>

              <div className="flex lg:col-span-4 lg:justify-end">
                <Link
                  href="#iletisim"
                  onClick={selectPartnershipTopic}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F59E0B] px-5 py-2.5 text-[13px] font-semibold text-[#0F172A] shadow-sm transition-colors hover:bg-[#FBBF24]"
                >
                  <span>Ortak Doğrulama Merkezi Görüşmesi Planlayın</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
