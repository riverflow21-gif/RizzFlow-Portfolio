import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  alternates: {
    canonical: "/",
  },
  title: {
    default: SITE_CONFIG.fullTitle,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "RizzFlow",
    "Micro Web App Builder",
    "Jasa Landing Page Cepat",
    "Undangan Digital Custom",
    "Web Profil UMKM",
    "Web Kasir Sederhana",
  ],
  authors: [{ name: SITE_CONFIG.creatorName }],
  creator: SITE_CONFIG.creatorName,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    title: SITE_CONFIG.fullTitle,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.fullTitle,
    description: SITE_CONFIG.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#07080B",
  colorScheme: "dark",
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
      lang="id"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <body 
      suppressHydrationWarning
      className="min-h-svh bg-[#07080B] font-sans text-[#F4F4F5] antialiased selection:bg-white/20 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#F4F4F5] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#07080B] focus:shadow-xl"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}