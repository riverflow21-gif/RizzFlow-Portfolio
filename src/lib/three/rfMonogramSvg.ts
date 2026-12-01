import type { ThemeMode } from "@/lib/theme";

export const RF_VIEWBOX = {
  width: 260,
  height: 200,
} as const;

/**
 * Geometri pita lipat 3D monogram "RF" (R menyambung mulus ke F lewat lipatan V bawah).
 */
export const RF_RIBBON_PATHS = {
  rStem: "M 42 56 L 70 46 L 70 148 L 42 176 Z",
  rDiagonal:
    "M 66 106 L 92 98 L 154 156 C 160 162 164 162 168 156 L 176 168 C 164 182 146 182 134 170 Z",
  rBowl:
    "M 42 58 C 42 36 58 24 84 24 L 104 24 C 132 24 148 40 148 66 C 148 92 132 108 102 108 L 62 108 C 48 108 42 116 42 126 L 42 104 C 42 90 52 84 68 84 L 98 84 C 114 84 122 76 122 65 C 122 54 114 48 98 48 L 76 48 C 60 48 50 54 42 66 Z",
  fMidBar: "M 172 90 L 216 90 L 194 116 L 172 116 Z",
  fStem:
    "M 150 56 C 150 40 160 28 176 24 L 176 160 C 176 172 166 178 154 176 C 160 170 150 162 150 152 Z",
  fTopBar:
    "M 166 24 L 234 24 L 206 52 L 174 52 C 162 52 154 56 150 66 C 150 42 156 28 166 24 Z",
} as const;

/**
 * Melukis logo pita metalik 3D "RF" langsung ke Canvas 2D pada resolusi HD.
 * - `light`: biru royal-azure metalik mengilap untuk kartu Frosted Ice-White.
 * - `dark`: perak metalik ke biru langit untuk kartu Deep Sapphire Glass.
 */
