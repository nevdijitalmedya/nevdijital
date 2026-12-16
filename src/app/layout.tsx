import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nevdijital.com"),
  title: {
    default: "NEV Dijital | Kurumsal Dijital Dönüşüm, Özel Yazılım ve Akıllı Otomasyon",
    template: "%s | NEV Dijital",
  },
  description:
    "Kullandığınız muhasebe, satış ve operasyon programlarını birbiriyle konuşturuyor; tekrar eden işleri otomatikleştiriyor ve ticari kararlarınızı güvenceye alan akıllı yazılım ürünleri geliştiriyoruz.",
  keywords: [
    "NEV Dijital",
    "kurumsal dijital dönüşüm",
    "özel yazılım geliştirme",
    "iş otomasyonu",
    "sistem entegrasyonu",
    "NevOasis",
    "NevPilot",
    "İş Yönetim Kokpiti",
    "çift kasa finans yönetimi",
    "pazaryeri entegrasyonu",
  ],
  authors: [{ name: "NEV Dijital" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://nevdijital.com",
    siteName: "NEV Dijital",
    title: "NEV Dijital | Dağınık İşleri Tek Sisteme Bağlayın",
    description:
      "Dijital dönüşüm, özel yazılım, sistem entegrasyonu, otomasyon ve NevOasis, NevPilot, İş Yönetim Kokpiti B2B ürünleri.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#090D16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${plusJakartaSans.variable} ${inter.variable} dark`}
    >
      <body className="min-h-screen bg-base text-ink selection:bg-brand-indigo/30 selection:text-ink">
        {children}
      </body>
    </html>
  );
}

