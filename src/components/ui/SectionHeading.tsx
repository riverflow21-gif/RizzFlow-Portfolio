interface SectionHeadingProps {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={[
        "relative flex flex-col",
        isCentered ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="relative inline-block">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -inset-y-3 -z-10 rounded-full bg-[#1D63ED]/[0.06] blur-2xl dark:bg-[#2563EB]/[0.14]"
        />

        <h2 className="font-display bg-gradient-to-b from-[#0B1221] via-slate-800 to-slate-600 bg-clip-text pb-1 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-transparent dark:from-white dark:via-[#E0F2FE] dark:to-[#93C5FD] sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h2>
      </div>

      <span
        aria-hidden="true"
        className={[
          "mt-3 h-[2px] w-14 rounded-full",
          isCentered
            ? "bg-gradient-to-r from-transparent via-[#1D63ED]/75 to-transparent dark:via-[#38BDF8]/80"
            : "bg-gradient-to-r from-[#1D63ED]/75 to-transparent dark:from-[#38BDF8]/80",
        ].join(" ")}
      />
    </div>
  );
}