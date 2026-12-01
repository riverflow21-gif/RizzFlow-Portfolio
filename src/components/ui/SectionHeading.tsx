interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={[
        "space-y-3",
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#A1A1AA]">
        {eyebrow}
      </p>
      <h2 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}