export function drawMetallicRfLogo(
  ctx: CanvasRenderingContext2D,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number,
  alpha = 1,
  variant: ThemeMode = "dark"
): void {
  if (typeof Path2D === "undefined") return;

  const isLight = variant === "light";
  const pad = Math.min(boxW, boxH) * 0.08;
  const availW = boxW - pad * 2;
  const availH = boxH - pad * 2;
  const scale = Math.min(availW / RF_VIEWBOX.width, availH / RF_VIEWBOX.height);

  const drawW = RF_VIEWBOX.width * scale;
  const drawH = RF_VIEWBOX.height * scale;
  const offsetX = boxX + (boxW - drawW) / 2;
  const offsetY = boxY + (boxH - drawH) / 2;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  const fillRibbon = (
    pathData: string,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    stops: [number, string][],
    shadowY = 9,
    shadowBlur = 15
  ) => {
    const path = new Path2D(pathData);
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }

    ctx.save();
    ctx.shadowColor = isLight
      ? "rgba(15, 23, 42, 0.24)"
      : "rgba(2, 6, 23, 0.82)";
    ctx.shadowBlur = isLight ? shadowBlur * 0.8 : shadowBlur;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = isLight ? shadowY * 0.65 : shadowY;
    ctx.fillStyle = grad;
    ctx.fill(path);
    ctx.restore();

    ctx.save();
    ctx.clip(path);
    ctx.strokeStyle = isLight
      ? "rgba(255, 255, 255, 0.16)"
      : "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 0.7;
    for (let y = 20; y <= 185; y += 3.2) {
      ctx.beginPath();
      ctx.moveTo(35, y);
      ctx.lineTo(240, y - 6);
      ctx.stroke();
    }
    ctx.strokeStyle = isLight
      ? "rgba(224, 242, 254, 0.55)"
      : "rgba(224, 242, 254, 0.38)";
    ctx.lineWidth = 1.2;
    ctx.stroke(path);
    ctx.restore();
  };

  if (isLight) {
    // Light Mode: Royal Blue, Cobalt & Sky Metallic Ribbon
    fillRibbon(
      RF_RIBBON_PATHS.rStem,
      42,
      46,
      70,
      176,
      [
        [0, "#1E3A8A"],
        [0.35, "#1D4ED8"],
        [0.68, "#3B82F6"],
        [1, "#0F172A"],
      ],
      8,
      14
    );

    fillRibbon(
      RF_RIBBON_PATHS.fMidBar,
      172,
      102,
      216,
      102,
      [
        [0, "#1D4ED8"],
        [0.45, "#0EA5E9"],
        [0.85, "#38BDF8"],
        [1, "#1D63ED"],
      ],
      6,
      12
    );

    fillRibbon(
      RF_RIBBON_PATHS.rDiagonal,
      68,
      102,
      170,
      176,
      [
        [0, "#1E3A8A"],
        [0.35, "#1D63ED"],
        [0.68, "#0EA5E9"],
        [0.92, "#1D4ED8"],
        [1, "#0F172A"],
      ],
      8,
      14
    );

    fillRibbon(
      RF_RIBBON_PATHS.rBowl,
      42,
      24,
      148,
      112,
      [
        [0, "#38BDF8"],
        [0.28, "#0B6EFD"],
        [0.58, "#1D4ED8"],
        [0.84, "#1E3A8A"],
        [1, "#2563EB"],
      ],
      8,
      14
    );

    fillRibbon(
      RF_RIBBON_PATHS.fStem,
      150,
      28,
      176,
      176,
      [
        [0, "#1E3A8A"],
        [0.28, "#0B6EFD"],
        [0.62, "#0284C7"],
        [0.88, "#1D4ED8"],
        [1, "#0F172A"],
      ],
      8,
      14
    );

    fillRibbon(
      RF_RIBBON_PATHS.fTopBar,
      152,
      38,
      234,
      38,
      [
        [0, "#1D4ED8"],
        [0.35, "#38BDF8"],
        [0.7, "#0EA5E9"],
        [1, "#1D63ED"],
      ],
      6,
      12
    );
  } else {
    // Dark Mode: Brushed Silver-White pada R berpadu Sky-Cobalt pada F
    fillRibbon(
      RF_RIBBON_PATHS.rStem,
      42,
      46,
      70,
      176,
      [
        [0, "#64748B"],
        [0.34, "#E2E8F0"],
        [0.64, "#FFFFFF"],
        [1, "#94A3B8"],
      ],
      10,
      16
    );

    fillRibbon(
      RF_RIBBON_PATHS.fMidBar,
      172,
      102,
      216,
      102,
      [
        [0, "#1D4ED8"],
        [0.42, "#38BDF8"],
        [0.82, "#BAE6FD"],
        [1, "#60A5FA"],
      ],
      8,
      14
    );

    fillRibbon(
      RF_RIBBON_PATHS.rDiagonal,
      68,
      102,
      170,
      176,
      [
        [0, "#94A3B8"],
        [0.32, "#F8FAFC"],
        [0.66, "#7DD3FC"],
        [0.9, "#2563EB"],
        [1, "#1E3A8A"],
      ],
      10,
      16
    );

    fillRibbon(
      RF_RIBBON_PATHS.rBowl,
      42,
      24,
      148,
      112,
      [
        [0, "#CBD5E1"],
        [0.28, "#FFFFFF"],
        [0.58, "#E0F2FE"],
        [0.84, "#94A3B8"],
        [1, "#E2E8F0"],
      ],
      10,
      16
    );

    fillRibbon(
      RF_RIBBON_PATHS.fStem,
      150,
      28,
      176,
      176,
      [
        [0, "#60A5FA"],
        [0.28, "#BAE6FD"],
        [0.6, "#38BDF8"],
        [0.86, "#2563EB"],
        [1, "#1E3A8A"],
      ],
      10,
      16
    );

    fillRibbon(
      RF_RIBBON_PATHS.fTopBar,
      152,
      38,
      234,
      38,
      [
        [0, "#93C5FD"],
        [0.34, "#E0F2FE"],
        [0.7, "#38BDF8"],
        [1, "#2563EB"],
      ],
      8,
      14
    );
  }

  ctx.restore();
}