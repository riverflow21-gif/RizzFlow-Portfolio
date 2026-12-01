import type { ReactNode } from "react";

type BadgeVariant = "solid" | "silver" | "subtle";

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  solid: "bg-[#F4F4F5] text-[#07080B] border-transparent font-semibold",
  silver: "bg-white/[0.08] text-[#F4F4F5] border-white/15",
  subtle: "bg-white/[0.04] text-[#A1A1AA] border-white/10",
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
            variant === "solid" ? "bg-[#07080B]" : "bg-[#F4F4F5]",
          ].join(" ")}
        />
      )}
      {children}
    </span>
  );
}