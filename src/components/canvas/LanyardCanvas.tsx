"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SITE_CONFIG } from "@/config/site";
import { useTheme, type ThemeMode } from "@/lib/theme";
import type { LanyardEngine } from "@/lib/three/lanyardEngine";
import { RF_RIBBON_PATHS, RF_VIEWBOX } from "@/lib/three/rfMonogramSvg";

type LanyardMode = "pending" | "webgl" | "static";

let cachedWebGlSupport: boolean | null = null;

function hasWebGlSupport(): boolean {
  if (cachedWebGlSupport !== null) return cachedWebGlSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    cachedWebGlSupport = Boolean(gl);
  } catch {
    cachedWebGlSupport = false;
  }
  return cachedWebGlSupport;
}

function subscribeMedia(onStoreChange: () => void): () => void {
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  motionQuery.addEventListener("change", onStoreChange);
  return () => motionQuery.removeEventListener("change", onStoreChange);
}

function getClientSnapshot(): LanyardMode {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isVeryLowPower =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 2;

  if (reducedMotion || isVeryLowPower || !hasWebGlSupport()) {
    return "static";
  }

  return "webgl";
}

function getServerSnapshot(): LanyardMode {
  return "pending";
}

function StaticStudioPassFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 mt-8 flex justify-center md:absolute md:inset-0 md:z-0 md:mt-0 md:items-center md:justify-end md:pr-[8%] lg:pr-[10%]"
    >
      <div className="flex w-[215px] flex-col items-center md:w-[230px] lg:w-[260px]">
        {/* Tali Biru Royal */}
        <div className="hidden h-24 w-7 bg-gradient-to-r from-[#1D4ED8] via-[#38BDF8] to-[#1E3A8A] shadow-md dark:from-[#0F2459] dark:via-[#2563EB] dark:to-[#0B183B] md:block" />
        {/* Klip Krom */}
        <div className="h-3.5 w-12 rounded-sm bg-gradient-to-b from-slate-200 via-slate-400 to-slate-500 shadow" />
        {/* Kartu Frosted Ice-White / Deep Sapphire (tanpa kotak logo) */}
        <div className="w-full rounded-2xl border-2 border-[#93C5FD]/70 bg-gradient-to-br from-white via-[#F2F8FF] to-[#DCEBFF] p-5 shadow-xl dark:border-[#60A5FA]/55 dark:from-[#0F224A] dark:via-[#071026] dark:to-[#0B1E45] dark:shadow-2xl lg:p-6">
          <div className="flex items-center justify-center py-4">
            {/* Emblem Biru Metalik untuk Light Mode */}
            <svg
              viewBox={`0 0 ${RF_VIEWBOX.width} ${RF_VIEWBOX.height}`}
              className="block w-28 drop-shadow-[0_6px_12px_rgba(15,23,42,0.22)] dark:hidden lg:w-32"
              fill="none"
            >
              <defs>
                <linearGradient id="rf-light-v" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="50%" stopColor="#1D63ED" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
                <linearGradient id="rf-light-d" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="50%" stopColor="#0B6EFD" />
                  <stop offset="100%" stopColor="#1E3A8A" />
                </linearGradient>
              </defs>
              <path d={RF_RIBBON_PATHS.rStem} fill="url(#rf-light-v)" />
              <path d={RF_RIBBON_PATHS.fMidBar} fill="url(#rf-light-d)" />
              <path d={RF_RIBBON_PATHS.rDiagonal} fill="url(#rf-light-d)" />
              <path d={RF_RIBBON_PATHS.rBowl} fill="url(#rf-light-d)" />
              <path d={RF_RIBBON_PATHS.fStem} fill="url(#rf-light-v)" />
              <path d={RF_RIBBON_PATHS.fTopBar} fill="url(#rf-light-d)" />
            </svg>

            {/* Emblem Silver-to-Sky untuk Dark Mode */}
            <svg
              viewBox={`0 0 ${RF_VIEWBOX.width} ${RF_VIEWBOX.height}`}
              className="hidden w-28 drop-shadow-[0_8px_16px_rgba(2,6,23,0.8)] dark:block lg:w-32"
              fill="none"
            >
              <defs>
                <linearGradient id="rf-dark-r" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#CBD5E1" />
                  <stop offset="45%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#94A3B8" />
                </linearGradient>
                <linearGradient id="rf-dark-f" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#BAE6FD" />
                  <stop offset="50%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <path d={RF_RIBBON_PATHS.rStem} fill="url(#rf-dark-r)" />
              <path d={RF_RIBBON_PATHS.fMidBar} fill="url(#rf-dark-f)" />
              <path d={RF_RIBBON_PATHS.rDiagonal} fill="url(#rf-dark-r)" />
              <path d={RF_RIBBON_PATHS.rBowl} fill="url(#rf-dark-r)" />
              <path d={RF_RIBBON_PATHS.fStem} fill="url(#rf-dark-f)" />
              <path d={RF_RIBBON_PATHS.fTopBar} fill="url(#rf-dark-f)" />
            </svg>
          </div>

          <div className="mt-2 space-y-0.5">
            <p className="font-display text-lg font-bold tracking-tight text-[#0B1221] dark:text-white lg:text-xl">
              {SITE_CONFIG.brandName.toUpperCase()}
            </p>
            <p className="font-mono text-[9px] font-semibold tracking-widest text-[#1E3A8A] dark:text-[#38BDF8] lg:text-[10px]">
              MICRO WEB APP BUILDER
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="font-mono text-[9px] text-[#3B82F6] dark:text-slate-400">
                DELIVERY
              </p>
              <p className="font-semibold text-[#0B1221] dark:text-white">
                1–5 Days
              </p>
            </div>
            <div>
              <p className="font-mono text-[9px] text-[#3B82F6] dark:text-slate-400">
                FOCUS
              </p>
              <p className="font-semibold text-[#0B1221] dark:text-white">
                Micro Web
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LanyardCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<LanyardEngine | null>(null);
  const theme = useTheme();
  const themeRef = useRef<ThemeMode>(theme);

  const mode = useSyncExternalStore(
    subscribeMedia,
    getClientSnapshot,
    getServerSnapshot
  );
  const [hasInitError, setHasInitError] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
    engineRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (mode !== "webgl" || hasInitError) return;

    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let cleanup: (() => void) | null = null;

    import("@/lib/three/lanyardEngine")
      .then(({ LanyardEngine }) => {
        if (isDisposed) return;

        const engine = new LanyardEngine(container, themeRef.current);
        engineRef.current = engine;

        let observer: IntersectionObserver | null = null;
        if (typeof IntersectionObserver !== "undefined") {
          observer = new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (entry) {
                engine.setPaused(!entry.isIntersecting);
              }
            },
            { threshold: 0.01 }
          );
          observer.observe(container);
        }

        cleanup = () => {
          observer?.disconnect();
          engineRef.current = null;
          engine.dispose();
        };
      })
      .catch(() => {
        if (!isDisposed) {
          setHasInitError(true);
        }
      });

    return () => {
      isDisposed = true;
      cleanup?.();
      cleanup = null;
    };
  }, [mode, hasInitError]);

  if (mode === "static" || hasInitError) {
    return <StaticStudioPassFallback />;
  }

  if (mode === "pending") {
    return null;
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div
        ref={containerRef}
        aria-label="Kartu interaktif 3D RizzFlow Studio Pass"
        className="h-full w-full select-none"
      />
    </div>
  );
}