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
          className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-[#141720] via-[#0B0D12] to-[#07080B] p-6"
        >
          {[0, 1].map((phone) => (
            <div
              key={phone}
              className={[
                "flex h-[84%] w-[34%] flex-col justify-between rounded-2xl border border-white/15 bg-[#111318]/90 p-3 shadow-xl",
                phone === 1 ? "translate-y-2 opacity-80" : "",
              ].join(" ")}
            >
              <div className="mx-auto h-1 w-8 rounded-full bg-white/15" />
              <div className="space-y-2">
                <div className="mx-auto h-8 w-8 rounded-full border border-white/15 bg-white/[0.05]" />
                <div className="mx-auto h-2 w-3/4 rounded bg-white/20" />
                <div className="mx-auto h-1.5 w-1/2 rounded bg-white/10" />
              </div>
              <div className="h-5 w-full rounded-lg bg-white/15" />
            </div>
          ))}
        </div>
      );
    }

    return (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#141720] via-[#0B0D12] to-[#07080B] p-6"
      >
        <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/12 bg-[#0D0F14]/95 shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
            <span className="ml-2 h-2 w-28 rounded-full bg-white/10" />
          </div>
          <div className="grid flex-1 grid-cols-12 gap-3 p-4">
            <div className="col-span-7 flex flex-col justify-center space-y-2.5">
              <div className="h-2 w-16 rounded bg-white/20" />
              <div className="h-3.5 w-4/5 rounded bg-white/25" />
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-2/3 rounded bg-white/10" />
              <div className="pt-2">
                <div className="h-6 w-24 rounded-md bg-white/20" />
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.04]" />
              <div className="h-8 rounded-lg border border-white/10 bg-white/[0.03]" />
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
      className="fixed inset-0 m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-visible bg-transparent p-0 text-[#F4F4F5] backdrop:bg-black/80 backdrop:backdrop-blur-sm sm:m-auto sm:max-w-2xl sm:p-4"
    >
      {project && (
        <div className="relative max-h-[90svh] w-full overflow-y-auto rounded-t-3xl border border-white/12 bg-[#0E1015] shadow-2xl sm:rounded-2xl">
          {/* Pegangan visual mobile drawer */}
          <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
            <span className="h-1.5 w-12 rounded-full bg-white/20" />
          </div>

          {/* Tombol Tutup (menerima fokus awal saat dialog terbuka) */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#07080B]/85 text-[#F4F4F5] transition-colors hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CBD5E1] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Preview Mockup 16:10 + Wireframe Fallback */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#07080B]">
            <ProjectPreviewMedia
              key={project.id}
              project={project}
              sizes="(max-width: 768px) 100vw, 680px"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1015] via-transparent to-transparent" />
          </div>

          {/* Konten Detail */}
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
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#A1A1AA]">
                  <Clock className="h-3.5 w-3.5 text-[#CBD5E1]" />
                  {project.turnaround}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-xl font-bold text-[#F4F4F5] sm:text-2xl"
              >
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#A1A1AA]">
                {project.shortSummary}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
                  Masalah Umum
                </p>
                <p className="text-sm leading-relaxed text-[#D4D4D8]">
                  {project.problem}
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.05] p-4">
                <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F4F4F5]">
                  Solusi RizzFlow
                </p>
                <p className="text-sm leading-relaxed text-[#E4E4E7]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                Yang Didapatkan
              </p>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#E4E4E7]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#CBD5E1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row">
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