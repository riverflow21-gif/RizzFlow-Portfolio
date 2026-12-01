import * as THREE from "three";
import { SITE_CONFIG } from "@/config/site";
import type { ThemeMode } from "@/lib/theme";

const METEOR_COUNT = 3;

const STAR_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aBrightness;
  attribute float aTint;

  uniform float uTime;
  uniform float uScrollParallax;
  uniform float uPixelRatio;
  uniform float uSpreadX;
  uniform float uSizeScale;

  varying float vAlpha;
  varying float vTint;

  void main() {
    vec3 pos = position;

    float halfX = uSpreadX * 0.5;
    float xSpeed = 0.14 + aPhase * 0.22;
    float ySpeed = 0.05 + aPhase * 0.08;
    float wave = uTime * (0.28 + aPhase * 0.22);

    pos.x = mod(pos.x - uTime * xSpeed + sin(wave + aPhase * 6.2831) * 0.08 + halfX, uSpreadX) - halfX;

    float layerSpeed = 0.3 + aPhase * 0.7;
    pos.y = mod(pos.y - uTime * ySpeed + uScrollParallax * layerSpeed + 11.0, 22.0) - 11.0;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthBoost = clamp(10.0 / max(-mvPosition.z, 3.0), 0.75, 1.45);
    gl_PointSize = clamp(
      aSize * uSizeScale * depthBoost * uPixelRatio,
      1.8 * uPixelRatio,
      6.8 * uPixelRatio
    );

    float twinkle = 0.72 + 0.28 * sin(uTime * (1.4 + aPhase * 2.4) + aPhase * 12.566);
    vAlpha = aBrightness * twinkle;
    vTint = aTint;
  }
`;

const STAR_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorAccent;
  uniform float uOpacityScale;

  varying float vAlpha;
  varying float vTint;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float core = 1.0 - smoothstep(0.2, 0.48, dist);
    float halo = (1.0 - smoothstep(0.0, 0.5, dist)) * 0.34;
    float alpha = clamp(core + halo, 0.0, 1.0) * vAlpha * uOpacityScale;
    vec3 finalColor = mix(uColorPrimary, uColorAccent, vTint);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

const METEOR_LINE_VERTEX_SHADER = /* glsl */ `
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const METEOR_LINE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacityScale;
  varying float vAlpha;

  void main() {
    float alpha = vAlpha * uOpacityScale;
    if (alpha <= 0.004) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

const METEOR_HEAD_VERTEX_SHADER = /* glsl */ `
  attribute float aAlpha;
  uniform float uPixelRatio;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(8.5 * uPixelRatio, 6.0, 17.0);
  }
`;

const METEOR_HEAD_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacityScale;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.005) discard;
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float core = 1.0 - smoothstep(0.08, 0.34, dist);
    float glow = (1.0 - smoothstep(0.0, 0.5, dist)) * 0.5;
    gl_FragColor = vec4(uColor, clamp(core + glow, 0.0, 1.0) * vAlpha * uOpacityScale);
  }
