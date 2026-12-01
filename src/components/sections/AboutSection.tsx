"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Briefcase, Compass } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ABOUT_CONTENT } from "@/data/faq";
import {
  ABOUT_STATS,
  BUILD_PRINCIPLES,
  JOURNEY_ITEMS,
} from "@/data/portfolio";

function AnimatedMetricValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const match = value.match(/^([^\d]*)(\d+)(.*)$/);
    const rangeMatch = value.match(/^(\d+)–(\d+)$/);
    if (!match && !rangeMatch) return;

    let rafId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries[0]?.isIntersecting) return;
        started = true;
        observer.disconnect();

        const startTime = performance.now();
        const duration = 820;

        const step = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);

          if (rangeMatch) {
            const startNum = Number(rangeMatch[1]);
            const endNum = Number(rangeMatch[2]);
            const currentEnd = Math.max(
              startNum,
              Math.round(startNum + (endNum - startNum) * eased)
            );
            setDisplay(`${startNum}–${currentEnd}`);
          } else if (match) {
            const target = Number(match[2]);
            const current = Math.max(1, Math.round(target * eased));
            setDisplay(`${match[1]}${current}${match[3]}`);
          }

          if (progress < 1) {
            rafId = window.requestAnimationFrame(step);
          } else {
            setDisplay(value);
          }
        };

        rafId = window.requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <span
      ref={ref}
      className="font-display text-4xl font-bold tracking-tight text-slate-950 tabular-nums dark:text-[#F8FAFC] sm:text-5xl"
    >
      {display}
    </span>
  );
}

