"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Code2,
  ExternalLink,
  FolderKanban,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import {
  ProjectModal,
  ProjectPreviewMedia,
} from "@/components/ui/ProjectModal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CERTIFICATES, TECH_STACK } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";
import type {
  BriefProjectType,
  CertificateItem,
  PortfolioTab,
  ProjectItem,
  TechStackIconKey,
} from "@/types";

const DISPLAYED_PROJECTS = PROJECTS.slice(0, 3);

const PORTFOLIO_TABS: {
  id: PortfolioTab;
  label: string;
  icon: typeof FolderKanban;
}[] = [
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "stack", label: "Tech Stack", icon: Code2 },
];

function TechStackIcon({ iconKey }: { iconKey: TechStackIconKey }) {
  switch (iconKey) {
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M11 21V11l11 13M21 11v7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="currentColor"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            TS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="currentColor" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            transform="rotate(120 16 16)"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M9.5 14c1.2-3.4 3.5-5 6.8-5 4.4 0 5 3.3 7.3 3.9 1.5.4 2.8-.2 3.9-1.8-1.2 3.4-3.5 5-6.8 5-4.4 0-5-3.3-7.3-3.9-1.5-.4-2.8.2-3.9 1.8ZM4.5 20.5c1.2-3.4 3.5-5 6.8-5 4.4 0 5 3.3 7.3 3.9 1.5.4 2.8-.2 3.9-1.8-1.2 3.4-3.5 5-6.8 5-4.4 0-5-3.3-7.3-3.9-1.5-.4-2.8.2-3.9 1.8Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <text
            x="16"
            y="21"
            textAnchor="middle"
            fill="currentColor"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M6 5h20l-2 20-8 2.5L8 25 6 5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M11 11h10l-.4 4H12l.4 4.5 3.6 1 3.6-1 .2-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M6 5h20l-2 20-8 2.5L8 25 6 5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M11 11h10l-.8 9-4.2 1.4-4.2-1.4-.3-3h9"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "three":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M16 4 28 25H4L16 4Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M16 11 22 22H10L16 11Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "gsap":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M6 22c3-8 7-12 10-12s4 12 10 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="6" cy="22" r="2" fill="currentColor" />
          <circle cx="26" cy="22" r="2" fill="currentColor" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <path
            d="M17.5 4 7 18h8.5L14.5 28 25 14h-8.5L17.5 4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="10" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="10" cy="24" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="22" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M10 10.5v11M10 14h9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M16 6 27 25H5L16 6Z" fill="currentColor" />
        </svg>
      );
  }
}

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const certDialogRef = useRef<HTMLDialogElement | null>(null);
  const certCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const certPreviousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = certDialogRef.current;
    if (!dialog || !selectedCert) return;

    certPreviousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (!dialog.open) {
      dialog.showModal();
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    certCloseBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      if (dialog.open) {
        dialog.close();
      }
      certPreviousFocusRef.current?.focus();
    };
  }, [selectedCert]);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleOrderSimilar = useCallback((briefType: BriefProjectType) => {
    setSelectedProject(null);

    window.dispatchEvent(
      new CustomEvent("rizzflow:prefill-brief", {
        detail: { projectType: briefType },
      })
    );

    window.setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }, []);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const total = PORTFOLIO_TABS.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % total;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = total - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const nextTab = PORTFOLIO_TABS[nextIndex];
    setActiveTab(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="portfolio" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="up">
          <SectionHeading align="center" title="Portfolio" />
        </ScrollReveal>

        {/* Tab Bar Ringkas Terpusat (Biru Matte tanpa glow) */}
        <div
          role="tablist"
          aria-label="Navigasi kategori portofolio"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {PORTFOLIO_TABS.map((tab, index) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`portfolio-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`portfolio-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={[
                  "inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer sm:px-5 sm:text-sm",
                  isActive
                    ? "bg-[#1D4ED8] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-[#F8FAFC]",
                ].join(" ")}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* PANEL 1: 3 PROJECTS RINGKAS 1 BARIS */}
        {activeTab === "projects" && (
          <div
            id="portfolio-panel-projects"
            role="tabpanel"
            aria-labelledby="portfolio-tab-projects"
            tabIndex={0}
            className="grid gap-5 focus-visible:outline-none md:grid-cols-2 lg:grid-cols-3"
          >
            {DISPLAYED_PROJECTS.map((project) => {
              const hasLiveDemo =
                project.status === "live" && Boolean(project.liveUrl);

              return (
                <GlassCard
                  key={project.id}
                  interactive
                  className="group flex flex-col p-4 transition-transform duration-200 hover:-translate-y-1 sm:p-5"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Lihat detail ${project.title}`}
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/90 bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer dark:border-slate-700/60 dark:bg-[#080E1B]"
                  >
                    <ProjectPreviewMedia
                      project={project}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      imageClassName="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </button>

                  <article className="mt-4 flex flex-1 flex-col">
                    <h3 className="font-display text-base font-bold leading-snug text-slate-950 dark:text-[#F8FAFC] sm:text-lg">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:underline cursor-pointer dark:hover:text-[#93C5FD]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-[13px]">
                      {project.shortSummary}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300/85 bg-slate-100/80 px-3.5 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:border-[#1D4ED8]/50 hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer dark:border-slate-700/70 dark:bg-slate-800/45 dark:text-[#E2E8F0] dark:hover:border-[#3B82F6]/50 dark:hover:bg-[#1D4ED8] dark:hover:text-white"
                      >
                        Details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>

                      {hasLiveDemo && project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                </GlassCard>
              );
            })}
          </div>
        )}

        {/* PANEL 2: CERTIFICATES */}
        {activeTab === "certificates" && (
          <div
            id="portfolio-panel-certificates"
            role="tabpanel"
            aria-labelledby="portfolio-tab-certificates"
            tabIndex={0}
            className="grid gap-5 focus-visible:outline-none md:grid-cols-3"
          >
            {CERTIFICATES.map((cert) => (
              <GlassCard
                key={cert.id}
                interactive
                className="overflow-hidden transition-transform duration-200 hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group flex h-full w-full flex-col justify-between gap-5 p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] cursor-pointer"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#1D4ED8]/20 bg-[#1D4ED8]/10 text-[#1D4ED8] dark:border-[#3B82F6]/25 dark:bg-[#1D4ED8]/20 dark:text-[#60A5FA]">
                        <Award className="h-4 w-4" />
                      </span>
                      <Badge variant="subtle">{cert.year}</Badge>
                    </div>

                    <div className="space-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-[#94A3B8]">
                        {cert.category}
                      </p>
                      <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#93C5FD]">
                        {cert.issuer}
                      </p>
                    </div>

                    <p className="line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-[#94A3B8] sm:text-[13px]">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 group-hover:text-[#1D4ED8] dark:text-[#CBD5E1] dark:group-hover:text-[#60A5FA]">
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </button>
              </GlassCard>
            ))}
          </div>
        )}

        {/* PANEL 3: TECH STACK */}
        {activeTab === "stack" && (
          <div
            id="portfolio-panel-stack"
            role="tabpanel"
            aria-labelledby="portfolio-tab-stack"
            tabIndex={0}
            className="grid grid-cols-2 gap-3.5 focus-visible:outline-none sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {TECH_STACK.map((tech) => (
              <GlassCard
                key={tech.id}
                interactive
                className="group flex flex-col items-center justify-center gap-3 p-5 text-center transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 transition-colors group-hover:border-[#1D4ED8]/45 group-hover:text-[#1D4ED8] dark:border-slate-700/60 dark:bg-[#0A1120] dark:text-[#CBD5E1] dark:group-hover:border-[#3B82F6]/50 dark:group-hover:text-[#60A5FA]">
                  <TechStackIcon iconKey={tech.iconKey} />
                </span>
                <div className="space-y-0.5">
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {tech.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#64748B]">
                    {tech.category}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseModal}
        onOrderSimilar={handleOrderSimilar}
      />

      <dialog
        ref={certDialogRef}
        aria-labelledby={selectedCert ? "cert-modal-title" : undefined}
        onCancel={(event) => {
          event.preventDefault();
          setSelectedCert(null);
        }}
        onClick={(event) => {
          if (event.target === certDialogRef.current) {
            setSelectedCert(null);
          }
        }}
        className="fixed inset-0 m-auto max-h-[90svh] w-full max-w-lg overflow-visible bg-transparent p-4 text-slate-900 backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm dark:text-[#F8FAFC] dark:backdrop:bg-[#020612]/80"
      >
        {selectedCert && (
          <div className="relative w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700/60 dark:bg-[#0B1221] sm:p-7">
            <button
              ref={certCloseBtnRef}
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Tutup detail sertifikat"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-800 hover:border-[#1D4ED8]/50 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer dark:border-slate-700/70 dark:bg-[#060A14]/80 dark:text-[#F8FAFC] dark:hover:border-[#3B82F6]/60 dark:hover:bg-[#13203A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-5">
              {selectedCert.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#060A14]">
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    fill
                    sizes="500px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="space-y-2 pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="silver">{selectedCert.year}</Badge>
                  <Badge variant="subtle">{selectedCert.category}</Badge>
                </div>
                <h3
                  id="cert-modal-title"
                  className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]"
                >
                  {selectedCert.title}
                </h3>
                <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#93C5FD]">
                  {selectedCert.issuer}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {selectedCert.summary}
              </p>

              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] dark:hover:bg-[#2563EB]"
                >
                  Verifikasi Kredensial
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}