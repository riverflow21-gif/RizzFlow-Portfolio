"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { toggleThemeMode } from "@/lib/theme";
import { RF_RIBBON_PATHS, RF_VIEWBOX } from "@/lib/three/rfMonogramSvg";

type NavSectionId = (typeof SITE_CONFIG.navLinks)[number]["id"];

function MiniRfEmblem() {
  return (
    <svg
      viewBox={`0 0 ${RF_VIEWBOX.width} ${RF_VIEWBOX.height}`}
      className="h-5 w-5"
      fill="none"
      aria-hidden="true"
    >
      <path d={RF_RIBBON_PATHS.rStem} className="fill-[#1E3A8A] dark:fill-[#94A3B8]" />
      <path d={RF_RIBBON_PATHS.fMidBar} className="fill-[#1D63ED] dark:fill-[#38BDF8]" />
      <path d={RF_RIBBON_PATHS.rDiagonal} className="fill-[#0B6EFD] dark:fill-[#E2E8F0]" />
      <path d={RF_RIBBON_PATHS.rBowl} className="fill-[#1D4ED8] dark:fill-[#F8FAFC]" />
      <path d={RF_RIBBON_PATHS.fStem} className="fill-[#0284C7] dark:fill-[#60A5FA]" />
      <path d={RF_RIBBON_PATHS.fTopBar} className="fill-[#0EA5E9] dark:fill-[#7DD3FC]" />
    </svg>
  );
}

function ThemeToggleButton() {
  return (
    <button
      type="button"
      onClick={() => toggleThemeMode()}
      aria-label="Ganti tema gelap atau terang"
      title="Ganti tema gelap / terang"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100/80 text-slate-700 transition-colors hover:border-[#1D63ED]/50 hover:bg-[#DBEAFE]/70 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED] cursor-pointer dark:border-slate-700/70 dark:bg-white/[0.05] dark:text-[#CBD5E1] dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#1D4ED8]/20 dark:hover:text-white"
    >
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
      <Moon className="block h-4 w-4 dark:hidden" aria-hidden="true" />
    </button>
  );
}

export function Navbar() {
  const [activeId, setActiveId] = useState<NavSectionId>("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const mobileNavRef = useRef<HTMLDivElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sectionIds = SITE_CONFIG.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleSections = new Set<NavSectionId>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as NavSectionId;
          if (entry.isIntersecting) {
            visibleSections.add(id);
          } else {
            visibleSections.delete(id);
          }
        }

        if (visibleSections.size > 0) {
          const firstActive = sectionIds.find((id) => visibleSections.has(id));
          if (firstActive) {
            setActiveId(firstActive);
          }
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDownOutside = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (
        mobileNavRef.current &&
        target &&
        !mobileNavRef.current.contains(target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDownOutside);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDownOutside);
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-28 bg-gradient-to-b from-[#EBF0F8] via-[#EBF0F8]/80 to-transparent dark:from-[#04070F]/95 dark:via-[#04070F]/55"
      />

      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4">
        {/* Desktop: Light Mode = soft sky pill aktif | Dark Mode = garis bawah biru langit elegan */}
        <nav
          aria-label="Primary navigation"
          className="glass-pill-nav pointer-events-auto mx-auto hidden w-fit items-center gap-1 rounded-full p-1.5 md:flex"
        >
          <a
            href="#home"
            aria-label={SITE_CONFIG.brandName}
            className="mr-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent transition-colors hover:bg-[#DBEAFE]/60 dark:hover:bg-white/[0.08]"
          >
            <MiniRfEmblem />
          </a>

          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative inline-flex min-h-[36px] items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#DBEAFE] font-semibold text-[#1D4ED8] dark:bg-transparent dark:font-semibold dark:text-white"
                    : "text-slate-700 hover:bg-slate-900/[0.05] hover:text-slate-950 dark:text-[#93C5FD]/80 dark:hover:bg-white/[0.06] dark:hover:text-white",
                ].join(" ")}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3.5 bottom-1 hidden h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#93C5FD] to-[#38BDF8] dark:block"
                  />
                )}
              </a>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px bg-slate-300 dark:bg-slate-700/80"
          />

          <ThemeToggleButton />
        </nav>

        {/* Mobile: Glass Pill + Theme Toggle + Menu Dropdown */}
        <div
          ref={mobileNavRef}
          className="pointer-events-auto mx-auto max-w-md md:hidden"
        >
          <div className="glass-pill-nav flex items-center justify-between rounded-full px-2.5 py-2">
            <a
              href="#home"
              onClick={closeMenu}
              className="inline-flex items-center gap-2.5 pl-1 text-slate-900 dark:text-[#F8FAFC]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100/80 dark:border-slate-700/70 dark:bg-white/[0.06]">
                <MiniRfEmblem />
              </span>
              <span className="font-display text-sm font-semibold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </a>

            <div className="flex items-center gap-1.5">
              <ThemeToggleButton />

              <button
                ref={toggleButtonRef}
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-menu"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/80 bg-slate-100/80 text-slate-800 transition-colors hover:bg-slate-200/80 cursor-pointer dark:border-slate-700/70 dark:bg-white/[0.05] dark:text-[#F8FAFC] dark:hover:bg-white/[0.12]"
              >
                {isMobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <nav
              id="mobile-nav-menu"
              aria-label="Mobile navigation"
              className="glass-pill-nav mt-2 rounded-3xl p-2"
            >
              <div className="flex flex-col gap-1">
                {SITE_CONFIG.navLinks.map((link, index) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      ref={index === 0 ? firstMobileLinkRef : undefined}
                      href={link.href}
                      onClick={() => {
                        setActiveId(link.id);
                        closeMenu();
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={[
                        "flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[#1D63ED] text-white"
                          : "text-slate-700 hover:bg-slate-900/[0.05] hover:text-slate-950 dark:text-[#CBD5E1] dark:hover:bg-white/[0.06] dark:hover:text-white",
                      ].join(" ")}
                    >
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}