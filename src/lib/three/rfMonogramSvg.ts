export const RF_VIEWBOX = {
  width: 260,
  height: 200,
} as const;

/**
 * Geometri pita lipat 3D monogram "RF" (R menyambung mulus ke F lewat lipatan V bawah).
 * Dibagi per segmen agar masing-masing bidang memiliki arah kilau brushed-metal & bayangan lipatan.
 */
export const RF_RIBBON_PATHS = {
  // 1. Batang vertikal kiri huruf R (berujung potong miring di bawah)
  rStem: "M 42 56 L 70 46 L 70 148 L 42 176 Z",
  // 2. Ujung bawah melengkung + kaki diagonal R menyambung ke pangkal F
  rDiagonal:
    "M 66 106 L 92 98 L 154 156 C 160 162 164 162 168 156 L 176 168 C 164 182 146 182 134 170 Z",
  // 3. Lengkung atas + perut kanan R melingkar kembali ke tengah
  rBowl:
    "M 42 58 C 42 36 58 24 84 24 L 104 24 C 132 24 148 40 148 66 C 148 92 132 108 102 108 L 62 108 C 48 108 42 116 42 126 L 42 104 C 42 90 52 84 68 84 L 98 84 C 114 84 122 76 122 65 C 122 54 114 48 98 48 L 76 48 C 60 48 50 54 42 66 Z",
  // 4. Palang tengah huruf F berujung potong diagonal
  fMidBar: "M 172 90 L 216 90 L 194 116 L 172 116 Z",
  // 5. Batang vertikal huruf F naik dari sambungan lipatan bawah
  fStem: "M 150 56 C 150 40 160 28 176 24 L 176 160 C 176 172 166 178 154 176 C 160 170 150 162 150 152 Z",
  // 6. Palang atas huruf F berujung potong diagonal tajam
  fTopBar: "M 166 24 L 234 24 L 206 52 L 174 52 C 162 52 154 56 150 66 C 150 42 156 28 166 24 Z",
} as const;

/**
 * Melukis logo pita metalik 3D "RF" langsung ke Canvas 2D pada resolusi HD.
 */
export function drawMetallicRfLogo(
  ctx: CanvasRenderingContext2D,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number,
  alpha = 1
): void {
  if (typeof Path2D === "undefined") return;

  const pad = Math.min(boxW, boxH) * 0.1;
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
    shadowY = 8,
    shadowBlur = 14
  ) => {
    const path = new Path2D(pathData);
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.72)";
    ctx.shadowBlur = shadowBlur;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = shadowY;
    ctx.fillStyle = grad;
    ctx.fill(path);
    ctx.restore();

    // Garis serat brushed-metal halus di dalam bidang pita
    ctx.save();
    ctx.clip(path);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 0.7;
    for (let y = 20; y <= 185; y += 3.2) {
      ctx.beginPath();
      ctx.moveTo(35, y);
      ctx.lineTo(240, y - 6);
      ctx.stroke();
    }
    // Bevel highlight tipis pada tepi pita
    ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
    ctx.lineWidth = 1.1;
    ctx.stroke(path);
    ctx.restore();
  };

  // Urutan lapis belakang -> depan untuk menghasilkan ilusi lipatan 3D
  fillRibbon(
    RF_RIBBON_PATHS.rStem,
    42,
    46,
    70,
    176,
    [
      [0, "#52525B"],
      [0.32, "#D4D4D8"],
      [0.62, "#F4F4F5"],
      [1, "#71717A"],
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
      [0, "#3F3F46"],
      [0.35, "#D4D4D8"],
      [0.78, "#FFFFFF"],
      [1, "#A1A1AA"],
    ],
    8,
    12
  );

  fillRibbon(
    RF_RIBBON_PATHS.rDiagonal,
    68,
    102,
    170,
    176,
    [
      [0, "#63666A"],
      [0.35, "#E4E4E7"],
      [0.72, "#FFFFFF"],
      [0.92, "#71717A"],
      [1, "#27272A"],
    ],
    10,
    14
  );

  fillRibbon(
    RF_RIBBON_PATHS.rBowl,
    42,
    24,
    148,
    112,
    [
      [0, "#A1A1AA"],
      [0.28, "#FFFFFF"],
      [0.58, "#E4E4E7"],
      [0.82, "#71717A"],
      [1, "#D4D4D8"],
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
      [0, "#52525B"],
      [0.24, "#F4F4F5"],
      [0.58, "#D4D4D8"],
      [0.88, "#A1A1AA"],
      [1, "#3F3F46"],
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
      [0, "#71717A"],
      [0.32, "#FFFFFF"],
      [0.68, "#E4E4E7"],
      [1, "#A1A1AA"],
    ],
    8,
    14
  );

  ctx.restore();
}