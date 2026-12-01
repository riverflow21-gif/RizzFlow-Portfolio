import { SITE_CONFIG } from "@/config/site";
import type { BriefFormState, BriefValidationResult } from "@/types";

export const BRIEF_LIMITS = {
  clientNameMin: 3,
  clientNameMax: 80,
  detailsMin: 3,
  detailsMax: 600,
} as const;

export function validateBriefForm(form: BriefFormState): BriefValidationResult {
  const errors: BriefValidationResult["errors"] = {};
  const trimmedName = form.clientName.trim();
  const trimmedDetails = form.details.trim();

  if (!form.projectType) {
    errors.projectType = "Pilih jenis website yang ingin dibuat.";
  }

  if (!form.timeline) {
    errors.timeline = "Pilih perkiraan target waktu pengerjaan.";
  }

  if (trimmedName.length < BRIEF_LIMITS.clientNameMin) {
    errors.clientName = `Masukkan nama kamu minimal ${BRIEF_LIMITS.clientNameMin} karakter.`;
  } else if (trimmedName.length > BRIEF_LIMITS.clientNameMax) {
    errors.clientName = `Nama maksimal ${BRIEF_LIMITS.clientNameMax} karakter.`;
  }

  if (trimmedDetails.length < BRIEF_LIMITS.detailsMin) {
    errors.details = "Tuliskan gambaran singkat kebutuhan atau referensinya.";
  } else if (trimmedDetails.length > BRIEF_LIMITS.detailsMax) {
    errors.details = `Deskripsi maksimal ${BRIEF_LIMITS.detailsMax} karakter agar pesan tetap ringkas.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildBriefMessage(form: BriefFormState): string {
  const name = form.clientName.trim().slice(0, BRIEF_LIMITS.clientNameMax);
  const details = form.details.trim().slice(0, BRIEF_LIMITS.detailsMax);

  return [
    `Halo ${SITE_CONFIG.creatorName} (${SITE_CONFIG.brandName}), saya tertarik membuat micro-website.`,
    "",
    `• Nama: ${name}`,
    `• Jenis Web: ${form.projectType}`,
    `• Target Waktu: ${form.timeline}`,
    `• Kebutuhan / Referensi: ${details}`,
    "",
    "Boleh dibantu estimasi pengerjaan dan langkah awalnya?",
  ].join("\n");
}

export function buildWhatsAppUrl(
  form: BriefFormState,
  phoneNumber: string = SITE_CONFIG.whatsappNumber
): string | null {
  const cleanPhone = phoneNumber.replace(/\D/g, "");
  if (cleanPhone.length < 10) return null;

  const encodedMessage = encodeURIComponent(buildBriefMessage(form));
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export async function copyBriefToClipboard(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Lanjut ke fallback textarea jika izin clipboard ditolak
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}