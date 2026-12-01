"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MonogramFallback } from "@/components/canvas/MonogramFallback";

type StarfieldMode = "pending" | "webgl" | "static";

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

function subscribeMotion(onStoreChange: () => void): () => void {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onStoreChange);
  return () => query.removeEventListener("change", onStoreChange);
}

function getClientSnapshot(): StarfieldMode {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return reducedMotion || !hasWebGlSupport() ? "static" : "webgl";
}

function getServerSnapshot(): StarfieldMode {
  return "pending";
}

export function StarfieldCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mode = useSyncExternalStore(
    subscribeMotion,
    getClientSnapshot,
    getServerSnapshot
  );
  const [hasInitError, setHasInitError] = useState(false);

  const showStaticFallback = mode === "static" || hasInitError;

  useEffect(() => {
    if (mode !== "webgl" || hasInitError) return;

    const container = containerRef.current;
    if (!container) return;

    let isDisposed = false;
    let cleanup: (() => void) | null = null;

    import("@/lib/three/starfieldEngine")
      .then(({ StarfieldEngine }) => {
        if (isDisposed) return;

        const engine = new StarfieldEngine(container);

        const handleNativeScroll = () => {
          engine.setScrollY(window.scrollY);
        };

        engine.setScrollY(window.scrollY);
        window.addEventListener("scroll", handleNativeScroll, {
          passive: true,
        });

        cleanup = () => {
          window.removeEventListener("scroll", handleNativeScroll);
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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07080B]"
    >
      {/* 2 Cercah cahaya atmosferik monokrom lembut */}
      <div className="cosmic-glow-top-right absolute inset-0" />
      <div className="cosmic-glow-bottom-left absolute inset-0" />

      {showStaticFallback ? (
        <MonogramFallback />
      ) : (
        <div ref={containerRef} className="absolute inset-0" />
      )}
    </div>
  );
}