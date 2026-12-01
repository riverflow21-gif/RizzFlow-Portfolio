"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Clock, ExternalLink, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { BriefProjectType, ProjectItem } from "@/types";

interface ProjectPreviewMediaProps {
  project: ProjectItem;
  sizes: string;
  imageClassName?: string;
}

export function ProjectPreviewMedia({
  project,
  sizes,
  imageClassName = "object-cover",
}: ProjectPreviewMediaProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    const isMobilePreview = project.category === "undangan-interaktif";

    if (isMobilePreview) {
      return (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-slate-100 via-slate-200/80 to-slate-100 p-6 dark:from-[#111C33] dark:via-[#0B1222] dark:to-[#060A14]"
        >
          {[0, 1].map((phone) => (
            <div
              key={phone}
              className={[
                "flex h-[84%] w-[34%] flex-col justify-between rounded-2xl border border-slate-300/80 bg-white/95 p-3 shadow-md dark:border-slate-700/60 dark:bg-[#0D1526]/95 dark:shadow-xl",
                phone === 1 ? "translate-y-2 opacity-80" : "",
              ].join(" ")}
            >
              <div className="mx-auto h-1 w-8 rounded-full bg-slate-300 dark:bg-slate-600/50" />
              <div className="space-y-2">
                <div className="mx-auto h-8 w-8 rounded-full border border-[#1D4ED8]/25 bg-[#1D4ED8]/10 dark:border-[#3B82F6]/30 dark:bg-[#3B82F6]/10" />
                <div className="mx-auto h-2 w-3/4 rounded bg-slate-300/80 dark:bg-slate-300/25" />
                <div className="mx-auto h-1.5 w-1/2 rounded bg-slate-200 dark:bg-slate-400/15" />
              </div>
              <div className="h-5 w-full rounded-lg bg-[#1D4ED8]/85" />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200/80 to-slate-100 p-6 dark:from-[#111C33] dark:via-[#0B1222] dark:to-[#060A14]"
      >
        <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-300/80 bg-white/95 shadow-lg dark:border-slate-700/60 dark:bg-[#0A101E]/95 dark:shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-slate-200 px-3 py-2 dark:border-slate-800/80">
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-500/50" />
            <span className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-600/40" />
            <span className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-700/40" />
            <span className="ml-2 h-2 w-28 rounded-full bg-slate-200 dark:bg-slate-700/40" />
          </div>
          <div className="grid flex-1 grid-cols-12 gap-3 p-4">
            <div className="col-span-7 flex flex-col justify-center space-y-2.5">
              <div className="h-2 w-16 rounded bg-[#1D4ED8]/35 dark:bg-[#3B82F6]/45" />
              <div className="h-3.5 w-4/5 rounded bg-slate-300/90 dark:bg-slate-200/25" />
              <div className="h-2 w-full rounded bg-slate-200 dark:bg-slate-400/15" />
              <div className="h-2 w-2/3 rounded bg-slate-200 dark:bg-slate-400/15" />
              <div className="pt-2">
                <div className="h-6 w-24 rounded-md bg-[#1D4ED8]/85" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-lg border border-slate-200 bg-slate-100/90 dark:border-slate-700/50 dark:bg-[#121D33]/60" />
              <div className="h-8 rounded-lg border border-slate-200 bg-slate-100/70 dark:border-slate-700/50 dark:bg-[#121D33]/40" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={project.previewImage}
      alt={`Pratinjau ${project.title}`}
      fill
      sizes={sizes}
      onError={() => setHasError(true)}
      className={imageClassName}
    />
  );
}

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOrderSimilar: (briefType: BriefProjectType) => void;
}

export function ProjectModal({
  project,
  onClose,
  onOrderSimilar,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) {
        dialog.close();
      }
      previousFocusRef.current?.focus();
    };
  }, [project]);

  const hasLiveDemo = Boolean(project?.status === "live" && project.liveUrl);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={project ? "project-modal-title" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-visible bg-transparent p-0 text-slate-900 backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm dark:text-[#F8FAFC] dark:backdrop:bg-[#020612]/80 sm:m-auto sm:max-w-2xl sm:p-4"
    >
      {project && (
        <div className="relative max-h-[90svh] w-full overflow-y-auto rounded-t-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/60 dark:bg-[#0B1221] sm:rounded-2xl">
          <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
            <span className="h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-600/60" />
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-800 transition-colors hover:border-[#1D4ED8]/50 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] cursor-pointer dark:border-slate-700/70 dark:bg-[#060A14]/85 dark:text-[#F8FAFC] dark:hover:border-[#3B82F6]/60 dark:hover:bg-[#13203A]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800/80 dark:bg-[#060A14]">
            <ProjectPreviewMedia
              key={project.id}
              project={project}
              sizes="(max-width: 768px) 100vw, 680px"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-transparent dark:from-[#0B1221]" />
          </div>

          <div className="space-y-6 p-5 sm:p-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant={hasLiveDemo ? "solid" : "silver"}
                  dot={hasLiveDemo}
                >
                  {hasLiveDemo ? "Live Demo" : "Interactive Preview"}
                </Badge>
                <Badge variant="subtle">{project.categoryLabel}</Badge>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-[#94A3B8]">
                  <Clock className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                  {project.turnaround}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC] sm:text-2xl"
              >
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                {project.shortSummary}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800/80 dark:bg-[#080E1B]">
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#64748B]">
                  Masalah Umum
                </p>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-[#CBD5E1]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-[#1D4ED8]/20 bg-[#1D4ED8]/[0.06] p-4 dark:border-[#3B82F6]/25 dark:bg-[#1D4ED8]/[0.12]">
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#1D4ED8] dark:text-[#93C5FD]">
                  Solusi RizzFlow
                </p>
                <p className="text-sm leading-relaxed text-slate-800 dark:text-[#E2E8F0]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-[#94A3B8]">
                Yang Didapatkan
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-[#E2E8F0]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 dark:border-slate-800/80 sm:flex-row">
              {hasLiveDemo && project.liveUrl && (
                <Button
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="sm:flex-1"
                >
                  Lihat Live Demo
                  <ExternalLink className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant={hasLiveDemo ? "secondary" : "primary"}
                className="sm:flex-1"
                onClick={() => onOrderSimilar(project.briefType)}
              >
                Buat Web Seperti Ini
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}