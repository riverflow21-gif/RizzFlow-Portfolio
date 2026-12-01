"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, CheckCircle2 } from "lucide-react";
import { LanyardCanvas } from "@/components/canvas/LanyardCanvas";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/config/site";
import { HERO_FOCUS_ROLES } from "@/data/portfolio";

const HERO_TRUST_POINTS = [
  "1–5 Hari Siap Pakai",
  "Desain Non-Template",
  "Mobile-First & Cepat Muat",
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
      {/* Teks Hero di depan (z-10); mulai md (768px / Desktop Mode HP 980px) dibatasi 54% kiri */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-6 md:max-w-[54%]">
          <div
            className="animate-kinetic-reveal hero-text-legible space-y-3"
            style={{ animationDelay: "120ms" }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
              INDEPENDENT PORTFOLIO · BY {SITE_CONFIG.creatorName.toUpperCase()}
            </p>
            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#F4F4F5] sm:text-5xl lg:text-[3.5rem]">
              {SITE_CONFIG.brandName} —{" "}
              <span className="bg-gradient-to-b from-white via-[#E4E4E7] to-[#71717A] bg-clip-text text-transparent">
                Micro Web App Builder
              </span>
            </h1>

            {/* Typewriter Focus Line */}
            <div className="flex min-h-[28px] items-center gap-2 pt-1 font-mono text-xs text-[#CBD5E1] sm:text-sm">
              <span className="text-[#71717A]" aria-hidden="true">
                {"//"}
              </span>
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="animate-caret-blink inline-block h-4 w-[2px] bg-[#F4F4F5]"
              />
            </div>
          </div>

          <p
            className="animate-kinetic-reveal hero-text-legible max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base lg:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Merancang dan membangun{" "}
            <span className="text-[#F4F4F5]">
              micro-website modern yang tampil beda, cepat dibuka di HP, dan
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
              <ArrowDown className="h-4 w-4" />
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Mulai Diskusi Proyek
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <ul
            className="animate-kinetic-reveal hero-text-legible flex flex-wrap gap-x-5 gap-y-2.5 pt-2 text-xs text-[#A1A1AA] sm:text-sm"
            style={{ animationDelay: "480ms" }}
          >
            {HERO_TRUST_POINTS.map((point) => (
              <li key={point} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#CBD5E1]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Ruang alami untuk 3D Lanyard hanya pada mobile portrait (< 768px) */}
      <div className="h-[320px] shrink-0 md:hidden" aria-hidden="true" />

      {/* 3D Lanyard aktif di semua ukuran layar (samping kanan >= 768px, bawah < 768px) */}
      <LanyardCanvas />

      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 md:bottom-6 md:left-auto md:right-8 md:translate-x-0"
      >
        <span className="md:hidden">Geser atau ketuk kartu 3D</span>
        <span className="hidden md:inline">Drag kartu 3D untuk mengayun</span>
      </p>
    </section>
  );
}