import type { ReactNode } from "react";

type BadgeVariant = "solid" | "silver" | "subtle";

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  solid: "bg-[#1D4ED8] text-white border-[#1E40AF]/40 font-semibold",
  silver:
    "bg-[#1D4ED8]/10 text-[#1D4ED8] border-[#1D4ED8]/20 dark:bg-[#2563EB]/15 dark:text-[#93C5FD] dark:border-[#3B82F6]/25",
  subtle:
    "bg-slate-200/75 text-slate-600 border-slate-300/80 dark:bg-slate-800/60 dark:text-[#94A3B8] dark:border-slate-700/60",
};

export function Badge({
  variant = "subtle",
  dot = false,
  className = "",
  children,
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider",
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={[
            "h-1.5 w-1.5 rounded-full",
            variant === "solid"
              ? "bg-white"
              : "bg-[#1D4ED8] dark:bg-[#60A5FA]",
          ].join(" ")}
        />
      )}
      {children}
    </span>
  );
}