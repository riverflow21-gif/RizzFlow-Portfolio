const STATIC_STARS = [
  { top: "7%", left: "11%", size: 2, opacity: 0.6 },
  { top: "13%", left: "34%", size: 1.5, opacity: 0.4 },
  { top: "10%", left: "78%", size: 2.5, opacity: 0.7 },
  { top: "21%", left: "62%", size: 1.5, opacity: 0.5 },
  { top: "27%", left: "89%", size: 2, opacity: 0.6 },
  { top: "36%", left: "18%", size: 1.5, opacity: 0.4 },
  { top: "46%", left: "49%", size: 2, opacity: 0.5 },
  { top: "54%", left: "82%", size: 1.5, opacity: 0.55 },
  { top: "62%", left: "8%", size: 2, opacity: 0.6 },
  { top: "70%", left: "32%", size: 1.5, opacity: 0.45 },
  { top: "76%", left: "69%", size: 2, opacity: 0.65 },
  { top: "84%", left: "16%", size: 1.5, opacity: 0.5 },
  { top: "89%", left: "54%", size: 2, opacity: 0.55 },
  { top: "93%", left: "85%", size: 1.5, opacity: 0.45 },
] as const;

export function MonogramFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {STATIC_STARS.map((star, index) => (
        <span
          key={index}
          className={[
            "absolute rounded-full",
            index % 4 === 0
              ? "bg-[#1D4ED8]/60 dark:bg-[#93C5FD]"
              : "bg-slate-500/55 dark:bg-slate-100",
          ].join(" ")}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
}