import { ArrowUp, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const activeProfiles = SITE_CONFIG.externalProfiles.filter(
    (profile) => profile.href.trim().length > 0
  );

  return (
    <footer className="relative z-10 border-t border-slate-300/80 bg-white/85 backdrop-blur-md dark:border-slate-800/70 dark:bg-[#060A14]/88">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1.5">
          <p className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
            {SITE_CONFIG.fullTitle}
          </p>
          <p className="text-xs text-slate-600 dark:text-[#94A3B8]">
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName} · Crafted by{" "}
            {SITE_CONFIG.creatorName}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {activeProfiles.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
            >
              {profile.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}

          <a
            href="#home"
            aria-label="Kembali ke atas"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-slate-300/90 bg-slate-50 px-4 text-xs font-medium text-slate-800 transition-colors hover:border-[#1D4ED8]/50 hover:text-slate-950 dark:border-slate-700/70 dark:bg-[#0D1424]/80 dark:text-[#E2E8F0] dark:hover:border-[#3B82F6]/50 dark:hover:text-white"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
          </a>
        </div>
      </div>
    </footer>
  );
}