import * as THREE from "three";
import { SITE_CONFIG } from "@/config/site";
import { drawMetallicRfLogo } from "@/lib/three/rfMonogramSvg";

const CARD_WIDTH = 2.02;
const CARD_HEIGHT = 3.04;
const CARD_RADIUS = 0.14;
const CARD_DEPTH = 0.052;
const STRAP_SEGMENTS = 28;
const STRAP_HALF_WIDTH = 0.14;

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
  const geometry = new THREE.ShapeGeometry(shape, 18);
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

function createFrontCardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 1024;
  const height = 1536;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#14161D");
    bgGrad.addColorStop(0.5, "#0D0F14");
    bgGrad.addColorStop(1, "#08090D");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.012)";
    for (let y = 0; y < height; y += 6) {
      ctx.fillRect(0, y, width, 1);
    }

    const sheen = ctx.createRadialGradient(210, 200, 20, 210, 200, 740);
    sheen.addColorStop(0, "rgba(255, 255, 255, 0.075)");
    sheen.addColorStop(0.55, "rgba(203, 213, 225, 0.02)");
    sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, width, height);

    drawRoundedRectPath(ctx, 42, 42, width - 84, height - 84, 44);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.13)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    drawRoundedRectPath(ctx, width / 2 - 96, 84, 192, 34, 17);
    ctx.fillStyle = "#040507";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = "#9CA3AF";
    ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "left";
    ctx.fillText("STUDIO PASS", 92, 194);
    ctx.textAlign = "right";
    ctx.fillText("EDITION // 01", width - 92, 194);

    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fillRect(92, 224, width - 184, 2);

    const boxX = 92;
    const boxY = 266;
    const boxW = width - 184;
    const boxH = 500;

    drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, 34);
    const panelGrad = ctx.createRadialGradient(
      boxX + boxW / 2,
      boxY + boxH / 2,
      40,
      boxX + boxW / 2,
      boxY + boxH / 2,
      440
    );
    panelGrad.addColorStop(0, "#1B1E27");
    panelGrad.addColorStop(1, "#0B0D12");
    ctx.fillStyle = panelGrad;
    ctx.fill();

    drawMetallicRfLogo(ctx, boxX, boxY, boxW, boxH, 1);

    drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, 34);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.11)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#E4E4E7";
    ctx.font = '700 82px "Space Grotesk", system-ui, -apple-system, sans-serif';
    ctx.fillText("RIZZFLOW", 92, 892);

    ctx.fillStyle = "#9CA3AF";
    ctx.font = "500 28px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("MICRO WEB APP BUILDER", 94, 944);

    ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
    ctx.fillRect(92, 994, width - 184, 2);

    const col1X = 92;
    const col2X = 548;

    const drawSpec = (x: number, y: number, label: string, value: string) => {
      ctx.fillStyle = "#71717A";
      ctx.font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(label, x, y);
      ctx.fillStyle = "#D4D4D8";
      ctx.font = "600 32px system-ui, -apple-system, sans-serif";
      ctx.fillText(value, x, y + 46);
    };

    drawSpec(col1X, 1062, "DELIVERY", "1–5 Days");
    drawSpec(col2X, 1062, "FOCUS", "Micro Web");
    drawSpec(col1X, 1182, "BUILDER", SITE_CONFIG.creatorName);
    drawSpec(col2X, 1182, "EDITION", "Portfolio");

    const barY = 1324;
    const barPattern = [
      4, 2, 6, 3, 2, 5, 2, 4, 3, 6, 2, 3, 5, 2, 4, 2, 6, 3, 4, 2, 5, 3, 2, 4,
    ];
    let barX = 92;
    ctx.fillStyle = "rgba(212, 212, 216, 0.55)";
    for (let i = 0; i < barPattern.length; i += 1) {
      const w = barPattern[i] * 2.4;
      ctx.fillRect(barX, barY, w, 64);
      barX += w + 8;
    }

    ctx.textAlign = "right";
    ctx.fillStyle = "#71717A";
    ctx.font = "500 24px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(`RF-${SITE_CONFIG.copyrightYear}-ID`, width - 92, barY + 40);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createBackCardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 1024;
  const height = 1536;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#12141B");
    bgGrad.addColorStop(1, "#08090D");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    drawRoundedRectPath(ctx, 42, 42, width - 84, height - 84, 44);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    drawRoundedRectPath(ctx, width / 2 - 96, 84, 192, 34, 17);
    ctx.fillStyle = "#040507";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    drawMetallicRfLogo(ctx, 182, 420, width - 364, 380, 0.45);

    ctx.textAlign = "center";
    ctx.fillStyle = "#D4D4D8";
    ctx.font = '600 34px "Space Grotesk", system-ui, sans-serif';
    ctx.fillText("RIZZFLOW", width / 2, height / 2 + 160);

    ctx.fillStyle = "#71717A";
    ctx.font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(
      "CRAFT OVER TEMPLATES · MOBILE-FIRST · 1–5 DAYS",
      width / 2,
      height / 2 + 214
    );
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createStrapTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 256;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#101218";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
    for (let y = 0; y < height; y += 8) {
      ctx.fillRect(0, y, width, 2);
    }

    ctx.fillStyle = "rgba(255, 255, 255, 0.13)";
    ctx.fillRect(14, 0, 3, height);
    ctx.fillRect(width - 17, 0, 3, height);

    ctx.save();
    ctx.fillStyle = "rgba(212, 212, 216, 0.45)";
    ctx.font = "600 36px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let y = 160; y < height; y += 340) {
      ctx.save();
      ctx.translate(width / 2, y);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText("RIZZFLOW", 0, 0);
      ctx.restore();
    }
    ctx.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1.8);
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export class LanyardEngine {
  private readonly container: HTMLElement;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly cardGroup: THREE.Group;
  private readonly strapGeometry: THREE.PlaneGeometry;
  private readonly strapTexture: THREE.CanvasTexture;
  private readonly specularLight: THREE.PointLight;
  private readonly raycaster = new THREE.Raycaster();
  private readonly dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly textures: THREE.Texture[] = [];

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

  constructor(container: HTMLElement) {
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
    this.renderer.toneMappingExposure = 1.08;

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

    const maxAnisotropy = Math.min(
      this.renderer.capabilities.getMaxAnisotropy(),
      8
    );

    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.95);
    keyLight.position.set(-2.5, 4.8, 5.5);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.35);
    rimLight.position.set(4.2, 1.4, -3.5);

    this.specularLight = new THREE.PointLight(0xffffff, 1.2, 16);
    this.specularLight.position.set(1.6, 1.4, 4.4);

    this.scene.add(ambient, keyLight, rimLight, this.specularLight);

    this.cardGroup = new THREE.Group();
    this.scene.add(this.cardGroup);

    const bodyShape = createRoundedRectShape(
      CARD_WIDTH,
      CARD_HEIGHT,
      CARD_RADIUS
    );
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, {
      depth: CARD_DEPTH,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.014,
      bevelThickness: 0.014,
    });
    bodyGeo.translate(0, 0, -CARD_DEPTH / 2);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d2028,
      metalness: 0.68,
      roughness: 0.34,
      clearcoat: 0.48,
      clearcoatRoughness: 0.26,
    });
    this.geometries.push(bodyGeo);
    this.materials.push(bodyMat);
    this.cardGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

    const frontTexture = createFrontCardTexture(maxAnisotropy);
    const backTexture = createBackCardTexture(maxAnisotropy);
    this.textures.push(frontTexture, backTexture);

    const faceGeo = createNormalizedFaceGeometry(
      CARD_WIDTH - 0.02,
      CARD_HEIGHT - 0.02,
      CARD_RADIUS - 0.01
    );
    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTexture,
      roughness: 0.28,
      metalness: 0.14,
      clearcoat: 0.72,
      clearcoatRoughness: 0.18,
    });
    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTexture,
      roughness: 0.36,
      metalness: 0.14,
      clearcoat: 0.5,
      clearcoatRoughness: 0.26,
    });
    this.geometries.push(faceGeo);
    this.materials.push(frontMat, backMat);

    const frontMesh = new THREE.Mesh(faceGeo, frontMat);
    frontMesh.position.z = CARD_DEPTH / 2 + 0.016;
    const backMesh = new THREE.Mesh(faceGeo, backMat);
    backMesh.position.z = -(CARD_DEPTH / 2 + 0.016);
    backMesh.rotation.y = Math.PI;
    this.cardGroup.add(frontMesh, backMesh);

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      metalness: 0.88,
      roughness: 0.24,
    });
    this.materials.push(metalMat);

    const clipBaseGeo = new THREE.BoxGeometry(0.45, 0.19, 0.13);
    const clipBase = new THREE.Mesh(clipBaseGeo, metalMat);
    clipBase.position.set(0, CARD_HEIGHT / 2 + 0.04, 0);

    const ringGeo = new THREE.TorusGeometry(0.105, 0.024, 14, 28);
    const ringMesh = new THREE.Mesh(ringGeo, metalMat);
    ringMesh.position.set(0, CARD_HEIGHT / 2 + 0.19, 0);

    const buckleGeo = new THREE.BoxGeometry(0.31, 0.14, 0.08);
    const buckleMesh = new THREE.Mesh(buckleGeo, metalMat);
    buckleMesh.position.set(0, CARD_HEIGHT / 2 + 0.32, 0);

    this.geometries.push(clipBaseGeo, ringGeo, buckleGeo);
    this.cardGroup.add(clipBase, ringMesh, buckleMesh);

    this.strapTexture = createStrapTexture(maxAnisotropy);
    this.textures.push(this.strapTexture);

    this.strapGeometry = new THREE.PlaneGeometry(
      STRAP_HALF_WIDTH * 2,
      1,
      1,
      STRAP_SEGMENTS
    );
    const strapMat = new THREE.MeshStandardMaterial({
      map: this.strapTexture,
      roughness: 0.84,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });
    this.geometries.push(this.strapGeometry);
    this.materials.push(strapMat);

    const strapMesh = new THREE.Mesh(this.strapGeometry, strapMat);
    strapMesh.frustumCulled = false;
    this.scene.add(strapMesh);

    // Hitung ukuran & posisi responsif (desktop lebar, mode desktop HP 980px, dan mobile portrait)
    this.updateLayoutMetrics(width, height, true);
    this.cardGroup.position.copy(this.cardPos);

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

    // Skala diperkecil halus untuk layar tablet / HP mode Desktop (768–1119px) & mobile
    this.cardScale = isWideDesktop ? 1.0 : isSideBySide ? 0.82 : 0.78;
    this.cardGroup.scale.setScalar(this.cardScale);

    const halfFovTan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const minHalfH = isSideBySide ? 2.7 : 2.6;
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
      // Desktop & HP mode Desktop (980px): tetap berada di samping kanan teks Hero
      const ratioX = isWideDesktop ? 0.44 : 0.48;
      const targetX = Math.min(this.halfWorldW * ratioX, 2.35);
      this.restPosition.set(targetX, -0.2, 0);
      this.anchorPoint.set(targetX, this.halfWorldH + 0.6, -0.06);
    } else {
      // Mobile portrait (< 768px): 3D interaktif tetap aktif di ruang bawah teks Hero
      const pxToWorld = (2 * this.halfWorldH) / height;
      const restY = -this.halfWorldH + 170 * pxToWorld;
      this.restPosition.set(0, restY, 0);
      this.anchorPoint.set(0, this.halfWorldH + 0.5, -0.06);
    }

    // Sesuaikan pengulangan tekstur tali agar tulisan RIZZFLOW tidak melar di layar tinggi
    const approxStrapLen = Math.max(
      this.anchorPoint.y -
        (this.restPosition.y + (CARD_HEIGHT * this.cardScale) / 2),
      2.4
    );
    this.strapTexture.repeat.set(1, Math.max(1.4, approxStrapLen * 0.45));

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
    // Hanya tahan scroll halaman saat jari sedang menarik kartu 3D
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

    // Jika hanya diketuk cepat (tap), beri ayunan & putaran pegas halus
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
    this.tempClaspWorld.set(0, CARD_HEIGHT / 2 + 0.35, 0);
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

    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}