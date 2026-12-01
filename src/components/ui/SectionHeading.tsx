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
        {/* Pendaran atmosfer putih-perak sangat halus di belakang teks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -inset-y-4 -z-10 rounded-full bg-white/[0.045] blur-2xl"
        />

        <h2 className="font-display bg-gradient-to-b from-white via-[#F4F4F5] to-[#8E929B] bg-clip-text pb-1 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-transparent sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h2>
      </div>

      {/* Garis aksen perak presisi */}
      <span
        aria-hidden="true"
        className={[
          "mt-3 h-[2px] w-14 rounded-full",
          isCentered
            ? "bg-gradient-to-r from-transparent via-white/55 to-transparent"
            : "bg-gradient-to-r from-white/55 to-transparent",
        ].join(" ")}
      />
    </div>
  );
}