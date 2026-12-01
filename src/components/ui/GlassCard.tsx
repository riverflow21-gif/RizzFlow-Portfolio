"use client";

import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

export function GlassCard({
  interactive = false,
  className = "",
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      interactive &&
      event.pointerType !== "touch" &&
      cardRef.current &&
      spotlightRef.current
    ) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      spotlightRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(244, 244, 245, 0.075), transparent 72%)`;
      spotlightRef.current.style.opacity = "1";
    }

    onPointerMove?.(event);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }

    onPointerLeave?.(event);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={[
        interactive ? "glass-surface-interactive" : "glass-surface",
        "relative rounded-2xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {interactive && (
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
      {children}
    </div>
  );
}