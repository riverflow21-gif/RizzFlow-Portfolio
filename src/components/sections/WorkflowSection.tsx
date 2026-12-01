import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WORKFLOW_STEPS } from "@/data/advantages";

export function WorkflowSection() {
  return (
    <section
      aria-label="Alur pengerjaan"
      className="pb-14 pt-4 sm:pb-20 sm:pt-6"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-12 border-t border-white/[0.08] pt-12 sm:pt-14">
          <ScrollReveal variant="clip">
            <SectionHeading
              align="center"
              eyebrow="WORKFLOW"
              title="3 Langkah Ringkas Sampai Link Aktif"
              description="Alur kerja terbuka dan terukur—dari brief singkat hingga serah terima tautan siap pakai."
            />
          </ScrollReveal>

          <div className="relative">
            {/* Desktop Horizontal Pulse Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-6 hidden h-px overflow-hidden bg-white/12 lg:block"
            >
              <div className="animate-rail-pulse-x h-full w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
            </div>

            <ScrollReveal
              stagger
              className="grid gap-10 border-l border-white/15 pl-6 lg:grid-cols-3 lg:gap-10 lg:border-l-0 lg:pl-0"
            >
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="relative space-y-5">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 -ml-[45px] inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#07080B] font-mono text-sm font-semibold text-[#F4F4F5] shadow-[0_0_0_6px_#07080B] lg:ml-0">
                      {item.step}
                    </span>
                    <span className="h-px flex-1 bg-white/10 lg:hidden" />
                  </div>

                  <div className="space-y-2.5 lg:pr-4">
                    <h3 className="font-display text-lg font-bold text-[#F4F4F5] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-[#D4D4D8]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1]" />
                    <span>{item.note}</span>
                  </div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}