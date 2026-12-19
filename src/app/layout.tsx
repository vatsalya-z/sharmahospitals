import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyBottomBar } from "@/components/layout/StickyBottomBar";
import { DesktopFloatingWidget } from "@/components/layout/DesktopFloatingWidget";
import { ScrollUI } from "@/components/common/ScrollUI";
import { BookingPopupModal } from "@/components/common/BookingPopupModal";
import { hospitalInfo } from "@/data/hospital";
import { getHospitalJsonLd, getWebsiteJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A6EBD",
};

export const metadata: Metadata = {
  metadataBase: new URL(hospitalInfo.siteUrl),
  title: {
    default: `${hospitalInfo.name} | Maternity & Children's Hospital in Amravati`,
    template: `%s | ${hospitalInfo.name}`,
  },
  description:
    "Sharma Children And Maternity Hospital in Rajapeth, Amravati provides dedicated maternity care, obstetrics, gynecology, women's healthcare, and pediatric care.",
  icons: {
    icon: "/images/Sharma Hospital Baby Care Logo.png",
    apple: "/images/Sharma Hospital Baby Care Logo.png",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "lpjuixwPpnQ-KHtrAj0xiyFUkt0Gax2L_czc0vMWbtg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hospitalJsonLd = getHospitalJsonLd();
  const websiteJsonLd = getWebsiteJsonLd();

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-[#536273]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0A6EBD] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Header />

        <main
          id="main-content"
          className="flex-1 pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0"
        >
          {children}
        </main>

        <Footer />
        <StickyBottomBar />
        <DesktopFloatingWidget />
        <BookingPopupModal />
        <ScrollUI />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />

        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K4JMQV5K"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
      </body>
    </html>
  );
}
