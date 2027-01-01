import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nevdijital.com"),
  title: {
    default:
      "NEV Dijital | Kurumsal Dijital Dönüşüm, Özel Yazılım ve Otomasyon",
    template: "%s | NEV Dijital",
  },
  description:
    "Mevcut muhasebe, satış ve operasyon programlarınızı birbirine bağlıyor; tekrar eden işleri otomatikleştiriyor, arkasında gerçek teknik sorumluluk duran kurumsal yazılımlar geliştiriyoruz.",
  keywords: [
    "NEV Dijital",
    "kurumsal dijital dönüşüm",
    "özel yazılım geliştirme",
    "sistem denetimi ve güvenlik",
    "iş otomasyonu",
    "sistem entegrasyonu",
    "KVKK uyumlu yazılım",
    "NevOasis",
    "NevPilot",
    "NevCore",
  ],
  authors: [{ name: "NEV Dijital" }],
  icons: {
    icon: [{ url: "/brand/nev-favicon.png", type: "image/png" }],
    shortcut: [{ url: "/brand/nev-favicon.png", type: "image/png" }],
    apple: [{ url: "/brand/nev-favicon.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://nevdijital.com",
    siteName: "NEV Dijital",
    title: "NEV Dijital | Mevcut Sistemlerinizi Tek Merkezde Birleştirin",
    description:
      "Kurumsal dijital dönüşüm, özel yazılım, sistem denetimi ve NevOasis, NevPilot, NevCore B2B yazılım çözümleri.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#161B22",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#161D27] selection:bg-[#1C8BF2]/15 selection:text-[#161D27]">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
