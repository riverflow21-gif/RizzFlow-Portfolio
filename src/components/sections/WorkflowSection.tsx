import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WORKFLOW_STEPS } from "@/data/advantages";

export function WorkflowSection() {
  return (
    <section
      aria-label="Alur pengerjaan"
      className="pb-12 pt-0 sm:pb-16 sm:pt-2"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-9 border-t border-slate-300/80 pt-8 dark:border-slate-800/80 sm:pt-10">
          <ScrollReveal variant="up">
            <SectionHeading align="center" title="Workflow" />
          </ScrollReveal>

          <div className="relative">
            {/* Desktop Horizontal Pulse Rail lebih tegas di Light Mode */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-12 right-12 top-6 hidden h-px overflow-hidden bg-slate-400/50 dark:bg-slate-700/60 lg:block"
            >
              <div className="animate-rail-pulse-x h-full w-1/3 bg-gradient-to-r from-transparent via-[#1D4ED8] to-transparent dark:via-[#60A5FA]" />
            </div>

            <ScrollReveal
              stagger
              className="grid gap-8 border-l border-slate-400/50 pl-6 dark:border-slate-700/70 lg:grid-cols-3 lg:gap-10 lg:border-l-0 lg:pl-0"
            >
              {WORKFLOW_STEPS.map((item) => (
                <div key={item.step} className="relative space-y-4">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 -ml-[45px] inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#1D4ED8]/55 bg-white font-mono text-sm font-semibold text-[#1D4ED8] shadow-[0_0_0_6px_#EBF0F8] dark:border-[#3B82F6]/45 dark:bg-[#060A14] dark:text-[#93C5FD] dark:shadow-[0_0_0_6px_#060A14] lg:ml-0">
                      {item.step}
                    </span>
                    <span className="h-px flex-1 bg-slate-300/90 dark:bg-slate-800 lg:hidden" />
                  </div>

                  <div className="space-y-2 lg:pr-4">
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/90 px-3.5 py-1.5 text-xs text-slate-700 shadow-sm dark:border-slate-700/60 dark:bg-[#0D1424]/75 dark:text-[#CBD5E1] dark:shadow-none">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" />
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