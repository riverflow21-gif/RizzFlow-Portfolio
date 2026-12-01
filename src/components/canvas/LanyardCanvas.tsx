"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SITE_CONFIG } from "@/config/site";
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
  const desktopQuery = window.matchMedia("(min-width: 1024px)");

  motionQuery.addEventListener("change", onStoreChange);
  desktopQuery.addEventListener("change", onStoreChange);

  return () => {
    motionQuery.removeEventListener("change", onStoreChange);
    desktopQuery.removeEventListener("change", onStoreChange);
  };
}

function getClientSnapshot(): LanyardMode {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
  const isVeryLowPower =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 2;

  if (reducedMotion || !isDesktop || isVeryLowPower || !hasWebGlSupport()) {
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
      className="pointer-events-none relative z-10 mt-10 flex justify-center lg:absolute lg:inset-0 lg:z-0 lg:mt-0 lg:items-center lg:justify-end lg:pr-[10%]"
    >
      <div className="flex w-[240px] flex-col items-center sm:w-[260px]">
        <div className="hidden h-24 w-6 border-x border-white/15 bg-[#101218] lg:block" />
        <div className="h-3 w-12 rounded-sm bg-gradient-to-b from-zinc-300 to-zinc-500" />
        <div className="w-full rounded-2xl border border-white/15 bg-gradient-to-b from-[#14161D] to-[#08090D] p-5 shadow-2xl">
          <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-widest text-zinc-400">
            <span>STUDIO PASS</span>
            <span>01</span>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center rounded-xl border border-white/10 bg-gradient-to-b from-[#1B1E27] to-[#0B0D12] p-4">
            <svg
              viewBox={`0 0 ${RF_VIEWBOX.width} ${RF_VIEWBOX.height}`}
              className="w-36 drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]"
              fill="none"
            >
              <defs>
                <linearGradient id="rf-silver-v" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#52525B" />
                  <stop offset="40%" stopColor="#F4F4F5" />
                  <stop offset="100%" stopColor="#71717A" />
                </linearGradient>
                <linearGradient id="rf-silver-d" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A1A1AA" />
                  <stop offset="45%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#52525B" />
                </linearGradient>
                <linearGradient id="rf-silver-h" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#52525B" />
                  <stop offset="45%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#A1A1AA" />
                </linearGradient>
              </defs>
              <path d={RF_RIBBON_PATHS.rStem} fill="url(#rf-silver-v)" />
              <path d={RF_RIBBON_PATHS.fMidBar} fill="url(#rf-silver-h)" />
              <path d={RF_RIBBON_PATHS.rDiagonal} fill="url(#rf-silver-d)" />
              <path d={RF_RIBBON_PATHS.rBowl} fill="url(#rf-silver-d)" />
              <path d={RF_RIBBON_PATHS.fStem} fill="url(#rf-silver-v)" />
              <path d={RF_RIBBON_PATHS.fTopBar} fill="url(#rf-silver-h)" />
            </svg>
          </div>
          <div className="mt-4 space-y-1">
            <p className="font-display text-lg font-bold tracking-tight text-[#E4E4E7]">
              {SITE_CONFIG.brandName.toUpperCase()}
            </p>
            <p className="font-mono text-[10px] tracking-widest text-zinc-400">
              MICRO WEB APP BUILDER
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3.5 text-xs">
            <div>
              <p className="font-mono text-[9px] text-zinc-500">DELIVERY</p>
              <p className="font-medium text-zinc-200">1–5 Days</p>
            </div>
            <div>
              <p className="font-mono text-[9px] text-zinc-500">FOCUS</p>
              <p className="font-medium text-zinc-200">Micro Web</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LanyardCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mode = useSyncExternalStore(
    subscribeMedia,
    getClientSnapshot,
    getServerSnapshot
  );
  const [hasInitError, setHasInitError] = useState(false);

  useEffect(() => {
    if (mode !== "webgl" || hasInitError) return;

    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let cleanup: (() => void) | null = null;

    import("@/lib/three/lanyardEngine")
      .then(({ LanyardEngine }) => {
        if (isDisposed) return;

        const engine = new LanyardEngine(container);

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