import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseButtonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#0B6EFD] via-[#1D63ED] to-[#1D4ED8] text-white border border-[#1E40AF]/25 shadow-[0_6px_18px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-105 active:scale-[0.99] dark:from-[#3B82F6] dark:via-[#2563EB] dark:to-[#1D4ED8] dark:border-[#93C5FD]/30 dark:shadow-[0_8px_22px_rgba(2,6,23,0.45),inset_0_1px_0_rgba(255,255,255,0.3)]",
  secondary:
    "bg-white/85 text-slate-900 border border-[#60A5FA]/70 shadow-sm hover:bg-white hover:border-[#1D63ED] dark:bg-[#0A1326]/75 dark:text-[#F8FAFC] dark:border-[#94A3B8]/45 dark:hover:bg-[#11203D]/90 dark:hover:border-[#60A5FA]/75 dark:hover:text-white",
  ghost:
    "bg-transparent text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-[#F8FAFC]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs sm:text-sm gap-1.5",
  md: "min-h-[44px] px-5 py-2.5 text-sm gap-2",
  lg: "min-h-[48px] px-7 py-3 text-sm sm:text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const combinedClasses = [
    "inline-flex items-center justify-center rounded-full font-medium tracking-tight transition-all duration-200 cursor-pointer select-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63ED] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBF0F8] dark:focus-visible:ring-[#38BDF8] dark:focus-visible:ring-offset-[#04070F]",
    "disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && typeof rest.href === "string") {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={combinedClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonProps } =
    rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={combinedClasses} {...buttonProps}>
      {children}
    </button>
  );
}