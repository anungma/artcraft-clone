"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import * as THREE from "three";

export interface GalaxyCardItem {
  label: string;
  src: string;
  href?: string;
}

interface ClickRipple {
  x: number;
  y: number;
  start: number;
}

interface CardPunch {
  card: number;
  u: number;
  v: number;
  start: number;
}

const TAPS_GLSL = `
  const vec2 TAPS[12] = vec2[12](
    vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696, 0.457),
    vec2(-0.203, 0.621), vec2(0.962, -0.195), vec2(0.473, -0.480),
    vec2(0.519, 0.767), vec2(0.185, -0.893), vec2(0.507, 0.064),
    vec2(0.896, 0.412), vec2(-0.322, -0.933), vec2(-0.792, -0.598)
  );
`;

const CARD_VERTEX_SHADER = `
  uniform float uCurve;
  uniform float uWarp;
  uniform vec2 uMouse;
  uniform vec2 uSize;
  out vec2 vUv;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    float d2 = dot(position.xy, position.xy);
    world.z += uCurve * (0.25 - d2) * 2.0;
    vec2 dpx = (position.xy - uMouse) * uSize;
    float rr = max(uSize.x, uSize.y) * 0.6;
    world.z += uWarp * exp(-dot(dpx, dpx) / (rr * rr));
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const APPS_FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform float uBlur;
  uniform float uTexA;
  uniform float uAlpha;
  uniform float uAber;
  uniform float uQuad;
  uniform float uShadowA;
  uniform float uShadowSpread;
  uniform float uShadowDrop;
  uniform float uShadowTone;
  uniform float uTileRadius;
  in vec2 vUv;
  out vec4 outColor;

  ${TAPS_GLSL}

  float inside(vec2 uv) {
    vec2 s = step(vec2(0.0), uv) * step(uv, vec2(1.0));
    return s.x * s.y;
  }

  void main() {
    vec2 uv = (vUv - 0.5) * uQuad + 0.5;
    vec4 col;
    if (uBlur > 0.0008) {
      float a = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.545) * 6.2832;
      mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
      float lod = max(0.0, log2(uBlur * 256.0) - 1.0);
      col = textureLod(uMap, uv, lod) * inside(uv);
      for (int i = 0; i < 12; i++) {
        vec2 tap = uv + rot * TAPS[i] * uBlur;
        col += textureLod(uMap, tap, lod) * inside(tap);
      }
      col /= 13.0;
    } else {
      vec2 d = uv - 0.5;
      vec2 shift = d * dot(d, d) * 4.0 * uAber;
      vec4 r = texture(uMap, uv + shift) * inside(uv + shift);
      vec4 g = texture(uMap, uv) * inside(uv);
      vec4 b = texture(uMap, uv - shift) * inside(uv - shift);
      col = vec4(r.r, g.g, b.b, (r.a + g.a + b.a) / 3.0);
    }

    vec2 p = abs(uv - vec2(0.5, 0.5 - uShadowDrop)) - (0.5 - uTileRadius);
    float dEdge = length(max(p, vec2(0.0))) + min(max(p.x, p.y), 0.0) - uTileRadius;
    float shadow = uShadowA * (1.0 - smoothstep(-uShadowSpread, uShadowSpread, dEdge));
    vec4 avg = textureLod(uMap, vec2(0.5), 8.0);
    vec3 tint = avg.rgb / max(avg.a, 0.001) * uShadowTone;

    outColor = (col + vec4(tint, 1.0) * shadow * (1.0 - col.a)) * uAlpha * uTexA;
  }
`;

const CLIPS_FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform vec2 uRepeat;
  uniform vec2 uOffset;
  uniform vec3 uBg;
  uniform float uBlur;
  uniform float uTexA;
  uniform float uAlpha;
  uniform float uAber;
  uniform vec2 uSize;
  uniform float uRadius;
  uniform vec3 uFrameCol;
  uniform float uFrameA;
  uniform vec4 uClick[4];
  uniform float uClickW;
  in vec2 vUv;
  out vec4 outColor;

  ${TAPS_GLSL}

  void main() {
    vec2 uvL = vUv;
    for (int k = 0; k < 4; k++) {
      if (uClick[k].w > 0.001) {
        vec2 q = (vUv - uClick[k].xy) * uSize;
        float dq = length(q);
        float ring = (dq - uClick[k].z) / max(1.0, uClickW);
        uvL += (q / max(1.0, dq)) * (uClick[k].w * exp(-ring * ring)) / uSize;
      }
    }
    vec2 uv = uvL * uRepeat + uOffset;
    vec2 lo = uOffset;
    vec2 hi = uOffset + uRepeat;
    vec3 col;
    if (uBlur > 0.0008) {
      float a = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.545) * 6.2832;
      mat2 rot = mat2(cos(a), -sin(a), sin(a), cos(a));
      vec3 acc = texture(uMap, clamp(uv, lo, hi)).rgb;
      for (int i = 0; i < 12; i++) {
        acc += texture(uMap, clamp(uv + rot * TAPS[i] * uBlur, lo, hi)).rgb;
      }
      col = acc / 13.0;
    } else {
      vec2 d = vUv - 0.5;
      vec2 shift = d * dot(d, d) * 4.0 * uAber;
      col = vec3(
        texture(uMap, clamp(uv + shift, lo, hi)).r,
        texture(uMap, clamp(uv, lo, hi)).g,
        texture(uMap, clamp(uv - shift, lo, hi)).b
      );
    }
    col = mix(uBg, col, uTexA);
    vec2 q = abs((vUv - 0.5) * uSize) - (0.5 * uSize - vec2(uRadius));
    float dEdge = length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - uRadius;
    float frameBand = 1.0 - smoothstep(0.5, 1.5, abs(dEdge + 1.0));
    col = mix(col, uFrameCol, frameBand * uFrameA);
    float aa = 1.0 - smoothstep(-0.75, 0.75, dEdge);
    outColor = vec4(col, uAlpha * aa);
  }
