"use client";

import { useEffect, useRef, useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MessageCircle,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE_CONFIG } from "@/config/site";
import { BRIEF_PROJECT_TYPES, BRIEF_TIMELINES } from "@/data/faq";
import {
  BRIEF_LIMITS,
  buildBriefMessage,
  buildWhatsAppUrl,
  copyBriefToClipboard,
  validateBriefForm,
} from "@/lib/brief";
import type {
  BriefFormState,
  BriefProjectType,
  BriefValidationResult,
} from "@/types";

const INITIAL_FORM: BriefFormState = {
  projectType: BRIEF_PROJECT_TYPES[0],
  timeline: BRIEF_TIMELINES[1],
  clientName: "",
  details: "",
};

export function BriefBuilderSection() {
  const [form, setForm] = useState<BriefFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<BriefValidationResult["errors"]>({});
  const [isCopied, setIsCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [prefillNotice, setPrefillNotice] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<{
        projectType?: BriefProjectType;
      }>;
      const incomingType = customEvent.detail?.projectType;
      if (!incomingType) return;

      setForm((prev) => ({ ...prev, projectType: incomingType }));
      setErrors((prev) => ({ ...prev, projectType: undefined }));
      const msg = `Jenis web otomatis dipilih: ${incomingType}`;
      setPrefillNotice(msg);
      setStatusMessage(msg);

      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
      noticeTimerRef.current = window.setTimeout(() => {
        setPrefillNotice(null);
      }, 4000);
    };

    window.addEventListener("rizzflow:prefill-brief", handlePrefill);

    return () => {
      window.removeEventListener("rizzflow:prefill-brief", handlePrefill);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof BriefFormState>(
    key: K,
    value: BriefFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSendWhatsApp = () => {
    if (!SITE_CONFIG.hasWhatsappNumber) {
      setStatusMessage(
        "Nomor WhatsApp belum dikonfigurasi. Gunakan tombol Salin Teks Brief."
      );
      return;
    }

    const result = validateBriefForm(form);
    if (!result.isValid) {
      setErrors(result.errors);
      setStatusMessage("Periksa kembali kolom brief yang masih belum lengkap.");
      return;
    }

    const whatsappUrl = buildWhatsAppUrl(form);
    if (!whatsappUrl) return;

    setStatusMessage("Membuka WhatsApp dengan draf brief kamu.");
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyBrief = async () => {
    const result = validateBriefForm(form);
    if (!result.isValid) {
      setErrors(result.errors);
      setStatusMessage("Periksa kembali kolom brief sebelum menyalin teks.");
      return;
    }

    const message = buildBriefMessage(form);
    const copied = await copyBriefToClipboard(message);
    if (!copied) {
      setStatusMessage("Gagal menyalin teks brief ke clipboard.");
      return;
    }

    setIsCopied(true);
    setStatusMessage("Teks brief berhasil disalin ke clipboard.");
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setIsCopied(false);
    }, 2500);
  };

  const previewText = buildBriefMessage({
    projectType: form.projectType,
    timeline: form.timeline,
    clientName: form.clientName.trim() || "[Nama kamu / Usaha]",
    details: form.details.trim() || "[Gambaran singkat kebutuhan web...]",
  });

  const activeProfiles = SITE_CONFIG.externalProfiles.filter(
    (profile) => profile.href.trim().length > 0
  );

  return (
    <section
      id="contact"
      className="scroll-mt-24 pb-16 pt-12 sm:pb-20 sm:pt-16"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <SectionHeading
            align="center"
            eyebrow="GET IN TOUCH"
            title="Contact Me"
            description="Punya ide micro-website atau butuh estimasi cepat? Susun brief singkat di bawah, lalu kirim langsung lewat WhatsApp atau salin teksnya."
          />
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri (5 col): Sticky di pembungkus luar agar tetap menemani saat mengetik */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollReveal variant="left" className="space-y-6">
              <GlassCard className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#CBD5E1]">
                    <Send className="h-3.5 w-3.5" />
                    Live Brief Preview
                  </span>
                  <span className="font-mono text-[10px] text-[#71717A]">
                    AUTO-FORMAT
                  </span>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#07080B]/85 p-4 font-mono text-xs leading-relaxed whitespace-pre-line text-[#D4D4D8]">
                  {previewText}
                </div>

                <p className="text-xs leading-relaxed text-[#71717A]">
                  Pratinjau di atas otomatis berubah mengikuti pilihanmu di
                  formulir sebelah kanan.
                </p>
              </GlassCard>

              <GlassCard className="space-y-4 p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#CBD5E1]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Direct Info</span>
                </div>

                <div className="space-y-2 text-sm text-[#A1A1AA]">
                  <p>
                    <span className="text-[#F4F4F5]">Respon cepat:</span>{" "}
                    Umumnya dibalas dalam beberapa jam pada jam aktif.
                  </p>
                  <p>
                    <span className="text-[#F4F4F5]">Lokasi kerja:</span> Remote
                    (melayani klien seluruh Indonesia).
                  </p>
                </div>

                {activeProfiles.length > 0 && (
                  <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {activeProfiles.map((profile) => (
                      <a
                        key={profile.label}
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E4E4E7] transition-colors hover:border-white/30 hover:text-white"
                      >
                        {profile.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </GlassCard>
            </ScrollReveal>
          </div>

          {/* Kolom Kanan (7 col): Form Mini Brief Builder */}
          <ScrollReveal variant="right" delay={0.08} className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8">
              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  handleSendWhatsApp();
                }}
                className="space-y-6"
              >
                <div role="status" aria-live="polite" className="sr-only">
                  {statusMessage}
                </div>

                {prefillNotice && (
                  <p
                    role="status"
                    className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs text-[#F4F4F5]"
                  >
                    {prefillNotice}
                  </p>
                )}

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium text-[#F4F4F5]">
                    1. Jenis micro-website yang dibutuhkan
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {BRIEF_PROJECT_TYPES.map((type) => {
                      const isSelected = form.projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => updateField("projectType", type)}
                          aria-pressed={isSelected}
                          className={[
                            "min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] cursor-pointer sm:text-sm",
                            isSelected
                              ? "border-[#F4F4F5] bg-[#F4F4F5] text-[#07080B]"
                              : "border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5]",
                          ].join(" ")}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                  {errors.projectType && (
                    <p role="alert" className="text-xs text-red-300">
                      {errors.projectType}
                    </p>
                  )}
                </fieldset>

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium text-[#F4F4F5]">
                    2. Target waktu pengerjaan
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {BRIEF_TIMELINES.map((timeline) => {
                      const isSelected = form.timeline === timeline;
                      return (
                        <button
                          key={timeline}
                          type="button"
                          onClick={() => updateField("timeline", timeline)}
                          aria-pressed={isSelected}
                          className={[
                            "min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] cursor-pointer sm:text-sm",
                            isSelected
                              ? "border-[#F4F4F5] bg-[#F4F4F5] text-[#07080B]"
                              : "border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5]",
                          ].join(" ")}
                        >
                          {timeline}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeline && (
                    <p role="alert" className="text-xs text-red-300">
                      {errors.timeline}
                    </p>
                  )}
                </fieldset>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="brief-client-name"
                      className="block text-sm font-medium text-[#F4F4F5]"
                    >
                      3. Nama kamu / nama usaha
                    </label>
                    <span className="font-mono text-[11px] text-[#71717A]">
                      {form.clientName.length}/{BRIEF_LIMITS.clientNameMax}
                    </span>
                  </div>
                  <input
                    id="brief-client-name"
                    type="text"
                    maxLength={BRIEF_LIMITS.clientNameMax}
                    value={form.clientName}
                    onChange={(event) =>
                      updateField("clientName", event.target.value)
                    }
                    aria-invalid={Boolean(errors.clientName)}
                    aria-describedby={
                      errors.clientName ? "brief-client-name-error" : undefined
                    }
                    placeholder="Contoh: Budi — Kopi Senja"
                    className="min-h-[46px] w-full rounded-xl border border-white/12 bg-[#07080B]/80 px-4 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#71717A] focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/15 aria-[invalid=true]:border-red-400/70"
                  />
                  {errors.clientName && (
                    <p
                      id="brief-client-name-error"
                      role="alert"
                      className="text-xs text-red-300"
                    >
                      {errors.clientName}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="brief-details"
                      className="block text-sm font-medium text-[#F4F4F5]"
                    >
                      4. Gambaran singkat kebutuhan atau link referensi
                    </label>
                    <span className="font-mono text-[11px] text-[#71717A]">
                      {form.details.length}/{BRIEF_LIMITS.detailsMax}
                    </span>
                  </div>
                  <textarea
                    id="brief-details"
                    rows={4}
                    maxLength={BRIEF_LIMITS.detailsMax}
                    value={form.details}
                    onChange={(event) =>
                      updateField("details", event.target.value)
                    }
                    aria-invalid={Boolean(errors.details)}
                    aria-describedby={
                      errors.details ? "brief-details-error" : undefined
                    }
                    placeholder="Contoh: Butuh landing page bisnis untuk katalog produk, peta lokasi, dan tombol pemesanan langsung."
                    className="w-full rounded-xl border border-white/12 bg-[#07080B]/80 px-4 py-3 text-sm leading-relaxed text-[#F4F4F5] placeholder:text-[#71717A] focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/15 aria-[invalid=true]:border-red-400/70"
                  />
                  {errors.details && (
                    <p
                      id="brief-details-error"
                      role="alert"
                      className="text-xs text-red-300"
                    >
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={!SITE_CONFIG.hasWhatsappNumber}
                    className="sm:flex-1"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Kirim via WhatsApp
                  </Button>

                  <Button
                    type="button"
                    variant={
                      SITE_CONFIG.hasWhatsappNumber ? "secondary" : "primary"
                    }
                    size="lg"
                    onClick={handleCopyBrief}
                    className="sm:flex-1"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4 text-[#F4F4F5]" />
                        Tersalin! Siap Dikirim
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Salin Teks Brief
                      </>
                    )}
                  </Button>
                </div>

                {!SITE_CONFIG.hasWhatsappNumber ? (
                  <p
                    role="status"
                    className="rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-center text-xs text-[#CBD5E1]"
                  >
                    Tautan WhatsApp belum dikonfigurasi pada environment. Gunakan
                    tombol{" "}
                    <span className="font-medium text-white">
                      Salin Teks Brief
                    </span>{" "}
                    untuk mengirim pesan lewat kanal chat pilihanmu.
                  </p>
                ) : (
                  <p className="text-center text-xs text-[#A1A1AA]">
                    Membuka dari desktop tanpa WhatsApp Web? Klik{" "}
                    <span className="text-[#F4F4F5]">Salin Teks Brief</span>{" "}
                    untuk dikirim lewat kanal chat pilihanmu.
                  </p>
                )}
              </form>
            </GlassCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}