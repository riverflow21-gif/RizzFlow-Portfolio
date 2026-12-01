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
          <SectionHeading align="center" title="Contact Me" />
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri (5 col): Sticky Live Brief Preview + Direct Info */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollReveal variant="left" className="space-y-6">
              <GlassCard className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#1D4ED8] dark:text-[#60A5FA]">
                    <Send className="h-3.5 w-3.5" />
                    Live Brief Preview
                  </span>
                  <span className="font-mono text-[10px] text-slate-500 dark:text-[#64748B]">
                    AUTO-FORMAT
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/90 bg-slate-50/90 p-4 font-mono text-xs leading-relaxed whitespace-pre-line text-slate-700 dark:border-slate-800/80 dark:bg-[#060A14]/90 dark:text-[#CBD5E1]">
                  {previewText}
                </div>

                <p className="text-xs leading-relaxed text-slate-500 dark:text-[#64748B]">
                  Pratinjau di atas otomatis berubah mengikuti pilihanmu di
                  formulir sebelah kanan.
                </p>
              </GlassCard>

              <GlassCard className="space-y-4 p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#1D4ED8] dark:text-[#60A5FA]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Direct Info</span>
                </div>

                <div className="space-y-2 text-sm text-slate-600 dark:text-[#94A3B8]">
                  <p>
                    <span className="font-medium text-slate-950 dark:font-normal dark:text-[#F8FAFC]">
                      Respon cepat:
                    </span>{" "}
                    Umumnya dibalas dalam beberapa jam pada jam aktif.
                  </p>
                  <p>
                    <span className="font-medium text-slate-950 dark:font-normal dark:text-[#F8FAFC]">
                      Lokasi kerja:
                    </span>{" "}
                    Remote (melayani klien seluruh Indonesia).
                  </p>
                </div>

                {activeProfiles.length > 0 && (
                  <div className="flex flex-wrap gap-2 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                    {activeProfiles.map((profile) => (
                      <a
                        key={profile.label}
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-[#1D4ED8]/50 hover:text-slate-950 dark:border-slate-700/70 dark:bg-[#080E1B] dark:text-[#E2E8F0] dark:hover:border-[#3B82F6]/60 dark:hover:text-white"
                      >
                        {profile.label}
                        <ExternalLink className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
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
                    className="rounded-xl border border-[#1D4ED8]/25 bg-[#1D4ED8]/[0.08] px-4 py-2.5 text-xs text-[#1D4ED8] dark:border-[#3B82F6]/30 dark:bg-[#1D4ED8]/15 dark:text-[#93C5FD]"
                  >
                    {prefillNotice}
                  </p>
                )}

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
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
                            "min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer sm:text-sm",
                            isSelected
                              ? "border-[#1E40AF]/50 bg-[#1D4ED8] text-white shadow-sm"
                              : "border-slate-300/85 bg-slate-50/90 text-slate-600 hover:border-[#1D4ED8]/45 hover:text-slate-950 dark:border-slate-700/60 dark:bg-[#080E1B]/80 dark:text-[#94A3B8] dark:hover:border-[#3B82F6]/45 dark:hover:text-[#F8FAFC]",
                          ].join(" ")}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                  {errors.projectType && (
                    <p
                      role="alert"
                      className="text-xs text-rose-600 dark:text-rose-300"
                    >
                      {errors.projectType}
                    </p>
                  )}
                </fieldset>

                <fieldset className="space-y-3">
                  <legend className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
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
                            "min-h-[42px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer sm:text-sm",
                            isSelected
                              ? "border-[#1E40AF]/50 bg-[#1D4ED8] text-white shadow-sm"
                              : "border-slate-300/85 bg-slate-50/90 text-slate-600 hover:border-[#1D4ED8]/45 hover:text-slate-950 dark:border-slate-700/60 dark:bg-[#080E1B]/80 dark:text-[#94A3B8] dark:hover:border-[#3B82F6]/45 dark:hover:text-[#F8FAFC]",
                          ].join(" ")}
                        >
                          {timeline}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeline && (
                    <p
                      role="alert"
                      className="text-xs text-rose-600 dark:text-rose-300"
                    >
                      {errors.timeline}
                    </p>
                  )}
                </fieldset>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="brief-client-name"
                      className="block text-sm font-medium text-slate-900 dark:text-[#F8FAFC]"
                    >
                      3. Nama kamu / nama usaha
                    </label>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-[#64748B]">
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
                    className="min-h-[46px] w-full rounded-xl border border-slate-300/85 bg-white px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 aria-[invalid=true]:border-rose-500/70 dark:border-slate-700/65 dark:bg-[#060A14]/85 dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/25 dark:aria-[invalid=true]:border-rose-400/70"
                  />
                  {errors.clientName && (
                    <p
                      id="brief-client-name-error"
                      role="alert"
                      className="text-xs text-rose-600 dark:text-rose-300"
                    >
                      {errors.clientName}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="brief-details"
                      className="block text-sm font-medium text-slate-900 dark:text-[#F8FAFC]"
                    >
                      4. Gambaran singkat kebutuhan atau link referensi
                    </label>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-[#64748B]">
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
                    className="w-full rounded-xl border border-slate-300/85 bg-white px-4 py-3 text-sm leading-relaxed text-slate-950 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 aria-[invalid=true]:border-rose-500/70 dark:border-slate-700/65 dark:bg-[#060A14]/85 dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6] dark:focus:ring-[#3B82F6]/25 dark:aria-[invalid=true]:border-rose-400/70"
                  />
                  {errors.details && (
                    <p
                      id="brief-details-error"
                      role="alert"
                      className="text-xs text-rose-600 dark:text-rose-300"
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
                        <Check className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" />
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
                    className="rounded-xl border border-slate-200 bg-slate-100/90 px-4 py-2.5 text-center text-xs text-slate-700 dark:border-slate-700/60 dark:bg-[#0D1526]/80 dark:text-[#93C5FD]"
                  >
                    Tautan WhatsApp belum dikonfigurasi pada environment. Gunakan
                    tombol{" "}
                    <span className="font-medium text-slate-950 dark:text-white">
                      Salin Teks Brief
                    </span>{" "}
                    untuk mengirim pesan lewat kanal chat pilihanmu.
                  </p>
                ) : (
                  <p className="text-center text-xs text-slate-600 dark:text-[#94A3B8]">
                    Membuka dari desktop tanpa WhatsApp Web? Klik{" "}
                    <span className="font-medium text-slate-900 dark:font-normal dark:text-[#F8FAFC]">
                      Salin Teks Brief
                    </span>{" "}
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