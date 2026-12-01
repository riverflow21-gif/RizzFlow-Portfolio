import { ArrowUp, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const activeProfiles = SITE_CONFIG.externalProfiles.filter(
    (profile) => profile.href.trim().length > 0
  );

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#07080B]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="space-y-1.5">
          <p className="font-display text-base font-bold text-[#F4F4F5]">
            {SITE_CONFIG.fullTitle}
          </p>
          <p className="text-xs text-[#A1A1AA]">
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
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
            >
              {profile.label}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ))}

          <a
            href="#home"
            aria-label="Kembali ke atas"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-4 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/30 hover:bg-white/[0.08]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}