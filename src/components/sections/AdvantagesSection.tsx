"use client";

import { useState, type ComponentType } from "react";
import {
  Check,
  Globe,
  Layers,
  Lock,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ADVANTAGES } from "@/data/advantages";
import type { AdvantageIconName } from "@/types";

const ICON_MAP: Record<AdvantageIconName, ComponentType<{ className?: string }>> =
  {
    zap: Zap,
    sparkles: Sparkles,
    sliders: Sliders,
    layers: Layers,
  };

function CapabilityVisualStage({ activeIndex }: { activeIndex: number }) {
  if (activeIndex === 0) {
    const sprints = [
      {
        day: "DAY 01",
        task: "Brief, Struktur & Wireframe",
        offset: "ml-0",
        width: "w-[44%]",
        done: true,
      },
      {
        day: "DAY 02–03",
        task: "Build Antarmuka & Live Preview",
        offset: "ml-[24%]",
        width: "w-[54%]",
        done: true,
      },
      {
        day: "DAY 04–05",
        task: "Revisi Ringan & Link Aktif",
        offset: "ml-[52%]",
        width: "w-[48%]",
        done: true,
      },
    ];

    return (
      <div key="stage-0" className="animate-stage-in space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:border-slate-800/80 dark:text-[#64748B]">
          <span>SPRINT TIMELINE</span>
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">
            TARGET: 1–5 DAYS
          </span>
        </div>

        <div className="space-y-4">
          {sprints.map((sprint) => (
            <div key={sprint.day} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] text-[#1D4ED8] dark:text-[#93C5FD]">
                  {sprint.day}
                </span>
                <span className="text-slate-600 dark:text-[#94A3B8]">
                  {sprint.task}
                </span>
              </div>
              <div className="h-7 w-full rounded-lg border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-[#060A14]/90">
                <div
                  className={[
                    "flex h-full items-center justify-end rounded-md bg-[#1D4ED8] px-2 dark:bg-gradient-to-r dark:from-[#1E40AF] dark:to-[#2563EB]",
                    sprint.offset,
                    sprint.width,
                  ].join(" ")}
                >
                  {sprint.done && <Check className="h-3.5 w-3.5 text-white" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 text-center font-mono text-[10px]">
          <div className="rounded-lg border border-slate-200 bg-white/90 py-2 text-slate-700 dark:border-slate-800 dark:bg-[#0D1526]/80 dark:text-[#CBD5E1]">
            Brief Clear
          </div>
          <div className="rounded-lg border border-slate-200 bg-white/90 py-2 text-slate-700 dark:border-slate-800 dark:bg-[#0D1526]/80 dark:text-[#CBD5E1]">
            Live Link
          </div>
          <div className="rounded-lg border border-[#1E40AF]/40 bg-[#1D4ED8] py-2 font-semibold text-white">
            Ready Ship
          </div>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    return (
      <div key="stage-1" className="animate-stage-in space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:border-slate-800/80 dark:text-[#64748B]">
          <span>RESPONSIVE CRAFT</span>
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">
            DESKTOP + MOBILE
          </span>
        </div>

        <div className="relative flex items-end justify-center pb-4 pt-2">
          <div className="w-[86%] overflow-hidden rounded-xl border border-slate-300/80 bg-white shadow-lg dark:border-slate-700/60 dark:bg-[#080E1B] dark:shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-slate-200 px-3 py-2 dark:border-slate-800">
              <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-500/60" />
              <span className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-600/50" />
              <span className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700/50" />
              <span className="ml-3 h-2 w-24 rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>
            <div className="grid grid-cols-12 gap-3 p-4">
              <div className="col-span-7 space-y-2">
                <div className="h-2 w-14 rounded bg-[#1D4ED8]/35 dark:bg-[#3B82F6]/45" />
                <div className="h-4 w-4/5 rounded bg-slate-300 dark:bg-slate-200/30" />
                <div className="h-2 w-full rounded bg-slate-200 dark:bg-slate-400/15" />
                <div className="h-2 w-3/4 rounded bg-slate-200 dark:bg-slate-400/15" />
                <div className="pt-2">
                  <div className="h-6 w-20 rounded-md bg-[#1D4ED8]" />
                </div>
              </div>
              <div className="col-span-5 rounded-lg border border-[#1D4ED8]/20 bg-gradient-to-b from-[#1D4ED8]/10 to-slate-50 dark:border-[#3B82F6]/25 dark:from-[#1D4ED8]/20 dark:to-transparent" />
            </div>
          </div>

          <div className="absolute -bottom-1 right-2 w-[31%] rounded-2xl border border-[#1D4ED8]/30 bg-white p-2.5 shadow-xl dark:border-[#3B82F6]/35 dark:bg-[#0D1629] dark:shadow-2xl">
            <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-slate-300 dark:bg-slate-600/70" />
            <div className="space-y-2">
              <div className="h-12 rounded-lg border border-[#1D4ED8]/15 bg-[#1D4ED8]/[0.07] dark:border-[#3B82F6]/20 dark:bg-[#1D4ED8]/15" />
              <div className="h-2 w-4/5 rounded bg-slate-300 dark:bg-slate-200/30" />
              <div className="h-1.5 w-2/3 rounded bg-slate-200 dark:bg-slate-400/20" />
              <div className="h-5 w-full rounded-md bg-[#1D4ED8]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeIndex === 2) {
    const nodes = [
      { code: "IN", title: "Katalog & Order", desc: "Pilih barang / layanan" },
      { code: "OPS", title: "Kasir & Nota", desc: "Harga luwes grosir/ecer" },
      { code: "PAY", title: "QRIS / Transfer", desc: "Verifikasi pembayaran" },
      { code: "OUT", title: "WhatsApp / Link", desc: "Struk & pengiriman" },
    ];

    return (
      <div key="stage-2" className="animate-stage-in space-y-5">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:border-slate-800/80 dark:text-[#64748B]">
          <span>MODULAR WORKFLOW</span>
          <span className="text-[#1D4ED8] dark:text-[#93C5FD]">
            ADAPTIVE FLOW
          </span>
        </div>

        <div className="relative grid grid-cols-2 gap-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-[#1D4ED8]/25 dark:bg-[#3B82F6]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-8 left-1/2 w-px -translate-x-1/2 bg-[#1D4ED8]/25 dark:bg-[#3B82F6]/30"
          />

          {nodes.map((node) => (
            <div
              key={node.code}
              className="relative rounded-xl border border-slate-200/90 bg-white/95 p-3.5 shadow-sm dark:border-slate-700/60 dark:bg-[#080E1B]/95 dark:shadow-none"
            >
              <span className="mb-1.5 inline-block rounded bg-[#1D4ED8]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#1D4ED8] dark:bg-[#1D4ED8]/25 dark:text-[#93C5FD]">
                {node.code}
              </span>
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] sm:text-sm">
                {node.title}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-600 dark:text-[#94A3B8]">
                {node.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div key="stage-3" className="animate-stage-in space-y-5">
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:border-slate-800/80 dark:text-[#64748B]">
        <span>PRODUCTION HANDOVER</span>
        <span className="text-[#1D4ED8] dark:text-[#93C5FD]">
          READY TO SCALE
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-3 shadow-sm dark:border-slate-700/60 dark:bg-[#060A14] dark:shadow-none">
        <div className="flex items-center gap-2.5 text-xs text-slate-900 dark:text-[#F8FAFC]">
          <Lock className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
          <span className="font-mono">https://brandkamu.com</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#1D4ED8]/25 bg-[#1D4ED8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#1D4ED8] dark:border-[#3B82F6]/35 dark:bg-[#1D4ED8]/20 dark:text-[#93C5FD]">
          <Globe className="h-3 w-3" />
          SSL
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { score: "99", label: "Speed" },
          { score: "100", label: "Mobile" },
          { score: "SEO", label: "Ready" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200/90 bg-white/90 p-3.5 text-center shadow-sm dark:border-slate-700/50 dark:bg-[#0D1526]/70 dark:shadow-none"
          >
            <p className="font-display text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              {item.score}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <p className="font-mono text-[11px] text-slate-600 dark:text-[#94A3B8]">
        Siap pakai lewat tautan aktif atau langsung dihubungkan ke domain kustom (.com / .id).
      </p>
    </div>
  );
}

export function AdvantagesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = ADVANTAGES[activeIndex] ?? ADVANTAGES[0];

  return (
    <section id="service" className="scroll-mt-24 pb-6 pt-12 sm:pb-8 sm:pt-16">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <SectionHeading align="center" title="Services" />
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri (6 col): Editorial Index List */}
          <ScrollReveal variant="left" className="lg:col-span-6">
            <div className="divide-y divide-slate-200/90 border-y border-slate-200/90 dark:divide-slate-800/80 dark:border-slate-800/80">
              {ADVANTAGES.map((item, index) => {
                const IconComponent = ICON_MAP[item.icon];
                const isActive = activeIndex === index;
                const stepNumber = String(index + 1).padStart(2, "0");

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={[
                      "group relative flex w-full items-start gap-4 px-4 py-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] cursor-pointer sm:gap-5 sm:px-5 sm:py-5",
                      isActive
                        ? "bg-[#1D4ED8]/[0.06] dark:bg-[#1D4ED8]/[0.14]"
                        : "hover:bg-slate-900/[0.025] dark:hover:bg-white/[0.025]",
                    ].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute inset-y-3 left-0 w-[2px] rounded-full transition-opacity duration-200",
                        isActive
                          ? "bg-[#1D4ED8] opacity-100 dark:bg-[#3B82F6]"
                          : "opacity-0",
                      ].join(" ")}
                    />

                    <span
                      className={[
                        "mt-0.5 shrink-0 font-mono text-xs tracking-[0.2em] transition-colors",
                        isActive
                          ? "text-[#1D4ED8] dark:text-[#60A5FA]"
                          : "text-slate-400 dark:text-[#64748B]",
                      ].join(" ")}
                    >
                      {stepNumber}
                    </span>

                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <span className="inline-flex min-w-0 items-center gap-2.5">
                          <IconComponent
                            className={[
                              "h-4 w-4 shrink-0 transition-colors",
                              isActive
                                ? "text-[#1D4ED8] dark:text-[#60A5FA]"
                                : "text-slate-400 dark:text-[#64748B]",
                            ].join(" ")}
                          />
                          <span
                            className={[
                              "font-display text-base font-bold leading-snug transition-colors sm:text-[17px]",
                              isActive
                                ? "text-slate-950 dark:text-white"
                                : "text-slate-700 dark:text-[#CBD5E1]",
                            ].join(" ")}
                          >
                            {item.title}
                          </span>
                        </span>
                        <Badge
                          variant={isActive ? "solid" : "subtle"}
                          className="shrink-0 whitespace-nowrap"
                        >
                          {item.metric}
                        </Badge>
                      </div>

                      <p
                        className={[
                          "text-sm leading-relaxed transition-colors",
                          isActive
                            ? "text-slate-700 dark:text-[#CBD5E1]"
                            : "text-slate-500 dark:text-[#64748B]",
                        ].join(" ")}
                      >
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Kolom Kanan (6 col): Sticky Live Visual Stage */}
          <div className="order-first lg:sticky lg:top-28 lg:order-none lg:col-span-6">
            <ScrollReveal variant="right">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/88 shadow-[0_12px_36px_rgba(15,23,42,0.07)] backdrop-blur-md dark:border-slate-700/60 dark:bg-[#0A1120]/90 dark:shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-3.5 dark:border-slate-800/80 sm:px-6">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#1D4ED8] dark:bg-[#3B82F6]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1D4ED8] dark:text-[#93C5FD]">
                      CAPABILITY // {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#64748B]">
                    {activeItem.metric}
                  </span>
                </div>

                <div className="bg-dot-matrix min-h-[290px] p-6 sm:min-h-[320px] sm:p-8">
                  <CapabilityVisualStage activeIndex={activeIndex} />
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/80 bg-slate-50/85 px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-slate-500 dark:border-slate-800/80 dark:bg-[#060A14]/75 dark:text-[#64748B] sm:px-6">
                  <span>RIZZFLOW STUDIO SPEC</span>
                  <span>
                    0{activeIndex + 1} / 0{ADVANTAGES.length}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}