`;

const RIBBON_VERTEX_SHADER = `
  attribute vec2 aN;
  attribute float aSide;
  attribute float aT;
  attribute float aArm;
  uniform float uTime;
  uniform float uSpeed;
  uniform float uWidth;
  uniform float uCount;
  uniform float uBaseW;
  uniform float uPulseW;
  uniform float uWaveR;
  uniform float uWaveBand;
  varying float vG;
  varying float vSide;
  varying float vArm;
  void main() {
    float d = fract(aT * uCount - uTime * uSpeed + aArm * 0.618);
    float s = d - 0.5;
    float sig = uWidth * (s < 0.0 ? 1.7 : 0.55);
    float g = exp(-0.5 * (s / sig) * (s / sig));
    g *= smoothstep(0.04, 0.14, aT);
    float r = length(position.xy);
    float waveMask = 1.0 - smoothstep(uWaveR - uWaveBand, uWaveR, r);
    g *= waveMask;
    vG = g;
    vSide = aSide;
    vArm = aArm;
    float hw = 0.5 * (uBaseW + uPulseW * g);
    vec3 pos = vec3(position.xy + aN * (aSide * hw), position.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const RIBBON_FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform float uAlpha;
  uniform vec3 uPulseColor;
  uniform float uPulseAlpha;
  uniform float uHue;
  varying float vG;
  varying float vSide;
  varying float vArm;

  vec3 hueShift(vec3 col, float angle) {
    vec3 k = vec3(0.57735);
    float c = cos(angle);
    return col * c + cross(k, col) * sin(angle) + k * dot(k, col) * (1.0 - c);
  }

  void main() {
    float core = exp(-2.2 * vSide * vSide);
    float g = vG * core;
    vec3 pCol = uHue > 0.001 ? clamp(hueShift(uPulseColor, vArm * uHue * 1.0472), 0.0, 1.0) : uPulseColor;
    vec3 col = mix(uColor, pCol, g);
    float a = uAlpha + uPulseAlpha * g * (1.0 - uAlpha);
    gl_FragColor = vec4(col, a);
  }
`;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const wrap01 = (v: number) => ((v % 1) + 1) % 1;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / Math.max(1e-5, e1 - e0));
  return t * t * (3 - 2 * t);
};

function readThemePalette() {
  const probe = document.createElement("span");
  probe.style.display = "none";
  document.body.appendChild(probe);
  const cs = getComputedStyle(document.documentElement);
  const sample = (varName: string): [number, number, number, number] => {
    probe.style.color = "";
    probe.style.color = cs.getPropertyValue(varName).trim();
    const nums = (getComputedStyle(probe).color.match(/[\d.]+/g) ?? []).map(Number);
    return [nums[0] ?? 0, nums[1] ?? 0, nums[2] ?? 0, nums[3] ?? 1];
  };
  const bg = sample("--bg");
  const bgSunken = sample("--bg-sunken");
  const blend = (c: [number, number, number, number]) =>
    new THREE.Color(
      (c[0] * c[3] + bgSunken[0] * (1 - c[3])) / 255,
      (c[1] * c[3] + bgSunken[1] * (1 - c[3])) / 255,
      (c[2] * c[3] + bgSunken[2] * (1 - c[3])) / 255
    );
  const isDark =
    document.documentElement.dataset.theme === "dark" ||
    (document.documentElement.dataset.theme !== "light" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  const out = {
    bg: new THREE.Color(bg[0] / 255, bg[1] / 255, bg[2] / 255),
    ink: blend(sample("--ink")),
    line: blend(sample("--line")),
    frame: blend(sample("--line-strong")),
    accent: blend(sample("--accent")),
    light: isDark ? 0 : 1,
  };
  probe.remove();
  return out;
}

export function HeroGalaxyCanvas({
  items,
  isAppsMode = true,
}: {
  items: GalaxyCardItem[];
  isAppsMode?: boolean;
}) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLParagraphElement | null>(null);
  useEffect(() => {
    const container = containerRef.current;
    if (!container || items.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / Math.max(1, height), 1, 5000);
    const updateCamera = (w: number, h: number) => {
      const dist = h / 2 / Math.tan(THREE.MathUtils.degToRad(15));
      camera.aspect = w / Math.max(1, h);
      camera.position.set(0, 0, dist);
      camera.near = Math.max(1, dist - 1200);
      camera.far = dist + 1200;
      camera.updateProjectionMatrix();
    };
    updateCamera(width, height);

    const palette = readThemePalette();
    let targetPalette = palette;
    const curColors = {
      bg: palette.bg.clone(),
      ink: palette.ink.clone(),
      line: palette.line.clone(),
      frame: palette.frame.clone(),
      accent: palette.accent.clone(),
      pulse: new THREE.Color(),
      light: palette.light,
    };

    const buildSpiralLayout = (w: number, h: number) => {
      const areaMpx = (w * h) / 1e6;
      const mobile = areaMpx < 0.6;
      const arms = mobile ? 3 : 6;
      const turns = mobile ? 0.7 : 1.05;
      const cardN = isAppsMode
        ? mobile
          ? 24
          : Math.max(14, Math.min(40, Math.round((40 * areaMpx) / 1.3)))
        : mobile
        ? 14
        : Math.max(10, Math.min(64, Math.round((64 * areaMpx) / 1.65)));
      const halfDiag = Math.hypot(w, h) / 2;
      const rMax = (mobile ? 0.8 : 0.7) * halfDiag;
      const thetaMax = turns * Math.PI * 2;
      const b = rMax / thetaMax;
      const thetaBirth = 0.08 * thetaMax;
      const cardHCap = Math.min(
        340,
        Math.max(70, h * (isAppsMode ? (mobile ? 0.095 : 0.15) : mobile ? 0.3 : 0.25))
      );
      const exitTheta = (halfDiag + 1.5 * cardHCap) / b;
      const slotsPerArm = Math.max(1, Math.ceil(cardN / arms));
      const revealGroup = container.parentElement?.querySelector<HTMLElement>("[data-reveal-group]");
      return {
        arms,
        cardN,
        rMax,
        thetaMax,
        thetaBirth,
        exitTheta,
        b,
        cardHCap,
        slotsPerArm,
        mobile,
        armJitter: 0.76,
        mobDensityX: 1,
        keepW: (revealGroup?.offsetWidth ?? 580) / 2,
        keepH: (revealGroup?.offsetHeight ?? 400) / 2,
      };
    };

    let layout = buildSpiralLayout(width, height);
    const aspectRatio = isAppsMode ? 1 : 16 / 9;

    const spiralGroup = new THREE.Group();
    scene.add(spiralGroup);

    const ribbonMat = new THREE.ShaderMaterial({
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: curColors.line.clone() },
        uAlpha: { value: 0.15 },
        uPulseColor: { value: curColors.accent.clone() },
        uPulseAlpha: { value: 0.72 },
        uSpeed: { value: 0.19 },
        uWidth: { value: 0.05 },
        uCount: { value: 3 },
        uHue: { value: 0.4 },
        uBaseW: { value: 2.0 },
        uPulseW: { value: 3.5 },
        uWaveR: { value: 1e6 },
        uWaveBand: { value: 220 },
      },
      vertexShader: RIBBON_VERTEX_SHADER,
      fragmentShader: RIBBON_FRAGMENT_SHADER,
    });

    const tickMat = new THREE.LineBasicMaterial({
      color: curColors.line,
      transparent: true,
      opacity: 0.3,
      depthTest: false,
      depthWrite: false,
    });
    const circMat = new THREE.LineBasicMaterial({
      color: curColors.line,
      transparent: true,
      opacity: 0.15,
      depthTest: false,
      depthWrite: false,
    });

    const armMeshes: THREE.Mesh[] = [];
    let tickLines: THREE.LineSegments | null = null;
    let circLines: THREE.LineSegments | null = null;

    const rebuildUnderlay = () => {
      armMeshes.forEach((m) => {
        spiralGroup.remove(m);
        m.geometry.dispose();
      });
      armMeshes.length = 0;
      if (tickLines) {
        spiralGroup.remove(tickLines);
        tickLines.geometry.dispose();
      }
      if (circLines) {
        spiralGroup.remove(circLines);
        circLines.geometry.dispose();
      }

      for (let a = 0; a < layout.arms; a++) {
        const baseAngle = (a * Math.PI * 2) / layout.arms;
        const pos: number[] = [];
        const norm: number[] = [];
        const side: number[] = [];
        const tAttr: number[] = [];
        const armAttr: number[] = [];
        const indices: number[] = [];
        for (let n = 0; n <= 200; n++) {
          const u = layout.thetaBirth * 0.3 + (n / 200) * (layout.exitTheta - layout.thetaBirth * 0.3);
          const r = layout.b * u;
          const ang = u + baseAngle;
          const px = r * Math.cos(ang);
          const py = r * Math.sin(ang);
          const tx = layout.b * Math.cos(ang) - r * Math.sin(ang);
          const ty = layout.b * Math.sin(ang) + r * Math.cos(ang);
          const len = Math.hypot(tx, ty) || 1;
          const nx = -ty / len;
          const ny = tx / len;
          for (const s of [-1, 1]) {
            pos.push(px, py, -2);
            norm.push(nx, ny);
            side.push(s);
            tAttr.push(n / 200);
            armAttr.push(a);
          }
          if (n < 200) {
            const idx = 2 * n;
            indices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("aN", new THREE.Float32BufferAttribute(norm, 2));
        g.setAttribute("aSide", new THREE.Float32BufferAttribute(side, 1));
        g.setAttribute("aT", new THREE.Float32BufferAttribute(tAttr, 1));
        g.setAttribute("aArm", new THREE.Float32BufferAttribute(armAttr, 1));
        g.setIndex(indices);
        const mesh = new THREE.Mesh(g, ribbonMat);
        spiralGroup.add(mesh);
        armMeshes.push(mesh);
      }

      const tickPts: number[] = [];
      const ticksPerArm = 16;
      for (let a = 0; a < layout.arms; a++) {
        const baseAngle = (a * Math.PI * 2) / layout.arms;
        for (let k = 0; k < ticksPerArm; k++) {
          const th = layout.thetaMax * (0.45 + (0.55 * (k + 0.5)) / ticksPerArm);
          const r = layout.b * th;
          const ang = th + baseAngle;
          const cos = Math.cos(ang);
          const sin = Math.sin(ang);
          tickPts.push((r - 6) * cos, (r - 6) * sin, -2, (r + 6) * cos, (r + 6) * sin, -2);
        }
      }
      const tickGeom = new THREE.BufferGeometry();
      tickGeom.setAttribute("position", new THREE.Float32BufferAttribute(tickPts, 3));
      tickLines = new THREE.LineSegments(tickGeom, tickMat);
      spiralGroup.add(tickLines);

      const circPts: number[] = [];
      const circR = 0.56 * layout.rMax;
      const dashN = Math.max(8, Math.round((Math.PI * circR) / 14));
      for (let i = 0; i < dashN; i++) {
        const t1 = (i / dashN) * Math.PI * 2;
        const t2 = t1 + Math.PI / dashN;
        circPts.push(circR * Math.cos(t1), circR * Math.sin(t1), -2, circR * Math.cos(t2), circR * Math.sin(t2), -2);
      }
      const circGeom = new THREE.BufferGeometry();
      circGeom.setAttribute("position", new THREE.Float32BufferAttribute(circPts, 3));
      circLines = new THREE.LineSegments(circGeom, circMat);
      spiralGroup.add(circLines);
    };

    rebuildUnderlay();

    const loader = new THREE.TextureLoader();
    const texLoaded = new Float32Array(items.length);
    const texAspects = new Float32Array(items.length).fill(aspectRatio);
    const textures = items.map((it, idx) => {
      const tex = loader.load(it.src, (loaded) => {
        texLoaded[idx] = 1;
        const img = loaded.image as { naturalWidth?: number; naturalHeight?: number } | undefined;
        if (img?.naturalWidth && img?.naturalHeight) {
          texAspects[idx] = img.naturalWidth / img.naturalHeight;
        }
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      return tex;
    });

    const planeGeom = new THREE.PlaneGeometry(1, 1, 8, 8);
    const cardSlots = Array.from({ length: layout.cardN }, (_, i) => ({
      clip: i % items.length,
      arm: i % layout.arms,
      slot: Math.floor(i / layout.arms),
    }));
    const order = cardSlots.map((_, i) => i).sort((a, b) => ((0.618034 * a) % 1) - ((0.618034 * b) % 1));

    const cards = cardSlots.map((slot) => {
      const mat = new THREE.ShaderMaterial({
        glslVersion: THREE.GLSL3,
        vertexShader: CARD_VERTEX_SHADER,
        fragmentShader: isAppsMode ? APPS_FRAGMENT_SHADER : CLIPS_FRAGMENT_SHADER,
        transparent: true,
        premultipliedAlpha: isAppsMode,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uMap: { value: textures[slot.clip] },
          uRepeat: { value: new THREE.Vector2(1, 1) },
          uOffset: { value: new THREE.Vector2(0, 0) },
          uBg: { value: new THREE.Vector3(curColors.bg.r, curColors.bg.g, curColors.bg.b) },
          uBlur: { value: 0 },
          uTexA: { value: 0 },
          uAlpha: { value: 0 },
          uAber: { value: 0 },
          uCurve: { value: 0 },
          uSize: { value: new THREE.Vector2(160, 160) },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uWarp: { value: 0 },
          uClick: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
          uClickW: { value: 20 },
          uRadius: { value: 10 },
          uFrameCol: { value: new THREE.Vector3(curColors.frame.r, curColors.frame.g, curColors.frame.b) },
          uFrameA: { value: 0.22 },
          uQuad: { value: 1 },
          uShadowA: { value: 0.5 },
          uShadowSpread: { value: 0.22 },
          uShadowDrop: { value: 0.09 },
          uShadowTone: { value: 1 },
          uTileRadius: { value: 0.19 },
        },
      });
      const mesh = new THREE.Mesh(planeGeom, mat);
      spiralGroup.add(mesh);
      return { mesh, mat, slot };
    });

    const N = cards.length;
    const posXY = new Float32Array(N * 2);
    const cardU = new Float32Array(N);
    const cardSize = new Float32Array(N);
    const cardPhaseOffset = new Float32Array(N);
    const flare = new Float32Array(N);
    const targetPin = new Float32Array(N);
    const targetClear = new Float32Array(N);
    const texFade = new Float32Array(N);
    const keepVis = new Float32Array(N).fill(1);

    const pointer = { x: 0, y: 0, active: false, clicks: 0 };
    const ripples: ClickRipple[] = [];
    const punches: CardPunch[] = [];

    const state = {
      time: 0,
      idleP: 0,
      spin: 0,
      lastP: window.scrollY * (0.2 / 1000),
      targetI: -1,
      holdTarget: 0,
      holdRest: 0,
      fieldK: 1,
      lastClicks: 0,
      boostCard: -1,
      boostOn: false,
      boostK: 0,
      hoveredClip: -1,
    };

    const boostScale = isAppsMode ? 1.2 : 3.0;
    const mouseWarpPx = isAppsMode ? 40 : 200;
    const density = isAppsMode ? 0.7 : 0.82;
    const innerCap = isAppsMode ? 0.5 : 0.45;
    const blurMax = isAppsMode ? 0.05 : 0.12;
    const blurEnd = isAppsMode ? 0.14 : 0.18;
    const baseAber = isAppsMode ? 0.002 : 0.019;
    const curvePx = isAppsMode ? 14 : 32;
    const wobbleAmp = isAppsMode ? 8 : 6;

    const updatePointer = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left - rect.width / 2;
      pointer.y = -(e.clientY - rect.top - rect.height / 2);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest("a, button")) return;
      updatePointer(e);
      pointer.active = true;
      pointer.clicks++;
      ripples.push({ x: pointer.x, y: pointer.y, start: -1 });
      if (ripples.length > 8) ripples.shift();
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement)?.closest("a, button")) return;
      if (isAppsMode && state.hoveredClip >= 0) {
        const item = items[state.hoveredClip];
        if (item?.href) router.push(item.href);
      }
    };

    const heroEl = container.closest("section") ?? container.parentElement;
    heroEl?.addEventListener("pointermove", onPointerMove);
    heroEl?.addEventListener("pointerleave", onPointerLeave);
    heroEl?.addEventListener("pointercancel", onPointerLeave);
    heroEl?.addEventListener("pointerdown", onPointerDown);
    heroEl?.addEventListener("click", onClick);

    const themeObs = new MutationObserver(() => {
      targetPalette = readThemePalette();
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mqDark = window.matchMedia("(prefers-color-scheme: dark)");
    const onThemeMedia = () => {
      targetPalette = readThemePalette();
    };
    mqDark.addEventListener("change", onThemeMedia);

    const onResize = () => {
      if (!container || !renderer) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height);
      updateCamera(width, height);
      layout = buildSpiralLayout(width, height);
      rebuildUnderlay();
    };
    window.addEventListener("resize", onResize);

    let onScreen = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(container);

    let lastNow = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      if (!onScreen || document.hidden || !renderer) {
        lastNow = now;
        return;
      }

      const dt = Math.min((now - lastNow) / 1000, 0.05) || 0.016;
      lastNow = now;
      state.time += dt;
      const T = state.time;

      // Intro wave + burst easing
      const waveP = reducedMotion ? 1 : clamp01(T / 4.0);
      const waveEase = easeOutCubic(waveP);
      const flareP = reducedMotion ? 1 : clamp01((T - 0.4) / 4.0);
      const flareEase = easeOutCubic(flareP);
      const burstP = reducedMotion ? 1 : clamp01(T / 2.5);
      const burstMult = reducedMotion ? 1 : 1 + (3 - 1) * (1 - easeOutCubic(burstP));

      if (!reducedMotion) {
        state.idleP += (dt * 0.57 * burstMult) / 60;
        state.spin += ((dt * THREE.MathUtils.degToRad(-50)) / 60) * (1 - state.holdRest);
      }
      const G = state.idleP + (window.scrollY * 0.2) / 1000;
      spiralGroup.rotation.z = state.spin;

      const dG = G - state.lastP;
      state.lastP = G;

      const hasTarget = state.targetI >= 0;
      state.holdTarget += ((hasTarget ? 1 : 0) - state.holdTarget) * (1 - Math.exp(-dt / 0.15));
      state.holdRest += ((hasTarget ? 1 : 0) - state.holdRest) * (1 - Math.exp(-dt / 1.0));
      state.fieldK += ((hasTarget ? 0 : 1) - state.fieldK) * (1 - Math.exp(-dt / 0.12));

      // Smooth theme color transitions
      const colLerp = 1 - Math.exp(-dt / 0.13);
      curColors.bg.lerp(targetPalette.bg, colLerp);
      curColors.ink.lerp(targetPalette.ink, colLerp);
      curColors.line.lerp(targetPalette.line, colLerp);
      curColors.frame.lerp(targetPalette.frame, colLerp);
      curColors.accent.lerp(targetPalette.accent, colLerp);
      curColors.light += (targetPalette.light - curColors.light) * colLerp;

      tickMat.color.copy(curColors.line);
      circMat.color.copy(curColors.line);
      ribbonMat.uniforms.uColor.value.copy(curColors.line);
      curColors.pulse.setRGB(
        curColors.bg.r + (curColors.ink.r - curColors.bg.r) * 0.62,
        curColors.bg.g + (curColors.ink.g - curColors.bg.g) * 0.62,
        curColors.bg.b + (curColors.ink.b - curColors.bg.b) * 0.62
      );
      ribbonMat.uniforms.uPulseColor.value.copy(curColors.accent).lerp(curColors.pulse, curColors.light);
      ribbonMat.uniforms.uHue.value = 0.4 * (1 - curColors.light);
      ribbonMat.uniforms.uTime.value = T;
      ribbonMat.uniforms.uWaveR.value = waveEase * layout.b * layout.exitTheta;

      const cosS = Math.cos(state.spin);
      const sinS = Math.sin(state.spin);
      const rollChunk = reducedMotion ? 0 : -0.12 * (1 - waveEase);

      // Update card spiral positions (never teleports on hover!)
      for (let i = 0; i < N; i++) {
        const slot = cards[i].slot;
        cardPhaseOffset[i] -= dG * (i === state.targetI ? Math.max(state.holdTarget, state.holdRest) : state.holdRest);
        const u = Math.max(
          0,
          wrap01((slot.slot + 0.5 + slot.arm * layout.armJitter) / layout.slotsPerArm + G + cardPhaseOffset[i]) +
            rollChunk
        );
        cardU[i] = u;

        const theta = layout.thetaBirth + u * (layout.exitTheta - layout.thetaBirth);
        const r = layout.b * theta;
        const ang = theta + (slot.arm * Math.PI * 2) / layout.arms;
        const cAng = Math.cos(ang);
        const sAng = Math.sin(ang);

        const wobAmp = reducedMotion ? 0 : wobbleAmp * (1 + 0.2 * state.holdRest) * (1 - targetPin[i]);
        const wob1 = Math.sin(T * 0.25 * Math.PI * 2 + 2.399 * i);
        const wob2 = Math.cos(T * 0.25 * Math.PI * 1.4 + 1.713 * i);

        posXY[2 * i] = r * cAng + wobAmp * (-wob1 * sAng + 0.6 * wob2 * cAng);
        posXY[2 * i + 1] = r * sAng + wobAmp * (wob1 * cAng + 0.6 * wob2 * sAng);

        if (pointer.active && state.fieldK > 0.001) {
          const wx = cosS * posXY[2 * i] - sinS * posXY[2 * i + 1];
          const wy = sinS * posXY[2 * i] + cosS * posXY[2 * i + 1];
          const dx = pointer.x - wx;
          const dy = pointer.y - wy;
          const d2 = dx * dx + dy * dy;
          const tug = (8 * Math.exp(-d2 / (320 * 320)) * state.fieldK * (1 - targetPin[i])) / Math.max(1, Math.sqrt(d2));
          posXY[2 * i] += (cosS * dx + sinS * dy) * tug;
          posXY[2 * i + 1] += (-sinS * dx + cosS * dy) * tug;
        }
      }

      // Target hit testing
      let nextTarget = -1;
      let bestU = -1;
      const boostFactor = 1 + (boostScale - 1) * state.boostK;
      if (pointer.active) {
        const cur = state.targetI;
        const pad = 16;
        let sticky = false;
        let boostSticky = false;
        if (cur >= 0 && cardSize[cur] >= 8) {
          const wx = cosS * posXY[2 * cur] - sinS * posXY[2 * cur + 1];
          const wy = sinS * posXY[2 * cur] + cosS * posXY[2 * cur + 1];
          const ax = Math.abs(pointer.x - wx);
          const ay = Math.abs(pointer.y - wy);
          const sz = cardSize[cur];
          sticky = ax <= (sz * aspectRatio) / 2 + pad && ay <= sz / 2 + pad;
          const bsz = sz * (cur === state.boostCard ? boostFactor : 1);
          boostSticky = ax <= (bsz * aspectRatio) / 2 + pad && ay <= bsz / 2 + pad;
        }
        if (sticky) {
          nextTarget = cur;
        } else {
          for (let i = 0; i < N; i++) {
            if (i === cur) continue;
            const u = cardU[i];
            if (u < 0.04 || u <= bestU || keepVis[i] < 0.5) continue;
            const sz = cardSize[i];
            if (sz < 8) continue;
            const wx = cosS * posXY[2 * i] - sinS * posXY[2 * i + 1];
            const wy = sinS * posXY[2 * i] + cosS * posXY[2 * i + 1];
            if (Math.abs(pointer.x - wx) <= (sz * aspectRatio) / 2 && Math.abs(pointer.y - wy) <= sz / 2) {
              bestU = u;
              nextTarget = i;
            }
          }
          if (nextTarget < 0 && boostSticky) nextTarget = cur;
        }
      }
      state.targetI = nextTarget;

      // Click punch + boost toggle
      if (pointer.clicks !== state.lastClicks) {
        state.lastClicks = pointer.clicks;
        if (state.targetI >= 0) {
          const tIdx = state.targetI;
          const wx = cosS * posXY[2 * tIdx] - sinS * posXY[2 * tIdx + 1];
          const wy = sinS * posXY[2 * tIdx] + cosS * posXY[2 * tIdx + 1];
          const sz = Math.max(1, cardSize[tIdx] * (tIdx === state.boostCard ? boostFactor : 1));
          const asp = 1 + (aspectRatio - 1) * smoothstep(0, 0.3, cardU[tIdx]);
          punches.push({
            card: tIdx,
            u: 0.5 + (pointer.x - wx) / (sz * asp),
            v: 0.5 + (pointer.y - wy) / sz,
            start: T,
          });
          if (punches.length > 8) punches.shift();
          if (isAppsMode) {
            state.boostOn = false;
          } else if (state.boostCard === tIdx) {
            state.boostOn = !state.boostOn;
          } else {
            state.boostCard = tIdx;
            state.boostOn = true;
          }
        }
      }
      if (state.boostOn && state.targetI !== state.boostCard) state.boostOn = false;
      state.boostK += ((state.boostOn ? 1 : 0) - state.boostK) * (1 - Math.exp(-dt / 0.18));
      if (!state.boostOn && state.boostK < 0.001) state.boostCard = -1;

      for (let i = ripples.length - 1; i >= 0; i--) {
        if (ripples[i].start < 0) ripples[i].start = T;
        if (T - ripples[i].start > 1.8) ripples.splice(i, 1);
      }
      for (let i = punches.length - 1; i >= 0; i--) {
        if (T - punches[i].start > 0.75) punches.splice(i, 1);
      }

      // Per-card collision-safe sizing, keep-out fade, warp, dispersion, shader uniforms
      const revealGroup = container.parentElement?.querySelector<HTMLElement>("[data-reveal-group]");
      if (revealGroup) {
        layout.keepW = revealGroup.offsetWidth / 2;
        layout.keepH = revealGroup.offsetHeight / 2;
      }

      for (const i of order) {
        const c = cards[i];
        const u = cardU[i];
        const ux = posXY[2 * i];
        const uy = posXY[2 * i + 1];
        const pin = (targetPin[i] += ((i === state.targetI ? 1 : 0) - targetPin[i]) * (1 - Math.exp(-dt / 0.25)));
        const clear = (targetClear[i] += ((i === state.targetI ? 1 : 0) - targetClear[i]) * (1 - Math.exp(-dt / 0.12)));

        let minGap = Infinity;
        let targetMargin = Infinity;
        for (let k = 0; k < N; k++) {
          if (k === i) continue;
          const gap = Math.max(Math.abs(posXY[2 * k] - ux) / aspectRatio, Math.abs(posXY[2 * k + 1] - uy));
          if (k === state.targetI && targetPin[k] > 0.3) {
            const m = 0.98 * Math.max(0, 2 * gap - cardSize[k]);
            if (m < targetMargin) targetMargin = m;
          } else if (gap < minGap) {
            minGap = gap;
          }
        }
        const targetSize = Math.min(
          layout.cardHCap * (innerCap + (1 - innerCap) * u),
          density * (layout.mobile ? layout.mobDensityX : 1) * minGap,
          targetMargin
        );
        if (pin > 0.3) {
          cardSize[i] += (targetSize - cardSize[i]) * (1 - Math.exp(-6 * dt));
        } else {
          cardSize[i] =
            targetSize < cardSize[i]
              ? targetSize
              : cardSize[i] + (targetSize - cardSize[i]) * (1 - Math.exp(-3 * dt));
        }

        const sz =
          Math.max(0.001, cardSize[i]) * (isAppsMode ? 1 + (boostScale - 1) * pin : i === state.boostCard ? boostFactor : 1);
        const asp = 1 + (aspectRatio - 1) * smoothstep(0, 0.3, u);
        const cardW = sz * asp;

        const wx = cosS * ux - sinS * uy;
        const wy = sinS * ux + cosS * uy;

        let keepAlpha = 1;
        if (isAppsMode) {
          const tx = Math.abs(wx) - layout.keepW - 8 - sz / 2;
          const ty = Math.abs(wy) - layout.keepH - 8 - sz / 2;
          const sd = Math.hypot(Math.max(tx, 0), Math.max(ty, 0)) + Math.min(Math.max(tx, ty), 0);
          keepAlpha = smoothstep(0, layout.mobile ? 12 : 40, sd);
          keepVis[i] = keepAlpha;
        }

        let fieldProx = 0;
        if (pointer.active && state.fieldK > 0.001) {
          const dx = pointer.x - wx;
          const dy = pointer.y - wy;
          fieldProx = Math.exp(-(dx * dx + dy * dy) / (320 * 320)) * state.fieldK;
        }
        flare[i] = Math.max(flare[i] * Math.exp(-3 * dt), 0.032 * fieldProx);

        let rippleAber = 0;
        for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
          const rp = ripples[rIdx];
          const age = T - rp.start;
          const band = (Math.hypot(wx - rp.x, wy - rp.y) - age * 900) / 140;
          rippleAber += 0.016 * Math.exp(-band * band) * (1 - age / 1.8);
        }

        c.mesh.position.set(ux, uy, 0);
        c.mesh.rotation.set(0, 0, -state.spin);
        const quadMargin = isAppsMode ? 1 + 2 * (0.22 + 0.09) : 1;
        const keepScale = isAppsMode ? 0.7 + 0.3 * keepAlpha : 1;
        c.mesh.scale.set(cardW * quadMargin * keepScale, sz * quadMargin * keepScale, 1);
        c.mesh.renderOrder = 10 + Math.round(100 * u) + Math.round(500 * pin);

        const birthFade = clamp01(u / 0.15);
        let waveVis = 1;
        let waveFlare = 0;
        if (waveP < 1 || (flareP > 0 && flareP < 1)) {
          const rCard = layout.b * (layout.thetaBirth + u * (layout.exitTheta - layout.thetaBirth));
          if (waveP < 1) waveVis = clamp01((waveEase * layout.b * layout.exitTheta - rCard) / 220);
          if (flareP > 0 && flareP < 1) {
            const df = (rCard - flareEase * layout.b * layout.exitTheta) / 220;
            waveFlare = Math.exp(-df * df);
          }
        }

        const loadedTarget = texLoaded[c.slot.clip];
        texFade[i] += (loadedTarget - texFade[i]) * (1 - Math.exp(-3 * dt));
        const tFade = texFade[i];

        const uni = c.mat.uniforms;
        uni.uBg.value.set(curColors.bg.r, curColors.bg.g, curColors.bg.b);
        uni.uFrameCol.value.set(curColors.frame.r, curColors.frame.g, curColors.frame.b);

        const texAsp = texAspects[c.slot.clip];
        if (texAsp > asp) {
          uni.uRepeat.value.set(asp / texAsp, 1);
          uni.uOffset.value.set((1 - asp / texAsp) / 2, 0);
        } else {
          uni.uRepeat.value.set(1, texAsp / asp);
          uni.uOffset.value.set(0, (1 - texAsp / asp) / 2);
        }

        uni.uBlur.value = Math.max(
          blurMax * (1 - smoothstep(0, blurEnd, u)) * (1 - clear),
          (1 - tFade) * blurMax,
          (1 - waveVis) * blurMax,
          (1 - keepAlpha) * blurMax
        );
        uni.uTexA.value = tFade;
        uni.uAber.value = (baseAber + flare[i] + rippleAber + 0.2 * waveFlare) * (1 - clear);
        const rRatio = Math.min(2, rippleAber / 0.002);
        uni.uCurve.value = (curvePx + 22 * rRatio) * (1 - clear);
        uni.uMouse.value.set((pointer.x - wx) / Math.max(1, cardW), (pointer.y - wy) / Math.max(1, sz));
        uni.uWarp.value = mouseWarpPx * fieldProx * (1 - clear);
        uni.uSize.value.set(cardW, sz);

        const clickArr = uni.uClick.value as THREE.Vector4[];
        let pSlot = 0;
        for (let pIdx = 0; pIdx < punches.length && pSlot < 4; pIdx++) {
          const pn = punches[pIdx];
          if (pn.card !== i) continue;
          const ageFrac = (T - pn.start) / 0.75;
          if (ageFrac < 1) {
            clickArr[pSlot++].set(pn.u, pn.v, 0.85 * ageFrac * Math.max(cardW, sz), 20 * (1 - ageFrac));
          }
        }
        while (pSlot < 4) clickArr[pSlot++].w = 0;
        uni.uClickW.value = 0.14 * Math.max(cardW, sz);
        uni.uRadius.value = Math.min(10, 0.49 * sz);
        uni.uAlpha.value = birthFade * waveVis * keepAlpha;
        if (isAppsMode) {
          uni.uQuad.value = quadMargin;
          uni.uShadowTone.value = 1 + (0.55 - 1) * curColors.light;
        }
      }

      if (isAppsMode) {
        const tIdx = state.targetI;
        const clipIdx = tIdx >= 0 ? cards[tIdx].slot.clip : -1;
        const lbl = labelRef.current;
        if (clipIdx !== state.hoveredClip) {
          state.hoveredClip = clipIdx;
          if (heroEl) heroEl.style.cursor = clipIdx >= 0 ? "pointer" : "";
          if (lbl) {
            lbl.style.opacity = clipIdx >= 0 ? "1" : "0";
            if (clipIdx >= 0) lbl.textContent = items[clipIdx].label;
          }
        }
        if (lbl && tIdx >= 0) {
          const wx = cosS * posXY[2 * tIdx] - sinS * posXY[2 * tIdx + 1];
          const wy = sinS * posXY[2 * tIdx] + cosS * posXY[2 * tIdx + 1];
          const ly = (cardSize[tIdx] * boostScale) / 2 + 12 - wy;
          lbl.style.transform = `translate(calc(-50% + ${wx.toFixed(1)}px), ${ly.toFixed(1)}px)`;
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      heroEl?.removeEventListener("pointermove", onPointerMove);
      heroEl?.removeEventListener("pointerleave", onPointerLeave);
      heroEl?.removeEventListener("pointercancel", onPointerLeave);
      heroEl?.removeEventListener("pointerdown", onPointerDown);
      heroEl?.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      mqDark.removeEventListener("change", onThemeMedia);
      themeObs.disconnect();
      io.disconnect();
      if (heroEl) heroEl.style.cursor = "";
      armMeshes.forEach((m) => {
        m.geometry.dispose();
      });
      tickLines?.geometry.dispose();
      circLines?.geometry.dispose();
      planeGeom.dispose();
      ribbonMat.dispose();
      tickMat.dispose();
      circMat.dispose();
      cards.forEach((c) => c.mat.dispose());
      textures.forEach((t) => t.dispose());
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, [items, isAppsMode, router]);

  return (
    <div ref={containerRef} aria-hidden="true" className="absolute inset-0">
      {isAppsMode && (
        <p
          ref={labelRef}
          className="hud-label pointer-events-none absolute top-1/2 left-1/2 z-10 bg-invert-bg px-2 py-1 font-bold whitespace-nowrap text-invert-fg opacity-0"
        />
      )}
    </div>
  );
}