function PrincipleBlueprint({ activeIndex }: { activeIndex: number }) {
  if (activeIndex === 0) {
    return (
      <div
        key="bp-0"
        className="animate-stage-in grid grid-cols-12 items-center gap-3"
      >
        <div className="col-span-5 rounded-xl border border-dashed border-slate-300 bg-slate-100/80 p-3 opacity-70 dark:border-slate-700/70 dark:bg-[#060A14]/70 dark:opacity-55">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase text-slate-500">
              Generic
            </span>
            <span className="font-mono text-[9px] text-slate-400 dark:text-slate-600">
              ×
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-slate-300 dark:bg-slate-700/60" />
            <div className="grid grid-cols-3 gap-1">
              <div className="h-7 rounded bg-slate-200 dark:bg-slate-800/80" />
              <div className="h-7 rounded bg-slate-200 dark:bg-slate-800/80" />
              <div className="h-7 rounded bg-slate-200 dark:bg-slate-800/80" />
            </div>
          </div>
        </div>

        <div className="col-span-7 rounded-xl border border-[#1D4ED8]/30 bg-white p-3.5 shadow-sm dark:border-[#3B82F6]/30 dark:bg-gradient-to-br dark:from-[#121F3B] dark:to-[#080E1B] dark:shadow-lg">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-[#1D4ED8] dark:text-[#93C5FD]">
              Bespoke UI
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#1D4ED8] dark:bg-[#3B82F6]" />
          </div>
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-7 space-y-1.5">
              <div className="h-2.5 w-4/5 rounded bg-slate-300 dark:bg-slate-200/35" />
              <div className="h-1.5 w-full rounded bg-slate-200 dark:bg-slate-400/20" />
              <div className="mt-2 h-4 w-14 rounded-full bg-[#1D4ED8]" />
            </div>
            <div className="col-span-5 rounded-lg border border-[#1D4ED8]/20 bg-[#1D4ED8]/[0.07] dark:border-[#3B82F6]/25 dark:bg-[#1D4ED8]/15" />
          </div>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    return (
      <div
        key="bp-1"
        className="animate-stage-in flex items-center justify-between gap-4"
      >
        <div className="flex h-24 w-16 shrink-0 flex-col justify-between rounded-xl border border-[#1D4ED8]/30 bg-white p-2 shadow-sm dark:border-[#3B82F6]/30 dark:bg-[#080E1B]">
          <div className="mx-auto h-1 w-5 rounded-full bg-slate-300 dark:bg-slate-600/70" />
          <div className="space-y-1">
            <div className="h-2 w-full rounded bg-slate-300 dark:bg-slate-200/30" />
            <div className="h-1.5 w-2/3 rounded bg-slate-200 dark:bg-slate-400/20" />
          </div>
          <div className="h-3.5 w-full rounded bg-[#1D4ED8]" />
        </div>

        <div className="flex-1 space-y-2.5">
          {[
            { label: "First Paint", value: "< 1.5s", width: "w-[88%]" },
            { label: "Mobile Friendly", value: "100%", width: "w-full" },
            { label: "Preloader Block", value: "0 ms", width: "w-[96%]" },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-slate-600 dark:text-[#94A3B8]">
                  {row.label}
                </span>
                <span className="text-[#1D4ED8] dark:text-[#93C5FD]">
                  {row.value}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full bg-[#1D4ED8] dark:bg-gradient-to-r dark:from-[#1D4ED8] dark:to-[#3B82F6] ${row.width}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div key="bp-2" className="animate-stage-in space-y-2">
      {[
        { layer: "01 · UI LAYER", detail: "Komponen Modular & Aksesibel" },
        { layer: "02 · DATA LAYER", detail: "Konfigurasi Terpusat & Strict Types" },
        { layer: "03 · EDGE DEPLOY", detail: "Static-First · Siap Domain Kustom" },
      ].map((tier) => (
        <div
          key={tier.layer}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white/95 px-3 py-2 dark:border-slate-700/60 dark:bg-[#080E1B]/90"
        >
          <span className="font-mono text-[10px] tracking-wider text-[#1D4ED8] dark:text-[#93C5FD]">
            {tier.layer}
          </span>
          <span className="text-[11px] text-slate-600 dark:text-[#94A3B8]">
            {tier.detail}
          </span>
        </div>
      ))}
    </div>
  );
}

export function AboutSection() {
  const [activePrinciple, setActivePrinciple] = useState(0);

  return (
    <section id="about" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <SectionHeading align="center" title={ABOUT_CONTENT.heading} />
        </ScrollReveal>

        {/* 1. Editorial Statement 2-Beat + Seamless Hairline Metrics Strip */}
        <ScrollReveal variant="up">
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white/82 shadow-[0_8px_30px_rgba(15,23,42,0.05)] backdrop-blur-md dark:border-slate-700/50 dark:bg-[#0B1221]/82 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="border-b border-slate-200/80 bg-[radial-gradient(ellipse_at_top_left,rgba(29,78,216,0.07),transparent_58%)] px-6 py-8 dark:border-slate-800/80 dark:bg-[radial-gradient(ellipse_at_top_left,rgba(29,78,216,0.14),transparent_58%)] sm:px-10 sm:py-11">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="space-y-4 lg:col-span-8">
                  <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#1D4ED8] dark:text-[#60A5FA]">
                    <span
                      className="h-px w-7 bg-[#1D4ED8]/60 dark:bg-[#3B82F6]/70"
                      aria-hidden="true"
                    />
                    <span>STUDIO PHILOSOPHY</span>
                  </div>
                  <p className="font-display text-2xl font-bold leading-tight tracking-tight text-slate-950 dark:text-[#F8FAFC] sm:text-3xl lg:text-[2.15rem]">
                    Website tidak harus rumit untuk terlihat berkelas.
                  </p>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-7 dark:lg:border-slate-800">
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-[15px]">
                    Di RizzFlow, setiap halaman dibuat{" "}
                    <span className="font-medium text-slate-950 dark:text-[#F8FAFC]">
                      ringkas, cepat muat, dan siap pakai
                    </span>{" "}
                    mengikuti kebutuhan nyatamu.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid divide-y divide-slate-200/80 bg-slate-50/60 dark:divide-slate-800/80 dark:bg-[#060A14]/45 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-end justify-between gap-4 px-6 py-5 transition-colors hover:bg-[#1D4ED8]/[0.04] dark:hover:bg-[#13203A]/35 sm:px-8 sm:py-6"
                >
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1D4ED8] dark:text-[#93C5FD]">
                      {stat.label}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                      {stat.caption}
                    </p>
                  </div>
                  <AnimatedMetricValue value={stat.value} />
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* 2. Split Kontras: Profil & Vertical Rail Timeline (Kiri) + Interactive Principles Blueprint (Kanan) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <ScrollReveal variant="left" className="space-y-7 lg:col-span-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#1D4ED8] dark:text-[#60A5FA]">
                <Compass className="h-4 w-4" />
                <span>PROFILE &amp; JOURNEY</span>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-base">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="relative space-y-6 border-l border-slate-300 pl-6 dark:border-slate-700/70">
              {JOURNEY_ITEMS.map((item) => (
                <div key={item.role} className="relative space-y-1.5">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#1D4ED8] bg-[#F6F8FC] dark:border-[#3B82F6] dark:bg-[#060A14]"
                  />
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-[#64748B]">
                    <Briefcase className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                    <span>{item.period}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    {item.role}{" "}
                    <span className="font-normal text-slate-600 dark:text-[#94A3B8]">
                      — {item.place}
                    </span>
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="right" className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/85 shadow-[0_8px_28px_rgba(15,23,42,0.05)] backdrop-blur-md dark:border-slate-700/55 dark:bg-[#0C1324]/85 dark:shadow-none">
              <div className="bg-dot-matrix border-b border-slate-200/80 p-5 dark:border-slate-800/80 sm:p-6">
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-[#64748B]">
                  <span className="text-[#1D4ED8] dark:text-[#93C5FD]">
                    PRINCIPLE // {BUILD_PRINCIPLES[activePrinciple]?.code}
                  </span>
                  <span>BLUEPRINT PREVIEW</span>
                </div>
                <PrincipleBlueprint activeIndex={activePrinciple} />
              </div>

              <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {BUILD_PRINCIPLES.map((principle, index) => {
                  const isActive = activePrinciple === index;
                  return (
                    <button
                      key={principle.code}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActivePrinciple(index)}
                      onMouseEnter={() => setActivePrinciple(index)}
                      className={[
                        "group flex w-full items-start gap-4 px-5 py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] cursor-pointer sm:px-6",
                        isActive
                          ? "bg-[#1D4ED8]/[0.06] dark:bg-[#1D4ED8]/[0.14]"
                          : "hover:bg-slate-900/[0.025] dark:hover:bg-white/[0.025]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "mt-0.5 font-mono text-xs tracking-widest transition-colors",
                          isActive
                            ? "text-[#1D4ED8] dark:text-[#60A5FA]"
                            : "text-slate-400 dark:text-[#64748B]",
                        ].join(" ")}
                      >
                        {principle.code}
                      </span>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={[
                              "font-display text-sm font-semibold transition-colors sm:text-base",
                              isActive
                                ? "text-slate-950 dark:text-white"
                                : "text-slate-700 dark:text-[#CBD5E1]",
                            ].join(" ")}
                          >
                            {principle.title}
                          </span>
                          <ArrowUpRight
                            className={[
                              "h-4 w-4 shrink-0 transition-transform duration-200",
                              isActive
                                ? "translate-x-0.5 -translate-y-0.5 text-[#1D4ED8] dark:text-[#60A5FA]"
                                : "text-slate-400 opacity-60 dark:text-[#64748B]",
                            ].join(" ")}
                          />
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-sm">
                          {principle.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}