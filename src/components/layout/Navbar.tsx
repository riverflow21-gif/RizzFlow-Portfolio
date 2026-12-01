"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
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
      <path d={RF_RIBBON_PATHS.rStem} fill="#A1A1AA" />
      <path d={RF_RIBBON_PATHS.fMidBar} fill="#D4D4D8" />
      <path d={RF_RIBBON_PATHS.rDiagonal} fill="#E4E4E7" />
      <path d={RF_RIBBON_PATHS.rBowl} fill="#F4F4F5" />
      <path d={RF_RIBBON_PATHS.fStem} fill="#E4E4E7" />
      <path d={RF_RIBBON_PATHS.fTopBar} fill="#FFFFFF" />
    </svg>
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
      {/* Top Gradient Mask pelindung keterbacaan gelembung navbar saat teks melintas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-24 bg-gradient-to-b from-[#07080B]/92 via-[#07080B]/48 to-transparent"
      />

      <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4">
        {/* Desktop: Floating Glass Pill Navbar */}
        <nav
          aria-label="Primary navigation"
          className="glass-pill-nav pointer-events-auto mx-auto hidden w-fit items-center gap-1 rounded-full p-1.5 md:flex"
        >
          <a
            href="#home"
            aria-label={SITE_CONFIG.brandName}
            className="mr-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] transition-colors hover:bg-white/[0.12]"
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
                  "inline-flex min-h-[36px] items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-[#F4F4F5] text-[#07080B] shadow-sm"
                    : "text-[#A1A1AA] hover:bg-white/[0.06] hover:text-[#F4F4F5]",
                ].join(" ")}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile: Glass Pill + Dropdown Terkelola */}
        <div
          ref={mobileNavRef}
          className="pointer-events-auto mx-auto max-w-md md:hidden"
        >
          <div className="glass-pill-nav flex items-center justify-between rounded-full px-2.5 py-2">
            <a
              href="#home"
              onClick={closeMenu}
              className="inline-flex items-center gap-2.5 pl-1 text-[#F4F4F5]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.07]">
                <MiniRfEmblem />
              </span>
              <span className="font-display text-sm font-semibold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </a>

            <button
              ref={toggleButtonRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-[#F4F4F5] transition-colors hover:bg-white/[0.12] cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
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
                          ? "bg-[#F4F4F5] text-[#07080B]"
                          : "text-[#D4D4D8] hover:bg-white/[0.06] hover:text-white",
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