import type { ParticleConfig } from "@/types";

const PLACEHOLDER_PHONE = "6280000000000";

function parseSafeSiteUrl(rawUrl: string | undefined): string {
  const fallback = "http://localhost:3000";
  if (!rawUrl) return fallback;

  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return fallback;
    }
    return parsed.origin + parsed.pathname.replace(/\/$/, "");
  } catch {
    return fallback;
  }
}

function sanitizePhoneNumber(rawPhone: string | undefined): string {
  const digitsOnly = (rawPhone ?? "").replace(/\D/g, "");
  if (digitsOnly.length < 10 || digitsOnly === PLACEHOLDER_PHONE) {
    return "";
  }
  return digitsOnly;
}

const resolvedWhatsappNumber = sanitizePhoneNumber(
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
);

export const SITE_CONFIG = {
  brandName: "RizzFlow",
  fullTitle: "RizzFlow — Micro Web App Builder",
  creatorName: "Faris",
  copyrightYear: 2026,
  tagline: "Micro-website cepat jadi, bukan template pasaran.",
  description:
    "Portofolio resmi RizzFlow by Faris — membangun landing page, web profil bisnis, undangan digital interaktif, toko produk digital, dan aplikasi web ringan dalam 1–5 hari.",
  siteUrl: parseSafeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  whatsappNumber: resolvedWhatsappNumber,
  hasWhatsappNumber: resolvedWhatsappNumber.length >= 10,
  navLinks: [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "portfolio", label: "Portfolio", href: "#portfolio" },
    { id: "service", label: "Service", href: "#service" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],
  externalProfiles: [
    // Isi URL kanal pribadimu di sini; tautan yang kosong otomatis disembunyikan.
    { label: "GitHub", href: "" },
    { label: "Instagram", href: "" },
    { label: "LinkedIn", href: "" },
  ],
  particleConfig: {
    desktopCount: 1500,
    mobileCount: 600,
    maxDpr: 2,
    mobileMaxDpr: 1.5,
  } satisfies ParticleConfig,
} as const;