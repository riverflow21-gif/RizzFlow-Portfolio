"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQ_ITEMS } from "@/data/faq";

export function FaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQ_ITEMS[0]?.id ?? null
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-24 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl space-y-9 px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="clip">
          <SectionHeading
            align="center"
            eyebrow="COMMON QUESTIONS"
            title="FAQ"
            description="Jawaban singkat seputar alur pengerjaan, durasi, revisi, hingga kesiapan domain sebelum kamu mengirim brief."
          />
        </ScrollReveal>

        <ScrollReveal className="space-y-3" stagger>
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            const panelId = `faq-panel-${item.id}`;

            return (
              <GlassCard key={item.id} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03] cursor-pointer sm:px-6"
                >
                  <span className="font-display text-sm font-semibold text-[#F4F4F5] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={[
                      "h-5 w-5 shrink-0 text-[#CBD5E1] transition-transform duration-200",
                      isOpen ? "rotate-180" : "",
                    ].join(" ")}
                  />
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="border-t border-white/10 px-5 pb-5 pt-4 text-sm leading-relaxed text-[#A1A1AA] sm:px-6"
                  >
                    {item.answer}
                  </div>
                )}
              </GlassCard>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}