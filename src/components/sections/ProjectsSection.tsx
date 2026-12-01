"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Clock,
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
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";
import type {
  BriefProjectType,
  CertificateItem,
  PortfolioTab,
  ProjectCategory,
  ProjectItem,
  TechStackIconKey,
} from "@/types";

const PORTFOLIO_TABS: {
  id: PortfolioTab;
  label: string;
  icon: typeof FolderKanban;
  count: number;
}[] = [
  { id: "projects", label: "Projects", icon: FolderKanban, count: PROJECTS.length },
  {
    id: "certificates",
    label: "Certificates",
    icon: Award,
    count: CERTIFICATES.length,
  },
  { id: "stack", label: "Tech Stack", icon: Code2, count: TECH_STACK.length },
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
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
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

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const isSingleFeatured = filteredProjects.length === 1;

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
    <section id="projects" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-9 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="clip">
          <SectionHeading
            align="center"
            eyebrow="PORTFOLIO SHOWCASE"
            title="Portfolio"
            description="Jelajahi karya micro-website pilihan, rekam pelatihan, dan teknologi yang saya gunakan untuk membangun setiap produk."
          />
        </ScrollReveal>

        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Navigasi kategori portofolio"
            className="glass-surface grid w-full max-w-2xl grid-cols-3 gap-1.5 rounded-2xl p-1.5"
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
                    "flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] cursor-pointer sm:text-sm",
                    isActive
                      ? "bg-[#F4F4F5] text-[#07080B] shadow-sm"
                      : "text-[#A1A1AA] hover:bg-white/[0.05] hover:text-[#F4F4F5]",
                  ].join(" ")}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                  <span
                    className={[
                      "hidden rounded-full px-1.5 py-0.5 font-mono text-[10px] sm:inline-block",
                      isActive
                        ? "bg-black/10 text-[#07080B]"
                        : "bg-white/[0.06] text-[#A1A1AA]",
                    ].join(" ")}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PANEL 1: PROJECTS */}
        {activeTab === "projects" && (
          <div
            id="portfolio-panel-projects"
            role="tabpanel"
            aria-labelledby="portfolio-tab-projects"
            tabIndex={0}
            className="space-y-7 focus-visible:outline-none"
          >
            <div
              role="group"
              aria-label="Filter jenis proyek"
              className="flex flex-wrap justify-center gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.value;
                return (
                  <button
                    key={category.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category.value)}
                    className={[
                      "min-h-[38px] rounded-full border px-4 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] cursor-pointer sm:text-sm",
                      isActive
                        ? "border-white/40 bg-white/[0.12] text-[#F4F4F5]"
                        : "border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5]",
                    ].join(" ")}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div
              className={
                isSingleFeatured
                  ? "grid grid-cols-1 gap-6"
                  : "grid gap-6 md:grid-cols-2"
              }
            >
              {filteredProjects.map((project) => {
                const hasLiveDemo =
                  project.status === "live" && Boolean(project.liveUrl);

                return (
                  <GlassCard
                    key={project.id}
                    interactive
                    className={[
                      "group overflow-hidden",
                      isSingleFeatured
                        ? "grid lg:grid-cols-12"
                        : "flex flex-col",
                    ].join(" ")}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Lihat detail ${project.title}`}
                      className={[
                        "relative aspect-[16/10] w-full overflow-hidden border-white/10 bg-[#0D0F14] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CBD5E1] cursor-pointer",
                        isSingleFeatured
                          ? "border-b lg:col-span-7 lg:aspect-auto lg:min-h-[320px] lg:border-b-0 lg:border-r"
                          : "border-b",
                      ].join(" ")}
                    >
                      <ProjectPreviewMedia
                        project={project}
                        sizes={
                          isSingleFeatured
                            ? "(max-width: 1024px) 100vw, 60vw"
                            : "(max-width: 768px) 100vw, 50vw"
                        }
                        imageClassName="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      {/* Gradasi atas & bawah agar lencana selalu kontras pada screenshot terang maupun gelap */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080B]/60 via-transparent to-[#07080B]/75" />

                      <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#07080B]/85 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#F4F4F5] shadow-[0_4px_16px_rgba(0,0,0,0.48)] backdrop-blur-md">
                          {hasLiveDemo && (
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#F4F4F5]"
                            />
                          )}
                          {hasLiveDemo ? "Live Demo" : "Interactive Preview"}
                        </span>
                      </div>
                    </button>

                    <article
                      className={[
                        "flex flex-1 flex-col justify-between gap-5 p-6",
                        isSingleFeatured ? "lg:col-span-5 lg:p-8" : "",
                      ].join(" ")}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#CBD5E1]">
                            {project.categoryLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A1A1AA]">
                            <Clock className="h-3.5 w-3.5 text-[#CBD5E1]" />
                            {project.turnaround}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-[#F4F4F5] sm:text-xl">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left transition-colors hover:text-white focus-visible:outline-none focus-visible:underline cursor-pointer"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p className="text-sm leading-relaxed text-[#A1A1AA]">
                          {project.shortSummary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg text-xs font-medium text-[#D4D4D8] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] cursor-pointer sm:text-sm"
                        >
                          Details
                          <ArrowUpRight className="h-4 w-4" />
                        </button>

                        {hasLiveDemo && project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-[#F4F4F5] transition-colors hover:bg-[#F4F4F5] hover:text-[#07080B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1]"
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
          </div>
        )}

        {/* PANEL 2: CERTIFICATES */}
        {activeTab === "certificates" && (
          <div
            id="portfolio-panel-certificates"
            role="tabpanel"
            aria-labelledby="portfolio-tab-certificates"
            tabIndex={0}
            className="grid gap-6 focus-visible:outline-none md:grid-cols-3"
          >
            {CERTIFICATES.map((cert) => (
              <GlassCard key={cert.id} interactive className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="group flex h-full w-full flex-col justify-between gap-6 p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CBD5E1] cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#F4F4F5]">
                        <Award className="h-5 w-5" />
                      </span>
                      <Badge variant="subtle">{cert.year}</Badge>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                        {cert.category}
                      </p>
                      <h3 className="font-display text-base font-bold text-[#F4F4F5] sm:text-lg">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-medium text-[#CBD5E1]">
                        {cert.issuer}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="flex w-full items-center justify-between border-t border-white/10 pt-4 text-xs font-medium text-[#D4D4D8] group-hover:text-white">
                    <span>Lihat Ringkasan</span>
                    <ArrowUpRight className="h-4 w-4" />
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
            className="grid grid-cols-2 gap-4 focus-visible:outline-none sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {TECH_STACK.map((tech) => (
              <GlassCard
                key={tech.id}
                interactive
                className="group flex flex-col items-center justify-center gap-3 p-5 text-center transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#E4E4E7] transition-colors group-hover:border-white/30 group-hover:text-white">
                  <TechStackIcon iconKey={tech.iconKey} />
                </span>
                <div className="space-y-0.5">
                  <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                    {tech.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#71717A]">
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
        className="fixed inset-0 m-auto max-h-[90svh] w-full max-w-lg overflow-visible bg-transparent p-4 text-[#F4F4F5] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        {selectedCert && (
          <div className="relative w-full rounded-2xl border border-white/15 bg-[#0E1015] p-6 shadow-2xl sm:p-7">
            <button
              ref={certCloseBtnRef}
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Tutup detail sertifikat"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F4F4F5] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-5">
              {selectedCert.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#07080B]">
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
                  className="font-display text-xl font-bold text-[#F4F4F5]"
                >
                  {selectedCert.title}
                </h3>
                <p className="text-sm font-medium text-[#CBD5E1]">
                  {selectedCert.issuer}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                {selectedCert.summary}
              </p>

              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#F4F4F5] px-4 py-2 text-sm font-medium text-[#07080B] hover:bg-white"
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