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
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
          <span>SPRINT TIMELINE</span>
          <span className="text-[#E4E4E7]">TARGET: 1–5 DAYS</span>
        </div>

        <div className="space-y-4">
          {sprints.map((sprint) => (
            <div key={sprint.day} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[11px] text-[#CBD5E1]">
                  {sprint.day}
                </span>
                <span className="text-[#A1A1AA]">{sprint.task}</span>
              </div>
              <div className="h-7 w-full rounded-lg border border-white/10 bg-[#07080B]/90 p-1">
                <div
                  className={[
                    "flex h-full items-center justify-end rounded-md bg-gradient-to-r from-white/15 to-[#E4E4E7] px-2",
                    sprint.offset,
                    sprint.width,
                  ].join(" ")}
                >
                  {sprint.done && (
                    <Check className="h-3.5 w-3.5 text-[#07080B]" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 text-center font-mono text-[10px]">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] py-2 text-[#CBD5E1]">
            Brief Clear
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.03] py-2 text-[#CBD5E1]">
            Live Link
          </div>
          <div className="rounded-lg border border-white/25 bg-[#F4F4F5] py-2 font-semibold text-[#07080B]">
            Ready Ship
          </div>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    return (
      <div key="stage-1" className="animate-stage-in space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
          <span>RESPONSIVE CRAFT</span>
          <span className="text-[#E4E4E7]">DESKTOP + MOBILE</span>
        </div>

        <div className="relative flex items-end justify-center pt-2 pb-4">
          <div className="w-[86%] overflow-hidden rounded-xl border border-white/15 bg-[#090B10] shadow-2xl">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
              <span className="ml-3 h-2 w-24 rounded-full bg-white/10" />
            </div>
            <div className="grid grid-cols-12 gap-3 p-4">
              <div className="col-span-7 space-y-2">
                <div className="h-2 w-14 rounded bg-white/20" />
                <div className="h-4 w-4/5 rounded bg-white/30" />
                <div className="h-2 w-full rounded bg-white/12" />
                <div className="h-2 w-3/4 rounded bg-white/12" />
                <div className="pt-2">
                  <div className="h-6 w-20 rounded-md bg-[#F4F4F5]" />
                </div>
              </div>
              <div className="col-span-5 rounded-lg border border-white/12 bg-gradient-to-b from-white/[0.08] to-transparent" />
            </div>
          </div>

          <div className="absolute -bottom-1 right-2 w-[31%] rounded-2xl border border-white/25 bg-[#10131B] p-2.5 shadow-2xl">
            <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-white/25" />
            <div className="space-y-2">
              <div className="h-12 rounded-lg border border-white/12 bg-white/[0.06]" />
              <div className="h-2 w-4/5 rounded bg-white/30" />
              <div className="h-1.5 w-2/3 rounded bg-white/15" />
              <div className="h-5 w-full rounded-md bg-[#F4F4F5]" />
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
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
          <span>MODULAR WORKFLOW</span>
          <span className="text-[#E4E4E7]">ADAPTIVE FLOW</span>
        </div>

        <div className="relative grid grid-cols-2 gap-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-white/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-8 left-1/2 w-px -translate-x-1/2 bg-white/15"
          />

          {nodes.map((node) => (
            <div
              key={node.code}
              className="relative rounded-xl border border-white/15 bg-[#090B10]/95 p-3.5"
            >
              <span className="mb-1.5 inline-block rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[9px] text-[#CBD5E1]">
                {node.code}
              </span>
              <p className="font-display text-xs font-semibold text-[#F4F4F5] sm:text-sm">
                {node.title}
              </p>
              <p className="mt-0.5 text-[11px] text-[#A1A1AA]">{node.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div key="stage-3" className="animate-stage-in space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-widest text-[#71717A]">
        <span>PRODUCTION HANDOVER</span>
        <span className="text-[#E4E4E7]">READY TO SCALE</span>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#07080B] px-3.5 py-3">
        <div className="flex items-center gap-2.5 text-xs text-[#F4F4F5]">
          <Lock className="h-3.5 w-3.5 text-[#CBD5E1]" />
          <span className="font-mono">https://brandkamu.com</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-[#F4F4F5]">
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
            className="rounded-xl border border-white/12 bg-white/[0.03] p-3.5 text-center"
          >
            <p className="font-display text-2xl font-bold text-[#F4F4F5]">
              {item.score}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <p className="font-mono text-[11px] text-[#A1A1AA]">
        Siap pakai lewat tautan aktif atau langsung dihubungkan ke domain kustom (.com / .id).
      </p>
    </div>
  );
}

export function AdvantagesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = ADVANTAGES[activeIndex] ?? ADVANTAGES[0];

  return (
    <section id="service" className="scroll-mt-24 pb-10 pt-14 sm:pb-12 sm:pt-20">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="clip">
          <SectionHeading
            align="center"
            eyebrow="SERVICES & CAPABILITIES"
            title="Services"
            description="Pilih salah satu fokus layanan di bawah untuk melihat bagaimana setiap micro-website dirancang agar cepat, rapi, dan langsung terpakai."
          />
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri (6 col): Editorial Index List */}
          <ScrollReveal variant="left" className="lg:col-span-6">
            <div className="divide-y divide-white/10 border-y border-white/10">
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
                      "group relative flex w-full items-start gap-4 px-4 py-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CBD5E1] cursor-pointer sm:gap-5 sm:px-5 sm:py-5",
                      isActive ? "bg-white/[0.045]" : "hover:bg-white/[0.02]",
                    ].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className={[
                        "absolute inset-y-3 left-0 w-[2px] rounded-full transition-opacity duration-200",
                        isActive ? "bg-[#F4F4F5] opacity-100" : "opacity-0",
                      ].join(" ")}
                    />

                    <span
                      className={[
                        "mt-0.5 shrink-0 font-mono text-xs tracking-[0.2em] transition-colors",
                        isActive ? "text-[#F4F4F5]" : "text-[#71717A]",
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
                              isActive ? "text-[#F4F4F5]" : "text-[#71717A]",
                            ].join(" ")}
                          />
                          <span
                            className={[
                              "font-display text-base font-bold leading-snug transition-colors sm:text-[17px]",
                              isActive ? "text-white" : "text-[#D4D4D8]",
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
                          isActive ? "text-[#CBD5E1]" : "text-[#71717A]",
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

          {/* Kolom Kanan (6 col): Sticky di pembungkus luar bebas transform */}
          <div className="order-first lg:sticky lg:top-28 lg:order-none lg:col-span-6">
            <ScrollReveal variant="right">
              <div className="relative overflow-hidden rounded-3xl border border-white/14 bg-[#0B0D13]/88 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 sm:px-6">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#F4F4F5]" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#CBD5E1]">
                      CAPABILITY // {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
                    {activeItem.metric}
                  </span>
                </div>

                <div className="bg-dot-matrix min-h-[290px] p-6 sm:min-h-[320px] sm:p-8">
                  <CapabilityVisualStage activeIndex={activeIndex} />
                </div>

                <div className="flex items-center justify-between border-t border-white/10 bg-[#07080B]/70 px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-[#71717A] sm:px-6">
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