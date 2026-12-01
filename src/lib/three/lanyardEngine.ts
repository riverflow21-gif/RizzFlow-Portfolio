import * as THREE from "three";
import { SITE_CONFIG } from "@/config/site";
import type { ThemeMode } from "@/lib/theme";
import { drawMetallicRfLogo } from "@/lib/three/rfMonogramSvg";

const CARD_WIDTH = 2.04;
const CARD_HEIGHT = 3.06;
const CARD_RADIUS = 0.14;
const CARD_DEPTH = 0.068;
const STRAP_SEGMENTS = 30;
const STRAP_HALF_WIDTH = 0.165;

interface ThemeTextureBundle {
  front: THREE.CanvasTexture;
  back: THREE.CanvasTexture;
  strap: THREE.CanvasTexture;
}

/**
 * Studio Reflection Map prosedural agar klip krom & bevel kartu memantulkan cahaya nyata.
 */
function createStudioEnvironment(
  renderer: THREE.WebGLRenderer
): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x091326);

  const disposables: { geo: THREE.BufferGeometry; mat: THREE.Material }[] = [];
  const addPanel = (
    color: number,
    w: number,
    h: number,
    pos: [number, number, number]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(0, 0, 0);
    envScene.add(mesh);
    disposables.push({ geo, mat });
  };

  addPanel(0xffffff, 9, 5, [-6, 7, 5]);
  addPanel(0x93c5fd, 7, 9, [8, 2, 4]);
  addPanel(0x1d4ed8, 8, 8, [5, -3, -7]);
  addPanel(0xe0f2fe, 8, 4, [-6, -5, 4]);

  const rt = pmrem.fromScene(envScene, 0.035);
  for (const item of disposables) {
    item.geo.dispose();
    item.mat.dispose();
  }
  pmrem.dispose();

  return rt;
}

function createRoundedRectShape(
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return shape;
}

function createNormalizedFaceGeometry(
  width: number,
  height: number,
  radius: number
): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(width, height, radius);
  const geometry = new THREE.ShapeGeometry(shape, 20);
  const posAttr = geometry.attributes.position;
  const uvs = new Float32Array(posAttr.count * 2);

  for (let i = 0; i < posAttr.count; i += 1) {
    uvs[i * 2] = (posAttr.getX(i) + width / 2) / width;
    uvs[i * 2 + 1] = (posAttr.getY(i) + height / 2) / height;
  }

  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geometry;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * BumpMap & RoughnessMap prosedural untuk permukaan kartu:
 * menghasilkan serat brushed halus, micro-grain tak rata, bingkai cekung, dan kontras matte vs glossy.
 */
function createCardSurfaceMaps(maxAnisotropy: number): {
  bump: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
} {
  const width = 512;
  const height = 768;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext("2d");

  if (bCtx && rCtx) {
    // Dasar bump netral (128) & roughness satin-matte (145)
    bCtx.fillStyle = "rgb(128,128,128)";
    bCtx.fillRect(0, 0, width, height);

    rCtx.fillStyle = "rgb(155,155,155)";
    rCtx.fillRect(0, 0, width, height);

    // 1. Garis brushed anodized horizontal + mikro-grain deterministik
    let seed = 4219;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let y = 0; y < height; y += 2) {
      const shade = Math.round(112 + rand() * 34);
      bCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
      bCtx.fillRect(0, y, width, 1);

      const rShade = Math.round(135 + rand() * 42);
      rCtx.fillStyle = `rgb(${rShade},${rShade},${rShade})`;
      rCtx.fillRect(0, y, width, 1);
    }

    // 2. Mikro-speckle (tekstur frosted PVC / matte metalik)
    for (let i = 0; i < 4200; i += 1) {
      const x = Math.floor(rand() * width);
      const y = Math.floor(rand() * height);
      const v = rand() > 0.5 ? 168 : 92;
      bCtx.fillStyle = `rgba(${v},${v},${v},0.45)`;
      bCtx.fillRect(x, y, 2, 2);
    }

    // 3. Motif kurva diagonal mengilap (roughness lebih rendah -> menangkap pantulan lampu saat diayun)
    rCtx.save();
    rCtx.beginPath();
    rCtx.moveTo(0, height * 0.22);
    rCtx.bezierCurveTo(
      width * 0.4,
      height * 0.08,
      width * 0.65,
      height * 0.36,
      width,
      height * 0.18
    );
    rCtx.lineTo(width, height * 0.48);
    rCtx.bezierCurveTo(
      width * 0.6,
      height * 0.62,
      width * 0.35,
      height * 0.36,
      0,
      height * 0.52
    );
    rCtx.closePath();
    rCtx.fillStyle = "rgba(58, 58, 58, 0.72)";
    rCtx.fill();
    rCtx.restore();

    // 4. Alur bingkai dalam terukir (engraved groove pada bumpMap)
    drawRoundedRectPath(bCtx, 20, 20, width - 40, height - 40, 22);
    bCtx.strokeStyle = "rgb(55,55,55)";
    bCtx.lineWidth = 4;
    bCtx.stroke();

    drawRoundedRectPath(rCtx, 16, 16, width - 32, height - 32, 24);
    rCtx.strokeStyle = "rgb(45,45,45)";
    rCtx.lineWidth = 6;
    rCtx.stroke();

    // 5. Area slot gantungan cekung dalam
    drawRoundedRectPath(bCtx, width / 2 - 48, 38, 96, 18, 9);
    bCtx.fillStyle = "rgb(18,18,18)";
    bCtx.fill();

    // 6. Embos halus pada area logo tengah & strip barcode
    drawRoundedRectPath(bCtx, 52, 130, width - 104, 240, 18);
    bCtx.strokeStyle = "rgb(175,175,175)";
    bCtx.lineWidth = 2;
    bCtx.stroke();
  }

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.anisotropy = maxAnisotropy;
  bump.needsUpdate = true;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.anisotropy = maxAnisotropy;
  roughness.needsUpdate = true;

  return { bump, roughness };
}

/**
 * BumpMap brushed metal untuk hardware klip krom.
 */