`;

interface MeteorState {
  active: boolean;
  cooldown: number;
  age: number;
  duration: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  tailLength: number;
}

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class StarfieldEngine {
  private readonly container: HTMLElement;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly points: THREE.Points;

  private readonly meteorLineGeo: THREE.BufferGeometry;
  private readonly meteorLineMat: THREE.ShaderMaterial;
  private readonly meteorLines: THREE.LineSegments;
  private readonly meteorHeadGeo: THREE.BufferGeometry;
  private readonly meteorHeadMat: THREE.ShaderMaterial;
  private readonly meteorHeads: THREE.Points;
  private readonly meteors: MeteorState[] = [];
  private readonly meteorLinePositions: Float32Array;
  private readonly meteorLineAlphas: Float32Array;
  private readonly meteorHeadPositions: Float32Array;
  private readonly meteorHeadAlphas: Float32Array;

  private rafId: number | null = null;
  private lastTickTime: number;
  private elapsedSec = 0;
  private isDisposed = false;
  private isPaused = false;
  private targetScrollY = 0;
  private currentScrollY = 0;
  private spreadX: number;

  constructor(container: HTMLElement, initialTheme: ThemeMode = "dark") {
    this.container = container;
    this.lastTickTime = performance.now();

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;
    this.spreadX = isMobile ? 16 : 26;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 60);
    this.camera.position.set(0, 0, 8);

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: "high-performance",
    });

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

    // 1. Lapisan Bintang / Celestial Blueprint
    const count = isMobile
      ? SITE_CONFIG.particleConfig.mobileCount
      : SITE_CONFIG.particleConfig.desktopCount;

    const rand = createSeededRandom(20261130);
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const brightness = new Float32Array(count);
    const tints = new Float32Array(count);

    const spreadY = 22;

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      positions[i3] = (rand() - 0.5) * this.spreadX;
      positions[i3 + 1] = (rand() - 0.5) * spreadY;
      positions[i3 + 2] = -12 + rand() * 12;

      const tier = rand();
      if (tier < 0.62) {
        sizes[i] = 1.8 + rand() * 0.8;
        brightness[i] = 0.52 + rand() * 0.22;
      } else if (tier < 0.88) {
        sizes[i] = 2.8 + rand() * 1.1;
        brightness[i] = 0.76 + rand() * 0.2;
      } else {
        sizes[i] = 4.2 + rand() * 1.4;
        brightness[i] = 0.92 + rand() * 0.08;
      }

      phases[i] = rand();
      tints[i] = rand() > 0.72 ? 1.0 : 0.0;
    }

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    this.geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    this.geometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    this.geometry.setAttribute(
      "aBrightness",
      new THREE.BufferAttribute(brightness, 1)
    );
    this.geometry.setAttribute("aTint", new THREE.BufferAttribute(tints, 1));

    this.material = new THREE.ShaderMaterial({
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScrollParallax: { value: 0 },
        uPixelRatio: { value: dpr },
        uSpreadX: { value: this.spreadX },
        uSizeScale: { value: 1.0 },
        uColorPrimary: { value: new THREE.Color(0xeef4ff) },
        uColorAccent: { value: new THREE.Color(0x93c5fd) },
        uOpacityScale: { value: 1.0 },
      },
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.scene.add(this.points);

    // 2. Lapisan Meteor / Lintasan Tinta Celestial Blueprint
    this.meteorLinePositions = new Float32Array(METEOR_COUNT * 2 * 3);
    this.meteorLineAlphas = new Float32Array(METEOR_COUNT * 2);
    this.meteorHeadPositions = new Float32Array(METEOR_COUNT * 3);
    this.meteorHeadAlphas = new Float32Array(METEOR_COUNT);

    for (let i = 0; i < METEOR_COUNT; i += 1) {
      this.meteors.push({
        active: false,
        cooldown: 0.9 + i * 2.1 + Math.random() * 1.6,
        age: 0,
        duration: 0.75,
        x: 0,
        y: 0,
        z: -50,
        vx: 0,
        vy: 0,
        tailLength: 2.2,
      });
      this.meteorHeadPositions[i * 3 + 2] = -50;
    }

    this.meteorLineGeo = new THREE.BufferGeometry();
    this.meteorLineGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(this.meteorLinePositions, 3)
    );
    this.meteorLineGeo.setAttribute(
      "aAlpha",
      new THREE.BufferAttribute(this.meteorLineAlphas, 1)
    );

    this.meteorLineMat = new THREE.ShaderMaterial({
      vertexShader: METEOR_LINE_VERTEX_SHADER,
      fragmentShader: METEOR_LINE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(0xdbeafe) },
        uOpacityScale: { value: 0.92 },
      },
    });

    this.meteorLines = new THREE.LineSegments(
      this.meteorLineGeo,
      this.meteorLineMat
    );
    this.meteorLines.frustumCulled = false;
    this.scene.add(this.meteorLines);

    this.meteorHeadGeo = new THREE.BufferGeometry();
    this.meteorHeadGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(this.meteorHeadPositions, 3)
    );
    this.meteorHeadGeo.setAttribute(
      "aAlpha",
      new THREE.BufferAttribute(this.meteorHeadAlphas, 1)
    );

    this.meteorHeadMat = new THREE.ShaderMaterial({
      vertexShader: METEOR_HEAD_VERTEX_SHADER,
      fragmentShader: METEOR_HEAD_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: dpr },
        uColor: { value: new THREE.Color(0xeef4ff) },
        uOpacityScale: { value: 1.0 },
      },
    });

    this.meteorHeads = new THREE.Points(this.meteorHeadGeo, this.meteorHeadMat);
    this.meteorHeads.frustumCulled = false;
    this.scene.add(this.meteorHeads);

    this.setTheme(initialTheme);

    window.addEventListener("resize", this.handleResize, { passive: true });
    document.addEventListener("visibilitychange", this.handleVisibilityChange);

    if (document.visibilityState === "visible") {
      this.startLoop();
    } else {
      this.isPaused = true;
    }
  }

  public setTheme(theme: ThemeMode): void {
    if (this.isDisposed) return;

    const isLight = theme === "light";
    const blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;

    this.renderer.setClearColor(isLight ? 0xebf0f8 : 0x060a14, 0);

    this.material.blending = blending;
    this.material.uniforms.uColorPrimary.value.set(
      isLight ? 0x334155 : 0xeef4ff
    );
    this.material.uniforms.uColorAccent.value.set(
      isLight ? 0x1d4ed8 : 0x93c5fd
    );
    this.material.uniforms.uOpacityScale.value = isLight ? 0.78 : 1.0;
    this.material.uniforms.uSizeScale.value = isLight ? 1.15 : 1.0;
    this.material.needsUpdate = true;

    this.meteorLineMat.blending = blending;
    this.meteorLineMat.uniforms.uColor.value.set(
      isLight ? 0x1d4ed8 : 0xdbeafe
    );
    this.meteorLineMat.uniforms.uOpacityScale.value = isLight ? 0.68 : 0.92;
    this.meteorLineMat.needsUpdate = true;

    this.meteorHeadMat.blending = blending;
    this.meteorHeadMat.uniforms.uColor.value.set(
      isLight ? 0x1e40af : 0xeef4ff
    );
    this.meteorHeadMat.uniforms.uOpacityScale.value = isLight ? 0.85 : 1.0;
    this.meteorHeadMat.needsUpdate = true;
  }

  public setScrollY(scrollY: number): void {
    this.targetScrollY = scrollY;
  }

  private spawnMeteor(meteor: MeteorState): void {
    const goLeft = Math.random() > 0.35;
    const speed = 13 + Math.random() * 8;
    const angle = goLeft
      ? Math.PI + 0.36 + Math.random() * 0.28
      : -0.36 - Math.random() * 0.28;

    const halfX = this.spreadX * 0.42;
    meteor.active = true;
    meteor.age = 0;
    meteor.duration = 0.62 + Math.random() * 0.48;
    meteor.x = goLeft
      ? (Math.random() * 0.9 - 0.1) * halfX
      : (-0.9 + Math.random() * 0.9) * halfX;
    meteor.y = 1.6 + Math.random() * 4.4;
    meteor.z = -3.0 - Math.random() * 5.0;
    meteor.vx = Math.cos(angle) * speed;
    meteor.vy = Math.sin(angle) * speed;
    meteor.tailLength = 1.8 + Math.random() * 1.5;
  }

  private updateMeteors(dt: number): void {
    for (let i = 0; i < METEOR_COUNT; i += 1) {
      const m = this.meteors[i];
      const lineIdx = i * 6;
      const alphaIdx = i * 2;
      const headIdx = i * 3;

      if (!m.active) {
        m.cooldown -= dt;
        if (m.cooldown <= 0) {
          this.spawnMeteor(m);
        } else {
          this.meteorHeadAlphas[i] = 0;
          this.meteorLineAlphas[alphaIdx] = 0;
          this.meteorLineAlphas[alphaIdx + 1] = 0;
          continue;
        }
      }

      m.age += dt;
      if (m.age >= m.duration) {
        m.active = false;
        m.cooldown = 2.4 + Math.random() * 3.8;
        this.meteorHeadAlphas[i] = 0;
        this.meteorLineAlphas[alphaIdx] = 0;
        this.meteorLineAlphas[alphaIdx + 1] = 0;
        continue;
      }

      m.x += m.vx * dt;
      m.y += m.vy * dt;

      const progress = m.age / m.duration;
      const alpha = Math.sin(progress * Math.PI);
      const speed = Math.hypot(m.vx, m.vy) || 1;
      const dirX = m.vx / speed;
      const dirY = m.vy / speed;
      const currentTail = m.tailLength * (0.45 + 0.55 * alpha);

      this.meteorLinePositions[lineIdx] = m.x;
      this.meteorLinePositions[lineIdx + 1] = m.y;
      this.meteorLinePositions[lineIdx + 2] = m.z;

      this.meteorLinePositions[lineIdx + 3] = m.x - dirX * currentTail;
      this.meteorLinePositions[lineIdx + 4] = m.y - dirY * currentTail;
      this.meteorLinePositions[lineIdx + 5] = m.z;

      this.meteorLineAlphas[alphaIdx] = alpha;
      this.meteorLineAlphas[alphaIdx + 1] = 0;

      this.meteorHeadPositions[headIdx] = m.x;
      this.meteorHeadPositions[headIdx + 1] = m.y;
      this.meteorHeadPositions[headIdx + 2] = m.z;
      this.meteorHeadAlphas[i] = alpha;
    }

    this.meteorLineGeo.attributes.position.needsUpdate = true;
    this.meteorLineGeo.attributes.aAlpha.needsUpdate = true;
    this.meteorHeadGeo.attributes.position.needsUpdate = true;
    this.meteorHeadGeo.attributes.aAlpha.needsUpdate = true;
  }

  private startLoop(): void {
    if (this.isDisposed || this.rafId !== null) return;
    this.isPaused = false;
    this.lastTickTime = performance.now();
    this.rafId = window.requestAnimationFrame(this.animate);
  }

  private stopLoop(): void {
    this.isPaused = true;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private handleVisibilityChange = (): void => {
    if (this.isDisposed) return;
    if (document.visibilityState === "hidden") {
      this.stopLoop();
    } else {
      this.startLoop();
    }
  };

  private handleResize = (): void => {
    if (this.isDisposed) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const isMobile = width < 768;
    const maxDpr = isMobile
      ? SITE_CONFIG.particleConfig.mobileMaxDpr
      : SITE_CONFIG.particleConfig.maxDpr;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

    this.spreadX = isMobile ? 16 : 26;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height);
    this.material.uniforms.uPixelRatio.value = dpr;
    this.material.uniforms.uSpreadX.value = this.spreadX;
    this.meteorHeadMat.uniforms.uPixelRatio.value = dpr;
  };

  private animate = (): void => {
    if (this.isDisposed || this.isPaused) return;

    const now = performance.now();
    const dt = Math.min((now - this.lastTickTime) * 0.001, 0.05);
    this.lastTickTime = now;
    this.elapsedSec += dt;

    this.currentScrollY += (this.targetScrollY - this.currentScrollY) * 0.12;

    this.points.rotation.y = this.elapsedSec * 0.022;
    this.material.uniforms.uTime.value = this.elapsedSec;
    this.material.uniforms.uScrollParallax.value =
      this.currentScrollY * 0.0024;

    this.updateMeteors(dt);

    this.renderer.render(this.scene, this.camera);
    this.rafId = window.requestAnimationFrame(this.animate);
  };

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;

    this.stopLoop();

    window.removeEventListener("resize", this.handleResize);
    document.removeEventListener(
      "visibilitychange",
      this.handleVisibilityChange
    );

    this.scene.remove(this.points, this.meteorLines, this.meteorHeads);
    this.geometry.dispose();
    this.material.dispose();
    this.meteorLineGeo.dispose();
    this.meteorLineMat.dispose();
    this.meteorHeadGeo.dispose();
    this.meteorHeadMat.dispose();
    this.renderer.dispose();

    const canvasEl = this.renderer.domElement;
    if (canvasEl.parentNode === this.container) {
      this.container.removeChild(canvasEl);
    }
  }
}