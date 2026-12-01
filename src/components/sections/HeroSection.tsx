"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LanyardCanvas } from "@/components/canvas/LanyardCanvas";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/config/site";
import { HERO_FOCUS_ROLES } from "@/data/portfolio";

const HERO_TRUST_POINTS = [
  "1–5 Hari Siap Pakai",
  "Desain Non-Template",
  "Mobile Friendly & Cepat Muat",
] as const;

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(HERO_FOCUS_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const currentRole = HERO_FOCUS_ROLES[roleIndex];
    let delay = isDeleting ? 34 : 62;

    if (!isDeleting && typedText === currentRole) {
      delay = 1900;
    } else if (isDeleting && typedText === "") {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && typedText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % HERO_FOCUS_ROLES.length);
        return;
      }

      const nextLength = isDeleting
        ? typedText.length - 1
        : typedText.length + 1;
      setTypedText(currentRole.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden pb-10 pt-28 sm:pt-32 md:py-28"
    >
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-6 md:max-w-[54%]">
          <div
            className="animate-kinetic-reveal hero-text-legible space-y-3"
            style={{ animationDelay: "120ms" }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#1D63ED] dark:text-[#60A5FA]">
              INDEPENDENT PORTFOLIO · BY {SITE_CONFIG.creatorName.toUpperCase()}
            </p>
            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0B1221] dark:text-white sm:text-5xl lg:text-[3.5rem]">
              {SITE_CONFIG.brandName} —{" "}
              <span className="bg-gradient-to-r from-[#1D63ED] via-[#1D4ED8] to-[#1E40AF] bg-clip-text text-transparent [text-shadow:none] dark:from-[#3B82F6] dark:via-[#2563EB] dark:to-[#1D4ED8]">
                Micro Web App Builder
              </span>
            </h1>

            <div className="flex min-h-[28px] items-center gap-2 pt-1 font-mono text-xs text-slate-600 dark:text-[#E2E8F0] sm:text-sm">
              <span
                className="font-semibold text-[#1D63ED] dark:text-[#3B82F6]"
                aria-hidden="true"
              >
                {"//"}
              </span>
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="animate-caret-blink inline-block h-4 w-[2px] bg-[#1D63ED] dark:bg-[#3B82F6]"
              />
            </div>
          </div>

          <p
            className="animate-kinetic-reveal hero-text-legible max-w-xl text-sm leading-relaxed text-slate-700 dark:text-[#CBD5E1] sm:text-base lg:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Merancang dan membangun{" "}
            <span className="font-semibold text-[#0B1221] dark:text-white">
              micro-website modern yang tampil beda, mobile friendly, dan
              langsung siap pakai
            </span>{" "}
            untuk bisnis, acara, maupun kebutuhan operasional harian.
          </p>

          <div
            className="animate-kinetic-reveal pointer-events-auto flex flex-col gap-3 pt-1 sm:flex-row sm:items-center"
            style={{ animationDelay: "360ms" }}
          >
            <Button href="#portfolio" variant="primary" size="lg">
              Lihat Portfolio
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Mulai Diskusi Proyek
              <ArrowRight className="h-4 w-4 text-[#1D63ED] dark:text-[#93C5FD]" />
            </Button>
          </div>

          <ul
            className="animate-kinetic-reveal hero-text-legible flex flex-wrap gap-x-5 gap-y-2.5 pt-2 text-xs text-slate-600 dark:text-[#CBD5E1] sm:text-sm"
            style={{ animationDelay: "480ms" }}
          >
            {HERO_TRUST_POINTS.map((point) => (
              <li key={point} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1D63ED] dark:text-[#3B82F6]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="h-[320px] shrink-0 md:hidden" aria-hidden="true" />

      <LanyardCanvas />

      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 md:bottom-6 md:left-auto md:right-8 md:translate-x-0"
      >
        <span className="md:hidden">Geser atau ketuk kartu 3D</span>
        <span className="hidden md:inline">Drag kartu 3D untuk mengayun</span>
      </p>
    </section>
  );
}