function createMetalBumpMap(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "rgb(128,128,128)";
    ctx.fillRect(0, 0, size, size);
    let seed = 9187;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let y = 0; y < size; y += 1) {
      const v = Math.round(105 + rand() * 48);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(0, y, size, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Melukis motif latar gelombang, garis arsitektural, dan micro-grain pada permukaan kartu.
 */
function drawCardPatternMotif(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  isLight: boolean
): void {
  // 1. Motif kurva gelombang bertingkat (sesuai kedua referensi visual)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-40, height * 0.3);
  ctx.bezierCurveTo(
    width * 0.34,
    height * 0.14,
    width * 0.66,
    height * 0.42,
    width + 40,
    height * 0.22
  );
  ctx.lineTo(width + 40, height * 0.66);
  ctx.bezierCurveTo(
    width * 0.62,
    height * 0.78,
    width * 0.32,
    height * 0.52,
    -40,
    height * 0.72
  );
  ctx.closePath();

  const waveGrad = ctx.createLinearGradient(0, height * 0.18, width, height * 0.74);
  if (isLight) {
    waveGrad.addColorStop(0, "rgba(56, 189, 248, 0.22)");
    waveGrad.addColorStop(0.5, "rgba(29, 99, 237, 0.12)");
    waveGrad.addColorStop(1, "rgba(186, 230, 253, 0.28)");
  } else {
    waveGrad.addColorStop(0, "rgba(37, 99, 235, 0.34)");
    waveGrad.addColorStop(0.5, "rgba(14, 165, 233, 0.14)");
    waveGrad.addColorStop(1, "rgba(29, 78, 216, 0.32)");
  }
  ctx.fillStyle = waveGrad;
  ctx.fill();

  // Garis tepi pita gelombang tipis
  ctx.strokeStyle = isLight
    ? "rgba(29, 99, 237, 0.22)"
    : "rgba(96, 165, 250, 0.35)";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // 2. Motif lengkung kontur sekunder (kanan-bawah)
  ctx.save();
  ctx.strokeStyle = isLight
    ? "rgba(29, 78, 216, 0.13)"
    : "rgba(125, 211, 252, 0.18)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.arc(width * 0.88, height * 0.84, 190 + i * 64, Math.PI * 0.9, Math.PI * 1.72);
    ctx.stroke();
  }
  ctx.restore();

  // 3. Motif titik grid arsitektural di area atas & bawah
  ctx.fillStyle = isLight
    ? "rgba(30, 58, 138, 0.085)"
    : "rgba(147, 197, 253, 0.12)";
  for (let x = 96; x < width - 90; x += 42) {
    for (let y = 175; y < 740; y += 42) {
      ctx.fillRect(x, y, 3, 3);
    }
  }

  // 4. Tekstur serat brushed horizontal nyata (mengembalikan feel tekstur sebelumnya)
  ctx.fillStyle = isLight
    ? "rgba(15, 23, 42, 0.026)"
    : "rgba(224, 242, 254, 0.032)";
  for (let y = 0; y < height; y += 5) {
    ctx.fillRect(0, y, width, 1.5);
  }
}

function createFrontCardTexture(
  maxAnisotropy: number,
  theme: ThemeMode
): THREE.CanvasTexture {
  const isLight = theme === "light";
  const width = 1024;
  const height = 1536;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // 1. Dasar gradasi Frosted Ice-White (Light) vs Deep Sapphire Carbon (Dark)
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    if (isLight) {
      bgGrad.addColorStop(0, "#FFFFFF");
      bgGrad.addColorStop(0.48, "#EFF6FF");
      bgGrad.addColorStop(1, "#D6E8FF");
    } else {
      bgGrad.addColorStop(0, "#102552");
      bgGrad.addColorStop(0.45, "#071024");
      bgGrad.addColorStop(1, "#0C214D");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Motif gelombang, kontur, grid mikro & serat brushed
    drawCardPatternMotif(ctx, width, height, isLight);

    // 3. Kilau kaca diagonal sudut kiri atas
    const sheen = ctx.createRadialGradient(200, 190, 20, 200, 190, 740);
    if (isLight) {
      sheen.addColorStop(0, "rgba(255, 255, 255, 0.78)");
      sheen.addColorStop(0.5, "rgba(186, 230, 253, 0.14)");
      sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
    } else {
      sheen.addColorStop(0, "rgba(96, 165, 250, 0.24)");
      sheen.addColorStop(0.5, "rgba(29, 78, 216, 0.06)");
      sheen.addColorStop(1, "rgba(7, 16, 36, 0)");
    }
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    // 4. Bingkai dalam & bingkai tepi kaca berlapis
    drawRoundedRectPath(ctx, 22, 22, width - 44, height - 44, 52);
    const rimGrad = ctx.createLinearGradient(0, 0, width, height);
    if (isLight) {
      rimGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      rimGrad.addColorStop(0.5, "rgba(96, 165, 250, 0.65)");
      rimGrad.addColorStop(1, "rgba(29, 99, 237, 0.55)");
    } else {
      rimGrad.addColorStop(0, "rgba(125, 211, 252, 0.8)");
      rimGrad.addColorStop(0.45, "rgba(37, 99, 235, 0.45)");
      rimGrad.addColorStop(1, "rgba(96, 165, 250, 0.82)");
    }
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = 6;
    ctx.stroke();

    drawRoundedRectPath(ctx, 44, 44, width - 88, height - 88, 40);
    ctx.strokeStyle = isLight
      ? "rgba(29, 78, 216, 0.18)"
      : "rgba(147, 197, 253, 0.2)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 5. Slot lubang klip atas
    drawRoundedRectPath(ctx, width / 2 - 96, 76, 192, 34, 17);
    ctx.fillStyle = isLight ? "#B8C7DC" : "#030712";
    ctx.fill();
    ctx.strokeStyle = isLight
      ? "rgba(71, 85, 105, 0.55)"
      : "rgba(96, 165, 250, 0.5)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // 6. Header mikro (Studio Pass // Edition 01)
    ctx.fillStyle = isLight ? "#475569" : "#94A3B8";
    ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "left";
    ctx.fillText("STUDIO PASS", 96, 178);
    ctx.textAlign = "right";
    ctx.fillStyle = isLight ? "#1D63ED" : "#60A5FA";
    ctx.fillText("EDITION // 01", width - 96, 178);

    ctx.fillStyle = isLight
      ? "rgba(29, 78, 216, 0.16)"
      : "rgba(147, 197, 253, 0.18)";
    ctx.fillRect(96, 202, width - 192, 2);

    // 7. Logo Pita 3D "RF" dengan halo lembut di belakangnya
    const logoHalo = ctx.createRadialGradient(
      width / 2,
      476,
      20,
      width / 2,
      476,
      320
    );
    if (isLight) {
      logoHalo.addColorStop(0, "rgba(255, 255, 255, 0.82)");
      logoHalo.addColorStop(1, "rgba(255, 255, 255, 0)");
    } else {
      logoHalo.addColorStop(0, "rgba(37, 99, 235, 0.34)");
      logoHalo.addColorStop(1, "rgba(7, 16, 36, 0)");
    }
    ctx.fillStyle = logoHalo;
    ctx.fillRect(100, 220, width - 200, 520);

    drawMetallicRfLogo(ctx, 132, 240, width - 264, 468, 1, theme);

    // 8. Identitas RizzFlow
    ctx.textAlign = "left";
    ctx.fillStyle = isLight ? "#0B1221" : "#FFFFFF";
    ctx.font = '700 84px "Space Grotesk", system-ui, -apple-system, sans-serif';
    ctx.fillText("RIZZFLOW", 98, 868);

    ctx.fillStyle = isLight ? "#1D63ED" : "#60A5FA";
    ctx.font = "600 28px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("MICRO WEB APP BUILDER", 100, 918);

    ctx.fillStyle = isLight
      ? "rgba(29, 78, 216, 0.16)"
      : "rgba(147, 197, 253, 0.18)";
    ctx.fillRect(98, 962, width - 196, 2);

    // 9. Spesifikasi ringkas 2 kolom
    const col1X = 98;
    const col2X = 550;

    const drawSpec = (x: number, y: number, label: string, value: string) => {
      ctx.fillStyle = isLight ? "#2563EB" : "#7DD3FC";
      ctx.font = "600 21px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(label, x, y);
      ctx.fillStyle = isLight ? "#0B1221" : "#F8FAFC";
      ctx.font = "600 34px system-ui, -apple-system, sans-serif";
      ctx.fillText(value, x, y + 44);
    };

    drawSpec(col1X, 1028, "DELIVERY", "1–5 Days");
    drawSpec(col2X, 1028, "FOCUS", "Micro Web");
    drawSpec(col1X, 1156, "BUILDER", SITE_CONFIG.creatorName);
    drawSpec(col2X, 1156, "EDITION", "Portfolio");

    // 10. Barcode crisp + serial
    const barY = 1316;
    const barPattern = [
      5, 2, 7, 3, 2, 6, 2, 4, 3, 7, 2, 4, 6, 2, 5, 2, 7, 3, 5, 2, 6, 3, 2, 5, 3,
      6, 2, 4,
    ];
    let barX = 98;
    ctx.fillStyle = isLight
      ? "rgba(15, 23, 42, 0.78)"
      : "rgba(224, 242, 254, 0.75)";
    for (let i = 0; i < barPattern.length; i += 1) {
      const w = barPattern[i] * 2.2;
      ctx.fillRect(barX, barY, w, 72);
      barX += w + 7;
    }

    ctx.textAlign = "right";
    ctx.fillStyle = isLight ? "#475569" : "#93C5FD";
    ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(`RF-${SITE_CONFIG.copyrightYear}`, width - 98, barY + 46);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createBackCardTexture(
  maxAnisotropy: number,
  theme: ThemeMode
): THREE.CanvasTexture {
  const isLight = theme === "light";
  const width = 1024;
  const height = 1536;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    if (isLight) {
      bgGrad.addColorStop(0, "#FFFFFF");
      bgGrad.addColorStop(1, "#D6E8FF");
    } else {
      bgGrad.addColorStop(0, "#102552");
      bgGrad.addColorStop(1, "#071024");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    drawCardPatternMotif(ctx, width, height, isLight);

    drawRoundedRectPath(ctx, 22, 22, width - 44, height - 44, 52);
    ctx.strokeStyle = isLight
      ? "rgba(96, 165, 250, 0.65)"
      : "rgba(96, 165, 250, 0.62)";
    ctx.lineWidth = 6;
    ctx.stroke();

    drawRoundedRectPath(ctx, width / 2 - 96, 76, 192, 34, 17);
    ctx.fillStyle = isLight ? "#B8C7DC" : "#030712";
    ctx.fill();
    ctx.strokeStyle = isLight
      ? "rgba(71, 85, 105, 0.55)"
      : "rgba(96, 165, 250, 0.5)";
    ctx.lineWidth = 3;
    ctx.stroke();

    drawMetallicRfLogo(ctx, 172, 410, width - 344, 410, 0.78, theme);

    ctx.textAlign = "center";
    ctx.fillStyle = isLight ? "#0B1221" : "#F8FAFC";
    ctx.font = '700 42px "Space Grotesk", system-ui, sans-serif';
    ctx.fillText("RIZZFLOW", width / 2, height / 2 + 170);

    ctx.fillStyle = isLight ? "#1D63ED" : "#60A5FA";
    ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(
      "CRAFT OVER TEMPLATES · MOBILE FRIENDLY · 1–5 DAYS",
      width / 2,
      height / 2 + 224
    );
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Tekstur warna tali nilon anyaman kasar + jahitan ganda + tulisan RIZZFLOW tebal & kontras.
 */
function createStrapTexture(
  maxAnisotropy: number,
  theme: ThemeMode,
  repeatY: number
): THREE.CanvasTexture {
  const isLight = theme === "light";
  const width = 256;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // 1. Dasar biru royal dengan shading melintang agar kain terasa bervolume
    const fabricGrad = ctx.createLinearGradient(0, 0, width, 0);
    if (isLight) {
      fabricGrad.addColorStop(0, "#1E3A8A");
      fabricGrad.addColorStop(0.22, "#1D4ED8");
      fabricGrad.addColorStop(0.5, "#2563EB");
      fabricGrad.addColorStop(0.78, "#1D4ED8");
      fabricGrad.addColorStop(1, "#172554");
    } else {
      fabricGrad.addColorStop(0, "#0A1738");
      fabricGrad.addColorStop(0.22, "#16357A");
      fabricGrad.addColorStop(0.5, "#1D4ED8");
      fabricGrad.addColorStop(0.78, "#16357A");
      fabricGrad.addColorStop(1, "#08122B");
    }
    ctx.fillStyle = fabricGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Pola anyaman nilon herringbone / ribbed twill yang tegas & terlihat jelas
    for (let y = 0; y < height; y += 6) {
      ctx.fillStyle =
        y % 12 === 0 ? "rgba(255, 255, 255, 0.13)" : "rgba(2, 6, 23, 0.22)";
      ctx.fillRect(0, y, width, 3);
    }

    ctx.strokeStyle = "rgba(255, 255, 255, 0.11)";
    ctx.lineWidth = 2;
    for (let y = -width; y < height + width; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width / 2, y + 36);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // 3. Jahitan ganda (double-stitch putus-putus) di sepanjang tepi kiri & kanan
    ctx.save();
    ctx.strokeStyle = isLight
      ? "rgba(224, 242, 254, 0.78)"
      : "rgba(147, 197, 253, 0.72)";
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    for (const xPos of [16, 26, width - 26, width - 16]) {
      ctx.beginPath();
      ctx.moveTo(xPos, 0);
      ctx.lineTo(xPos, height);
      ctx.stroke();
    }
    ctx.restore();

    // 4. Tulisan "RIZZFLOW" tebal, solid, tajam seperti sablon karet timbul
    ctx.save();
    ctx.font = '700 46px "Space Grotesk", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let y = 175; y < height; y += 340) {
      ctx.save();
      ctx.translate(width / 2, y);
      ctx.rotate(-Math.PI / 2);

      // Bayangan bawah sablon agar tampak terangkat dari serat kain
      ctx.fillStyle = "rgba(2, 6, 23, 0.55)";
      ctx.fillText("RIZZFLOW", 3, 3);

      // Isi huruf putih terang kontras tinggi
      ctx.fillStyle = "#F8FAFC";
      ctx.fillText("RIZZFLOW", 0, 0);

      // Garis tepi super halus
      ctx.strokeStyle = "rgba(186, 230, 253, 0.45)";
      ctx.lineWidth = 1;
      ctx.strokeText("RIZZFLOW", 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, repeatY);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * BumpMap & RoughnessMap untuk tali:
 * serat nilon terasa berlubang/kasar (matte) sedangkan sablon "RIZZFLOW" timbul & semi-glossy.
 */
function createStrapSurfaceMaps(
  maxAnisotropy: number,
  repeatY: number
): { bump: THREE.CanvasTexture; roughness: THREE.CanvasTexture } {
  const width = 256;
  const height = 1024;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext("2d");

  if (bCtx && rCtx) {
    // Kain dasar: bump sedang, roughness sangat tinggi (matte kain nilon)
    bCtx.fillStyle = "rgb(110,110,110)";
    bCtx.fillRect(0, 0, width, height);

    rCtx.fillStyle = "rgb(232,232,232)";
    rCtx.fillRect(0, 0, width, height);

    // Serat horizontal & herringbone pada bumpMap
    for (let y = 0; y < height; y += 6) {
      bCtx.fillStyle = y % 12 === 0 ? "rgb(185,185,185)" : "rgb(55,55,55)";
      bCtx.fillRect(0, y, width, 3);
    }

    bCtx.strokeStyle = "rgb(210,210,210)";
    bCtx.lineWidth = 2;
    for (let y = -width; y < height + width; y += 12) {
      bCtx.beginPath();
      bCtx.moveTo(0, y);
      bCtx.lineTo(width / 2, y + 36);
      bCtx.lineTo(width, y);
      bCtx.stroke();
    }

    // Jahitan tepi timbul pada bumpMap
    bCtx.save();
    bCtx.strokeStyle = "rgb(245,245,245)";
    bCtx.lineWidth = 3.5;
    bCtx.setLineDash([12, 8]);
    for (const xPos of [16, 26, width - 26, width - 16]) {
      bCtx.beginPath();
      bCtx.moveTo(xPos, 0);
      bCtx.lineTo(xPos, height);
      bCtx.stroke();
    }
    bCtx.restore();

    // Sablon teks RIZZFLOW: sangat timbul di bumpMap & lebih mengilap (gelap) di roughnessMap
    for (let y = 175; y < height; y += 340) {
      bCtx.save();
      bCtx.translate(width / 2, y);
      bCtx.rotate(-Math.PI / 2);
      bCtx.font = '700 46px "Space Grotesk", system-ui, sans-serif';
      bCtx.textAlign = "center";
      bCtx.textBaseline = "middle";
      bCtx.fillStyle = "rgb(255,255,255)";
      bCtx.fillText("RIZZFLOW", 0, 0);
      bCtx.restore();

      rCtx.save();
      rCtx.translate(width / 2, y);
      rCtx.rotate(-Math.PI / 2);
      rCtx.font = '700 46px "Space Grotesk", system-ui, sans-serif';
      rCtx.textAlign = "center";
      rCtx.textBaseline = "middle";
      rCtx.fillStyle = "rgb(75,75,75)";
      rCtx.fillText("RIZZFLOW", 0, 0);
      rCtx.restore();
    }
  }

  const bump = new THREE.CanvasTexture(bumpCanvas);
  bump.wrapS = THREE.ClampToEdgeWrapping;
  bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(1, repeatY);
  bump.anisotropy = maxAnisotropy;
  bump.needsUpdate = true;

  const roughness = new THREE.CanvasTexture(roughCanvas);
  roughness.wrapS = THREE.ClampToEdgeWrapping;
  roughness.wrapT = THREE.RepeatWrapping;
  roughness.repeat.set(1, repeatY);
  roughness.anisotropy = maxAnisotropy;
  roughness.needsUpdate = true;

  return { bump, roughness };
}

export class LanyardEngine {
  private readonly container: HTMLElement;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly envRenderTarget: THREE.WebGLRenderTarget;
  private readonly cardGroup: THREE.Group;
  private readonly strapGeometry: THREE.PlaneGeometry;

  private readonly bodyMat: THREE.MeshPhysicalMaterial;
  private readonly frontMat: THREE.MeshPhysicalMaterial;
  private readonly backMat: THREE.MeshPhysicalMaterial;
  private readonly metalMat: THREE.MeshStandardMaterial;
  private readonly darkMetalMat: THREE.MeshStandardMaterial;
  private readonly strapMat: THREE.MeshStandardMaterial;
  private readonly cuffFabricMat: THREE.MeshStandardMaterial;

  private readonly strapBumpTex: THREE.CanvasTexture;
  private readonly strapRoughTex: THREE.CanvasTexture;

  private readonly ambientLight: THREE.AmbientLight;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;
  private readonly specularLight: THREE.PointLight;

  private readonly raycaster = new THREE.Raycaster();
  private readonly dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly textures: THREE.Texture[] = [];
  private readonly maxAnisotropy: number;
  private readonly themeBundles: Partial<Record<ThemeMode, ThemeTextureBundle>> =
    {};
  private strapRepeatY = 1.8;

  private rafId: number | null = null;
  private lastTime: number;
  private elapsedSec = 0;
  private isDisposed = false;
  private isOffscreenPaused = false;
  private isTabHidden = false;

  private halfWorldW = 4.2;
  private halfWorldH = 2.8;
  private cardScale = 1;
  private readonly restPosition = new THREE.Vector3(2.0, -0.25, 0);
  private readonly anchorPoint = new THREE.Vector3(2.0, 3.8, -0.06);
  private readonly cardPos = new THREE.Vector3(2.0, 2.8, 0);
  private readonly cardVel = new THREE.Vector3(-0.35, -1.25, 0);

  private rotY = -0.34;
  private rotYVel = 0.7;
  private rotX = 0.06;
  private rotZ = 0.14;

  private isDragging = false;
  private activePointerId: number | null = null;
  private dragStartX = 0;
  private dragStartY = 0;
  private readonly pointerNdc = new THREE.Vector2(0, 0);
  private readonly hoverPointer = new THREE.Vector2(0, 0);
  private readonly dragTarget = new THREE.Vector3(2.0, -0.25, 0);
  private readonly dragOffset = new THREE.Vector3(0, 0, 0);
  private readonly tempIntersect = new THREE.Vector3();
  private readonly tempClaspWorld = new THREE.Vector3();
  private readonly tempControlPoint = new THREE.Vector3();
  private readonly strapCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3()
  );

  constructor(container: HTMLElement, initialTheme: ThemeMode = "dark") {
    this.container = container;
    this.lastTime = performance.now();
    this.isTabHidden = document.visibilityState === "hidden";

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 560);
    const isMobile = width < 768;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 80);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    const maxDpr = isMobile
      ? SITE_CONFIG.particleConfig.mobileMaxDpr
      : SITE_CONFIG.particleConfig.maxDpr;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.container.appendChild(this.renderer.domElement);

    this.envRenderTarget = createStudioEnvironment(this.renderer);
    this.scene.environment = this.envRenderTarget.texture;

    this.maxAnisotropy = Math.min(
      this.renderer.capabilities.getMaxAnisotropy(),
      8
    );

    // Pencahayaan 3-titik tajam agar bumpMap, klip logam, & anyaman kain muncul kuat
    this.ambientLight = new THREE.AmbientLight(0xdbeafe, 0.58);
    this.keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
    this.keyLight.position.set(-3.2, 5.2, 5.2);

    this.rimLight = new THREE.DirectionalLight(0x60a5fa, 1.65);
    this.rimLight.position.set(4.5, 1.6, -3.2);

    this.specularLight = new THREE.PointLight(0xffffff, 1.55, 18);
    this.specularLight.position.set(1.6, 1.6, 4.2);

    this.scene.add(
      this.ambientLight,
      this.keyLight,
      this.rimLight,
      this.specularLight
    );

    this.cardGroup = new THREE.Group();
    this.scene.add(this.cardGroup);

    // Peta permukaan (Bump + Roughness) untuk kartu, metal, dan tali
    const cardMaps = createCardSurfaceMaps(this.maxAnisotropy);
    const metalBump = createMetalBumpMap(this.maxAnisotropy);
    const strapMaps = createStrapSurfaceMaps(
      this.maxAnisotropy,
      this.strapRepeatY
    );
    this.strapBumpTex = strapMaps.bump;
    this.strapRoughTex = strapMaps.roughness;
    this.textures.push(
      cardMaps.bump,
      cardMaps.roughness,
      metalBump,
      strapMaps.bump,
      strapMaps.roughness
    );

    // 1. Bodi Kartu Tebal Berbevel (Protective Frame)
    const bodyShape = createRoundedRectShape(
      CARD_WIDTH,
      CARD_HEIGHT,
      CARD_RADIUS
    );
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: CARD_DEPTH,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.022,
      bevelThickness: 0.022,
    });
    bodyGeo.translate(0, 0, -CARD_DEPTH / 2);
    this.bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e3a8a,
      metalness: 0.55,
      roughness: 0.28,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
      bumpMap: metalBump,
      bumpScale: 0.004,
      envMapIntensity: 1.2,
    });
    this.geometries.push(bodyGeo);
    this.materials.push(this.bodyMat);
    this.cardGroup.add(new THREE.Mesh(bodyGeo, this.bodyMat));

    // 2. Permukaan Depan & Belakang Kartu (dengan bumpMap + roughnessMap nyata!)
    const faceGeo = createNormalizedFaceGeometry(
      CARD_WIDTH - 0.03,
      CARD_HEIGHT - 0.03,
      CARD_RADIUS - 0.012
    );
    this.frontMat = new THREE.MeshPhysicalMaterial({
      roughness: 0.52,
      roughnessMap: cardMaps.roughness,
      bumpMap: cardMaps.bump,
      bumpScale: 0.018,
      metalness: 0.14,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.85,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.04,
    });
    this.backMat = new THREE.MeshPhysicalMaterial({
      roughness: 0.58,
      roughnessMap: cardMaps.roughness,
      bumpMap: cardMaps.bump,
      bumpScale: 0.016,
      metalness: 0.14,
      clearcoat: 0.5,
      clearcoatRoughness: 0.28,
      envMapIntensity: 0.75,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.04,
    });
    this.geometries.push(faceGeo);
    this.materials.push(this.frontMat, this.backMat);

    const frontMesh = new THREE.Mesh(faceGeo, this.frontMat);
    frontMesh.position.z = CARD_DEPTH / 2 + 0.023;
    const backMesh = new THREE.Mesh(faceGeo, this.backMat);
    backMesh.position.z = -(CARD_DEPTH / 2 + 0.023);
    backMesh.rotation.y = Math.PI;
    this.cardGroup.add(frontMesh, backMesh);

    // 3. Rangkaian Sambungan & Klip Logam Realistis (Multi-Part Hardware)
    this.metalMat = new THREE.MeshStandardMaterial({
      color: 0xdbe4f0,
      metalness: 0.94,
      roughness: 0.22,
      bumpMap: metalBump,
      bumpScale: 0.005,
      envMapIntensity: 1.55,
    });
    this.darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.88,
      roughness: 0.34,
      bumpMap: metalBump,
      bumpScale: 0.006,
      envMapIntensity: 1.1,
    });
    this.cuffFabricMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      roughness: 0.9,
      metalness: 0.04,
      bumpMap: strapMaps.bump,
      bumpScale: 0.032,
      roughnessMap: strapMaps.roughness,
    });
    this.materials.push(this.metalMat, this.darkMetalMat, this.cuffFabricMat);

    const topY = CARD_HEIGHT / 2;

    // 3a. Penjepit bawah yang mencengkeram slot kartu + 2 baut rivet & 3 garis grip
    const clampBodyGeo = new THREE.BoxGeometry(0.48, 0.22, 0.17);
    const clampBody = new THREE.Mesh(clampBodyGeo, this.metalMat);
    clampBody.position.set(0, topY + 0.01, 0);

    const rivetGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.19, 14);
    const rivetLeft = new THREE.Mesh(rivetGeo, this.darkMetalMat);
    rivetLeft.rotation.x = Math.PI / 2;
    rivetLeft.position.set(-0.15, topY + 0.01, 0);
    const rivetRight = new THREE.Mesh(rivetGeo, this.darkMetalMat);
    rivetRight.rotation.x = Math.PI / 2;
    rivetRight.position.set(0.15, topY + 0.01, 0);

    const gripRidgeGeo = new THREE.BoxGeometry(0.2, 0.018, 0.185);
    const ridge1 = new THREE.Mesh(gripRidgeGeo, this.darkMetalMat);
    ridge1.position.set(0, topY - 0.02, 0);
    const ridge2 = new THREE.Mesh(gripRidgeGeo, this.darkMetalMat);
    ridge2.position.set(0, topY + 0.02, 0);
    const ridge3 = new THREE.Mesh(gripRidgeGeo, this.darkMetalMat);
    ridge3.position.set(0, topY + 0.06, 0);

    // 3b. Cincin penghubung bawah (Split Ring)
    const lowerRingGeo = new THREE.TorusGeometry(0.085, 0.024, 14, 28);
    const lowerRing = new THREE.Mesh(lowerRingGeo, this.metalMat);
    lowerRing.position.set(0, topY + 0.16, 0);

    // 3c. Badan Swivel Clasp silinder bertingkat + pelatuk pengait (trigger nub)
    const swivelCollarGeo = new THREE.CylinderGeometry(0.075, 0.095, 0.13, 20);
    const swivelCollar = new THREE.Mesh(swivelCollarGeo, this.metalMat);
    swivelCollar.position.set(0, topY + 0.27, 0);

    const swivelBandGeo = new THREE.TorusGeometry(0.082, 0.014, 12, 24);
    const swivelBand = new THREE.Mesh(swivelBandGeo, this.darkMetalMat);
    swivelBand.rotation.x = Math.PI / 2;
    swivelBand.position.set(0, topY + 0.26, 0);

    const triggerGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.09, 12);
    const triggerNub = new THREE.Mesh(triggerGeo, this.darkMetalMat);
    triggerNub.rotation.z = -Math.PI / 2.4;
    triggerNub.position.set(0.095, topY + 0.21, 0);

    // 3d. Ring D-Loop logam atas tempat tali mengikat
    const upperLoopGeo = new THREE.TorusGeometry(0.145, 0.026, 14, 30);
    const upperLoop = new THREE.Mesh(upperLoopGeo, this.metalMat);
    upperLoop.scale.set(1.22, 0.72, 1);
    upperLoop.position.set(0, topY + 0.41, 0);

    // 3e. Lipatan pangkal kain tali yang membungkus D-Loop + klem logam penjepit
    const strapCuffGeo = new THREE.BoxGeometry(0.35, 0.17, 0.085);
    const strapCuff = new THREE.Mesh(strapCuffGeo, this.cuffFabricMat);
    strapCuff.position.set(0, topY + 0.54, 0);

    const crimpBarGeo = new THREE.BoxGeometry(0.37, 0.042, 0.098);
    const crimpBar = new THREE.Mesh(crimpBarGeo, this.metalMat);
    crimpBar.position.set(0, topY + 0.56, 0);

    this.geometries.push(
      clampBodyGeo,
      rivetGeo,
      gripRidgeGeo,
      lowerRingGeo,
      swivelCollarGeo,
      swivelBandGeo,
      triggerGeo,
      upperLoopGeo,
      strapCuffGeo,
      crimpBarGeo
    );

    this.cardGroup.add(
      clampBody,
      rivetLeft,
      rivetRight,
      ridge1,
      ridge2,
      ridge3,
      lowerRing,
      swivelCollar,
      swivelBand,
      triggerNub,
      upperLoop,
      strapCuff,
      crimpBar
    );

    // 4. Tali Lanyard Anyaman Kain (dengan BumpMap & RoughnessMap nyata!)
    this.strapGeometry = new THREE.PlaneGeometry(
      STRAP_HALF_WIDTH * 2,
      1,
      1,
      STRAP_SEGMENTS
    );
    this.strapMat = new THREE.MeshStandardMaterial({
      roughness: 0.92,
      roughnessMap: strapMaps.roughness,
      bumpMap: strapMaps.bump,
      bumpScale: 0.045,
      metalness: 0.04,
      envMapIntensity: 0.4,
      side: THREE.DoubleSide,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.03,
    });
    this.geometries.push(this.strapGeometry);
    this.materials.push(this.strapMat);

    const strapMesh = new THREE.Mesh(this.strapGeometry, this.strapMat);
    strapMesh.frustumCulled = false;
    this.scene.add(strapMesh);

    this.updateLayoutMetrics(width, height, true);
    this.cardGroup.position.copy(this.cardPos);
    this.setTheme(initialTheme);

    const dom = this.renderer.domElement;
    dom.addEventListener("pointerdown", this.handlePointerDown);
    dom.addEventListener("touchmove", this.handleTouchMove, { passive: false });
    window.addEventListener("pointermove", this.handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerup", this.handlePointerUp, {
      passive: true,
    });
    window.addEventListener("pointercancel", this.handlePointerUp, {
      passive: true,
    });
    window.addEventListener("resize", this.handleResize, { passive: true });
    document.addEventListener("visibilitychange", this.handleVisibilityChange);

    this.updateStrapGeometry();
    this.syncLoopState();
  }

  private getThemeBundle(theme: ThemeMode): ThemeTextureBundle {
    const cached = this.themeBundles[theme];
    if (cached) return cached;

    const bundle: ThemeTextureBundle = {
      front: createFrontCardTexture(this.maxAnisotropy, theme),
      back: createBackCardTexture(this.maxAnisotropy, theme),
      strap: createStrapTexture(this.maxAnisotropy, theme, this.strapRepeatY),
    };
    this.themeBundles[theme] = bundle;
    this.textures.push(bundle.front, bundle.back, bundle.strap);
    return bundle;
  }

  public setTheme(theme: ThemeMode): void {
    if (this.isDisposed) return;

    const isLight = theme === "light";
    const bundle = this.getThemeBundle(theme);

    // Emissive dijaga sangat rendah agar bumpMap, roughnessMap, dan bayangan 3D selalu tegas
    this.frontMat.map = bundle.front;
    this.frontMat.metalness = isLight ? 0.04 : 0.14;
    this.frontMat.roughness = isLight ? 0.48 : 0.52;
    this.frontMat.bumpScale = isLight ? 0.014 : 0.02;
    this.frontMat.clearcoat = isLight ? 0.65 : 0.72;
    this.frontMat.envMapIntensity = isLight ? 0.55 : 0.85;
    this.frontMat.emissiveMap = bundle.front;
    this.frontMat.emissiveIntensity = isLight ? 0.12 : 0.04;
    this.frontMat.needsUpdate = true;

    this.backMat.map = bundle.back;
    this.backMat.metalness = isLight ? 0.04 : 0.14;
    this.backMat.bumpScale = isLight ? 0.014 : 0.018;
    this.backMat.emissiveMap = bundle.back;
    this.backMat.emissiveIntensity = isLight ? 0.12 : 0.04;
    this.backMat.needsUpdate = true;

    this.strapMat.map = bundle.strap;
    this.strapMat.emissiveMap = bundle.strap;
    this.strapMat.emissiveIntensity = isLight ? 0.08 : 0.03;
    this.strapMat.needsUpdate = true;

    this.cuffFabricMat.color.set(isLight ? 0x1d4ed8 : 0x16357a);
    this.cuffFabricMat.needsUpdate = true;

    // Bevel & tepi pelindung 3D kartu
    this.bodyMat.color.set(isLight ? 0xcbdcf5 : 0x162d66);
    this.bodyMat.metalness = isLight ? 0.25 : 0.58;
    this.bodyMat.roughness = isLight ? 0.26 : 0.28;
    this.bodyMat.needsUpdate = true;

    // Hardware klip krom & aksen gelap
    this.metalMat.color.set(isLight ? 0xe8eff8 : 0xdbe4f0);
    this.metalMat.metalness = isLight ? 0.86 : 0.94;
    this.metalMat.roughness = isLight ? 0.22 : 0.2;
    this.metalMat.envMapIntensity = isLight ? 1.45 : 1.6;
    this.metalMat.needsUpdate = true;

    this.darkMetalMat.color.set(isLight ? 0x475569 : 0x334155);
    this.darkMetalMat.needsUpdate = true;

    this.ambientLight.color.set(isLight ? 0xffffff : 0xdbeafe);
    this.ambientLight.intensity = isLight ? 1.05 : 0.58;
    this.keyLight.intensity = isLight ? 1.7 : 2.15;
    this.rimLight.color.set(isLight ? 0x93c5fd : 0x38bdf8);
    this.rimLight.intensity = isLight ? 1.05 : 1.65;
    this.specularLight.intensity = isLight ? 1.0 : 1.55;
    this.renderer.toneMappingExposure = isLight ? 1.05 : 1.08;
  }

  public setPaused(paused: boolean): void {
    this.isOffscreenPaused = paused;
    this.syncLoopState();
  }

  private syncLoopState(): void {
    if (this.isDisposed) return;

    const shouldRun = !this.isOffscreenPaused && !this.isTabHidden;
    if (shouldRun && this.rafId === null) {
      this.lastTime = performance.now();
      this.rafId = window.requestAnimationFrame(this.animate);
    } else if (!shouldRun && this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private handleVisibilityChange = (): void => {
    this.isTabHidden = document.visibilityState === "hidden";
    this.syncLoopState();
  };

  private updateLayoutMetrics(
    width: number,
    height: number,
    isInitial: boolean
  ): void {
    const aspect = width / height;
    const isSideBySide = width >= 768;
    const isWideDesktop = width >= 1120;

    this.cardScale = isWideDesktop ? 1.0 : isSideBySide ? 0.82 : 0.78;
    this.cardGroup.scale.setScalar(this.cardScale);

    const halfFovTan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const minHalfH = isSideBySide ? 2.75 : 2.65;
    const minHalfW = isWideDesktop ? 3.8 : isSideBySide ? 3.25 : 1.85;

    const zForHeight = minHalfH / halfFovTan;
    const zForWidth = minHalfW / (halfFovTan * aspect);
    const cameraZ = Math.max(zForHeight, zForWidth);

    this.camera.aspect = aspect;
    this.camera.position.set(0, 0, cameraZ);
    this.camera.updateProjectionMatrix();

    this.halfWorldH = halfFovTan * cameraZ;
    this.halfWorldW = this.halfWorldH * aspect;

    if (isSideBySide) {
      const ratioX = isWideDesktop ? 0.44 : 0.48;
      const targetX = Math.min(this.halfWorldW * ratioX, 2.35);
      this.restPosition.set(targetX, -0.25, 0);
      this.anchorPoint.set(targetX, this.halfWorldH + 0.6, -0.06);
    } else {
      const pxToWorld = (2 * this.halfWorldH) / height;
      const restY = -this.halfWorldH + 170 * pxToWorld;
      this.restPosition.set(0, restY, 0);
      this.anchorPoint.set(0, this.halfWorldH + 0.5, -0.06);
    }

    const approxStrapLen = Math.max(
      this.anchorPoint.y -
        (this.restPosition.y + (CARD_HEIGHT * this.cardScale) / 2 + 0.55),
      2.2
    );
    this.strapRepeatY = Math.max(1.35, approxStrapLen * 0.44);
    this.strapBumpTex.repeat.set(1, this.strapRepeatY);
    this.strapRoughTex.repeat.set(1, this.strapRepeatY);
    for (const bundle of Object.values(this.themeBundles)) {
      bundle?.strap.repeat.set(1, this.strapRepeatY);
    }

    if (isInitial) {
      this.cardPos.set(
        this.restPosition.x,
        Math.min(this.restPosition.y + 3.2, this.halfWorldH + 0.8),
        0
      );
      this.dragTarget.copy(this.restPosition);
    }
  }

  private updatePointerNdc(clientX: number, clientY: number): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  private handleTouchMove = (event: TouchEvent): void => {
    if (this.isDragging) {
      event.preventDefault();
    }
  };

  private handlePointerDown = (event: PointerEvent): void => {
    if (this.isDisposed || this.isOffscreenPaused) return;

    this.updatePointerNdc(event.clientX, event.clientY);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    const hits = this.raycaster.intersectObject(this.cardGroup, true);

    if (hits.length === 0) return;

    this.isDragging = true;
    this.activePointerId = event.pointerId;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;

    if (event.pointerType !== "touch") {
      this.renderer.domElement.style.cursor = "grabbing";
    }

    try {
      this.renderer.domElement.setPointerCapture(event.pointerId);
    } catch {
      // Abaikan jika browser menolak capture pada perangkat sentuh tertentu
    }

    if (this.raycaster.ray.intersectPlane(this.dragPlane, this.tempIntersect)) {
      this.dragOffset.copy(this.cardPos).sub(this.tempIntersect);
      this.dragTarget.copy(this.cardPos);
    }
  };

  private handlePointerMove = (event: PointerEvent): void => {
    if (this.isDisposed || this.isOffscreenPaused) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    const isInside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;

    if (isInside && event.pointerType !== "touch") {
      this.updatePointerNdc(event.clientX, event.clientY);
      this.hoverPointer.set(
        Math.max(-1, Math.min(1, this.pointerNdc.x)),
        Math.max(-1, Math.min(1, this.pointerNdc.y))
      );
    } else if (!this.isDragging) {
      this.hoverPointer.multiplyScalar(0.92);
    }

    if (this.isDragging) {
      if (
        this.activePointerId !== null &&
        event.pointerId !== this.activePointerId
      ) {
        return;
      }

      this.updatePointerNdc(event.clientX, event.clientY);
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      if (
        this.raycaster.ray.intersectPlane(this.dragPlane, this.tempIntersect)
      ) {
        const scaledW = CARD_WIDTH * this.cardScale;
        const scaledH = CARD_HEIGHT * this.cardScale;
        const maxX = Math.max(this.halfWorldW - scaledW * 0.25, 1.0);
        const maxY = Math.max(this.halfWorldH - scaledH * 0.2, 1.0);
        const nextX = THREE.MathUtils.clamp(
          this.tempIntersect.x + this.dragOffset.x,
          -maxX,
          maxX
        );
        const nextY = THREE.MathUtils.clamp(
          this.tempIntersect.y + this.dragOffset.y,
          -maxY,
          maxY
        );
        this.dragTarget.set(nextX, nextY, 0.2);
      }
      return;
    }

    if (event.pointerType !== "touch" && isInside) {
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      const hits = this.raycaster.intersectObject(this.cardGroup, true);
      this.renderer.domElement.style.cursor =
        hits.length > 0 ? "grab" : "default";
    }
  };

  private handlePointerUp = (event: PointerEvent): void => {
    if (!this.isDragging) return;
    if (
      this.activePointerId !== null &&
      event.pointerId !== this.activePointerId
    ) {
      return;
    }

    const movedDist = Math.hypot(
      event.clientX - this.dragStartX,
      event.clientY - this.dragStartY
    );

    this.isDragging = false;
    this.activePointerId = null;

    if (event.pointerType !== "touch") {
      this.renderer.domElement.style.cursor = "grab";
    }

    if (movedDist < 10) {
      const dir = this.pointerNdc.x >= 0 ? -1 : 1;
      this.cardVel.x += dir * 2.1;
      this.rotYVel += dir * 3.8;
    } else {
      this.rotYVel += -this.cardVel.x * 0.42;
    }
  };

  private handleResize = (): void => {
    if (this.isDisposed) return;

    const width = Math.max(this.container.clientWidth, 320);
    const height = Math.max(this.container.clientHeight, 560);
    const isMobile = width < 768;
    const maxDpr = isMobile
      ? SITE_CONFIG.particleConfig.mobileMaxDpr
      : SITE_CONFIG.particleConfig.maxDpr;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.updateLayoutMetrics(width, height, false);
  };

  private updateStrapGeometry(): void {
    // Tali menyambung presisi tepat ke pangkal kain lipatan di atas D-Loop
    this.tempClaspWorld.set(0, CARD_HEIGHT / 2 + 0.61, 0);
    this.cardGroup.localToWorld(this.tempClaspWorld);

    this.tempControlPoint
      .copy(this.anchorPoint)
      .lerp(this.tempClaspWorld, 0.56);
    this.tempControlPoint.x +=
      (this.tempClaspWorld.x - this.anchorPoint.x) * 0.14;
    this.tempControlPoint.z += 0.12;

    this.strapCurve.v0.copy(this.anchorPoint);
    this.strapCurve.v1.copy(this.tempControlPoint);
    this.strapCurve.v2.copy(this.tempClaspWorld);

    const posAttr = this.strapGeometry.attributes.position;
    const twistAmount = this.rotY * 0.65;
    const scaledStrapHalfW = STRAP_HALF_WIDTH * this.cardScale;

    for (let i = 0; i <= STRAP_SEGMENTS; i += 1) {
      const t = i / STRAP_SEGMENTS;
      const center = this.strapCurve.getPoint(t);
      const localTwist = twistAmount * t;
      const halfX = Math.cos(localTwist) * scaledStrapHalfW;
      const halfZ = -Math.sin(localTwist) * scaledStrapHalfW;

      const leftIdx = i * 2;
      const rightIdx = leftIdx + 1;

      posAttr.setXYZ(leftIdx, center.x - halfX, center.y, center.z - halfZ);
      posAttr.setXYZ(rightIdx, center.x + halfX, center.y, center.z + halfZ);
    }

    posAttr.needsUpdate = true;
    this.strapGeometry.computeVertexNormals();
  }

  private animate = (): void => {
    if (this.isDisposed || this.isOffscreenPaused || this.isTabHidden) {
      this.rafId = null;
      return;
    }

    const now = performance.now();
    const dt = Math.min((now - this.lastTime) * 0.001, 0.04);
    this.lastTime = now;
    this.elapsedSec += dt;

    const targetX = this.isDragging
      ? this.dragTarget.x
      : this.restPosition.x + Math.sin(this.elapsedSec * 0.85) * 0.045;
    const targetY = this.isDragging
      ? this.dragTarget.y
      : this.restPosition.y + Math.cos(this.elapsedSec * 1.1) * 0.035;
    const targetZ = this.isDragging ? this.dragTarget.z : this.restPosition.z;

    const stiffness = this.isDragging ? 76 : 24;
    const damping = this.isDragging ? 13 : 4.1;

    this.cardVel.x +=
      ((targetX - this.cardPos.x) * stiffness - this.cardVel.x * damping) * dt;
    this.cardVel.y +=
      ((targetY - this.cardPos.y) * stiffness - this.cardVel.y * damping) * dt;
    this.cardVel.z +=
      ((targetZ - this.cardPos.z) * stiffness - this.cardVel.z * damping) * dt;

    this.cardPos.addScaledVector(this.cardVel, dt);

    const targetRotZ = THREE.MathUtils.clamp(
      (this.cardPos.x - this.anchorPoint.x) * 0.22 - this.cardVel.x * 0.045,
      -0.54,
      0.54
    );
    const targetRotX = THREE.MathUtils.clamp(
      -this.hoverPointer.y * 0.14 + this.cardVel.y * 0.035,
      -0.32,
      0.32
    );
    const desiredRotY = this.isDragging
      ? -this.cardVel.x * 0.14
      : this.hoverPointer.x * 0.24 + Math.sin(this.elapsedSec * 0.62) * 0.06;

    this.rotYVel += ((desiredRotY - this.rotY) * 18 - this.rotYVel * 3.4) * dt;
    this.rotY += this.rotYVel * dt;
    this.rotZ += (targetRotZ - this.rotZ) * Math.min(1, dt * 12);
    this.rotX += (targetRotX - this.rotX) * Math.min(1, dt * 10);

    this.cardGroup.position.copy(this.cardPos);
    this.cardGroup.rotation.set(this.rotX, this.rotY, this.rotZ);
    this.cardGroup.updateMatrixWorld(true);

    this.updateStrapGeometry();
    this.specularLight.position.x =
      this.restPosition.x + this.hoverPointer.x * 2.4;
    this.specularLight.position.y =
      this.restPosition.y + 1.5 + this.hoverPointer.y * 1.4;

    this.renderer.render(this.scene, this.camera);
    this.rafId = window.requestAnimationFrame(this.animate);
  };

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const dom = this.renderer.domElement;
    dom.removeEventListener("pointerdown", this.handlePointerDown);
    dom.removeEventListener("touchmove", this.handleTouchMove);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerup", this.handlePointerUp);
    window.removeEventListener("pointercancel", this.handlePointerUp);
    window.removeEventListener("resize", this.handleResize);
    document.removeEventListener(
      "visibilitychange",
      this.handleVisibilityChange
    );

    for (const geo of this.geometries) geo.dispose();
    for (const mat of this.materials) mat.dispose();
    for (const tex of this.textures) tex.dispose();
    this.envRenderTarget.dispose();

    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}