"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useLenisInstance } from "./LenisChoreoProvider";
import {
  DISPLAY_STRETCH,
  DISPLAY_WEIGHT,
  heroWordmark,
  WORDMARK_STRETCH,
  WORDMARK_WEIGHT,
} from "./heroWordmarkState";

interface SectionEntry {
  id: string;
  label: string;
  anchor: number;
  bottom: number;
  isHero: boolean;
}

interface LabelMetrics {
  adv: number[];
  cum: number[];
  total: number;
}

const LABEL_MAP: Record<string, string> = {
  hero: "ARTCRAFT",
  apps: "CRAFTING APPS",
  lineup: "LINEUP",
  principles: "PRINCIPLES",
  studio: "ARTCRAFT STUDIO",
  start: "GET STARTED",
  features: "FEATURES",
  ownership: "OWNERSHIP",
  "made-with": "MADE WITH",
  plans: "PLANS",
  credits: "CREDITS",
  highlights: "HIGHLIGHTS",
  gallery: "GALLERY",
  "get-it": "GET IT",
  family: "FAMILY",
};

const NAV_H = 48;
const RAIL_W = 60;
const EDGE_PAD = 28;
const HEADING_PX = 34;
const RIDING_PX = 20;
const QUEUE_PX = 16;
const TOP_PAD = 28;
const CURRENT_GAP = 26;
const QUEUE_SLOT = 20;
const QUEUE_PAD = 36;
const THRESHOLD_PCT = 25;
const FLIP_ZONE = 200;
const DETACH_ZONE = 240;
const HERO_LEAD = 100;
const HERO_ZONE = 320;
const STAGGER = 0.16;
const ARC_PX = 28;
const VEL_RADIUS = 180;
const VEL_MAX = 0.6;
const MAJOR_LEN = 20;
const MINOR_LEN = 10;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function ScrollRuler() {
  const pathname = usePathname();
  const { lenisRef } = useLenisInstance();
  const [mode, setMode] = useState<"full" | "static" | null>(null);
  const [sections, setSections] = useState<SectionEntry[]>([]);
  const [geom, setGeom] = useState({ docH: 0, vh: 0, vw: 0 });
  const [metrics, setMetrics] = useState<Record<string, LabelMetrics> | null>(null);

  const railRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const needleRef = useRef<HTMLDivElement | null>(null);
  const ghostRef = useRef<HTMLDivElement | null>(null);
  const ghostBarRef = useRef<HTMLDivElement | null>(null);
  const topPoolRef = useRef<HTMLDivElement | null>(null);
  const botPoolRef = useRef<HTMLDivElement | null>(null);
  const tickRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tickBarRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const digitColRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const wheelRefs = useRef<{ letters: (HTMLSpanElement | null)[]; hit: HTMLAnchorElement | null }[]>([]);

  const hoveredIdxRef = useRef(-1);
  const flashUntilRef = useRef<number[]>([]);
  const stateRef = useRef({
    vel: 0,
    lastY: 0,
    prevDigits: [-1, -1, -1],
    ghostActive: false,
    ghostY: 0,
    dragging: false,
    dragStartY: 0,
    dragMoved: 0,
    geom: { docH: 0, vh: 0, vw: 0 },
  });
  useEffect(() => {
    stateRef.current.geom = geom;
  }, [geom]);
  useEffect(() => {
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
    const mqPointer = window.matchMedia("(pointer: fine) and (hover: hover) and (min-width: 1024px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setMode(!isMobile && mqPointer.matches ? (mqMotion.matches ? "full" : "static") : null);
    update();
    mqPointer.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqPointer.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!mode) return;
    document.documentElement.dataset.ruler = mode === "full" ? "on" : "static";
    document.documentElement.dataset.rulerSide = "right";
    document.documentElement.style.setProperty("--ruler-rail", `${RAIL_W}px`);
    return () => {
      delete document.documentElement.dataset.ruler;
      delete document.documentElement.dataset.rulerSide;
      document.documentElement.style.removeProperty("--ruler-rail");
      for (const el of heroWordmark.els) {
        el.style.transform = "";
        el.style.fontWeight = "";
        el.style.fontStretch = "";
        el.style.color = "";
      }
    };
  }, [mode]);

  const measure = useCallback(() => {
    const docH = Math.max(1, document.documentElement.scrollHeight);
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    setGeom((prev) => (prev.docH === docH && prev.vh === vh && prev.vw === vw ? prev : { docH, vh, vw }));

    const els = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const mapped: SectionEntry[] = els.map((el, i) => {
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const bottom = top + rect.height;
      const id = el.id;
      const eyebrowP = el.querySelector<HTMLElement>("[data-draw-eyebrow] p");
      let label = LABEL_MAP[id];
      if (!label && eyebrowP) {
        const parts = eyebrowP.textContent?.split("/") ?? [];
        label = (parts[parts.length - 1] ?? id).trim().toUpperCase();
      }
      if (!label) label = id.replace(/-/g, " ").toUpperCase();
      return {
        id,
        label,
        anchor: top,
        bottom,
        isHero: i === 0 && id === "hero",
      };
    });
    setSections(mapped);
  }, []);

  useEffect(() => {
    if (!mode) return;
    const t = window.setTimeout(measure, 100);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [mode, pathname, measure]);

  // Measure glyph widths for each section label once fonts are ready
  useEffect(() => {
    if (mode !== "full" || !sections.length) return;
    let cancelled = false;
    const computeMetrics = () => {
      if (cancelled) return;
      const probe = document.createElement("div");
      probe.className = "font-display";
      probe.style.cssText =
        "position:fixed;top:-9999px;left:-9999px;font-size:100px;line-height:1;white-space:pre;visibility:hidden;pointer-events:none;";
      document.body.appendChild(probe);
      const map: Record<string, LabelMetrics> = {};
      for (const sec of sections) {
        probe.textContent = "";
        const adv = sec.label.split("").map((ch) => {
          const s = document.createElement("span");
          s.textContent = ch;
          probe.appendChild(s);
          return s.getBoundingClientRect().width / 100;
        });
        const cum: number[] = [];
        let acc = 0;
        for (const w of adv) {
          cum.push(acc);
          acc += w;
        }
        map[sec.label] = { adv, cum, total: acc };
      }
      probe.remove();
      setMetrics(map);
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(computeMetrics).catch(computeMetrics);
    } else {
      computeMetrics();
    }
    return () => {
      cancelled = true;
    };
  }, [mode, sections]);

  const ticks = useMemo(() => {
    if (!geom.docH) return [];
    const maxScroll = Math.max(1, geom.docH - geom.vh);
    const base = NAV_H + EDGE_PAD;
    const span = Math.max(100, geom.vh - base - EDGE_PAD);
    return Array.from({ length: 101 }, (_, pct) => {
      const r = pct / 100;
      const docY = r * maxScroll + base + r * (span - (span * 0)) * 0 + (r * (span - 0) - r * 0);
      void docY;
      return {
        pct,
        major: pct % 5 === 0,
        docY: r * maxScroll + base + r * (geom.vh - 2 * EDGE_PAD - NAV_H) * 0 + r * (span - span),
      };
    });
  }, [geom.docH, geom.vh]);

  // Intro cascade on tick marks
  useEffect(() => {
    if (mode !== "full" || !ticks.length) return;
    tickBarRefs.current.forEach((bar, i) => {
      if (!bar) return;
      const targetOp = i % 5 === 0 ? 0.78 : 0.38;
      gsap.fromTo(
        bar,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: targetOp, duration: 0.7, delay: i * 0.008, ease: "power3.out" }
      );
    });
  }, [mode, ticks.length]);

  // Main 60fps ruler + SectionWheel animation loop synced to GSAP ticker
  useEffect(() => {
    if (mode !== "full" || !metrics || !sections.length || !geom.docH) return;

    const hoverWeights = new Float32Array(sections.length);

    const onTick = (_time: number, deltaMs: number) => {
      const st = stateRef.current;
      const { docH, vh, vw } = geom;
      const dt = Math.min(deltaMs / 1000, 0.1) || 0.016;
      const y = window.scrollY;
      const maxScroll = Math.max(1, docH - vh);
      const ratio = clamp01(y / maxScroll);

      const base = NAV_H + EDGE_PAD;
      const span = Math.max(80, vh - base - EDGE_PAD);
      const needleY = base + ratio * span;
      const trackOffset = -y + ratio * span;

      const rawVel = (y - st.lastY) / dt;
      st.lastY = y;
      st.vel += (rawVel - st.vel) * (1 - Math.exp(-6 * dt));

      // Update ruler track & needle + velocity tick stretch wave
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(0, ${trackOffset.toFixed(2)}px, 0)`;
      }
      if (needleRef.current) {
        needleRef.current.style.top = `${needleY.toFixed(2)}px`;
      }

      const pctInt = Math.round(ratio * 100);
      railRef.current?.setAttribute("aria-valuenow", String(pctInt));
      const digits = String(pctInt).padStart(3, "0").split("").map(Number);
      for (let d = 0; d < 3; d++) {
        if (digits[d] !== st.prevDigits[d]) {
          st.prevDigits[d] = digits[d];
          const col = digitColRefs.current[d];
          if (col) col.style.transform = `translateY(${-digits[d] * 1.25}em)`;
        }
      }

      const velNorm = clamp01(Math.abs(st.vel) / 2400);
      for (let i = 0; i <= 100; i++) {
        const bar = tickBarRefs.current[i];
        if (!bar) continue;
        const tickDocY = (i / 100) * maxScroll + base;
        const dist = Math.abs(tickDocY - (y + base));
        const wave = velNorm * VEL_MAX * Math.exp(-(dist * dist) / (VEL_RADIUS * VEL_RADIUS));
        bar.style.transform = `scaleX(${(1 + wave).toFixed(3)})`;
      }

      if (ghostRef.current) {
        ghostRef.current.style.opacity = st.ghostActive ? "1" : "0";
        if (st.ghostActive) ghostRef.current.style.top = `${st.ghostY.toFixed(1)}px`;
      }

      // SectionWheel per-letter Bézier arc & rail-riding choreography
      const threshY = (THRESHOLD_PCT / 100) * vh;
      const topPileY = NAV_H + TOP_PAD;
      const botQueueY = vh - QUEUE_PAD;
      const rideScale = RIDING_PX / HEADING_PX;
      const queueScale = QUEUE_PX / HEADING_PX;
      const railCenterX = vw - RAIL_W / 2;

      const secStates = sections.map((sec) => {
        const m = sec.isHero && heroWordmark.ready ? heroWordmark.metrics : metrics[sec.label];
        const rideLen = (m?.total ?? 0) * HEADING_PX * rideScale;
        const v = sec.anchor - y + ratio * span;
        let flipP = 0;
        let detachP = 0;

        if (sec.isHero) {
          detachP = 1;
          const minBaseY = heroWordmark.ready ? Math.min(...heroWordmark.baseDocY) - 0.5 * heroWordmark.fontPx : 0;
          const startScroll = Math.max(0, minBaseY - NAV_H - HERO_LEAD);
          flipP = clamp01((y - startScroll) / HERO_ZONE);
        } else {
          flipP = clamp01((threshY + FLIP_ZONE - v) / FLIP_ZONE);
          if (sec.anchor - maxScroll > threshY) {
            const t = Math.min(sec.bottom - vh, maxScroll - 24);
            const spanEnd = Math.max(24, maxScroll - t);
            flipP = Math.max(flipP, clamp01((y - t) / spanEnd));
          }
        }
        return { v, rideLen, flipP, detachP, yq: botQueueY };
      });

      // Compute stacked bottom queue positions from bottom up
      let qCursor = 0;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].isHero) continue;
        const ss = secStates[i];
        ss.yq = botQueueY - QUEUE_SLOT * qCursor;
        ss.detachP = clamp01((ss.yq + DETACH_ZONE - (ss.v + ss.rideLen)) / DETACH_ZONE);
        qCursor += 1 - ss.detachP;
      }

      let flippedCount = 0;
      let partialFlip = 0;
      let maxTopPool = 0;
      let maxBotPool = 0;
      for (let i = 0; i < secStates.length; i++) {
        const ss = secStates[i];
        if (ss.flipP >= 1) flippedCount++;
        else if (ss.flipP > 0) partialFlip += ss.flipP;
        if (ss.flipP > maxTopPool) maxTopPool = ss.flipP;
        if (!sections[i].isHero) {
          const b = 1 - ss.detachP;
          if (b > maxBotPool) maxBotPool = b;
        }
      }
      if (topPoolRef.current) topPoolRef.current.style.opacity = String(maxTopPool);
      if (botPoolRef.current) botPoolRef.current.style.opacity = String(maxBotPool);

      const posHoriz = (m: LabelMetrics, idx: number, rowY: number, sc: number, alpha: number) => {
        const cx = (m.cum[idx] + m.adv[idx] / 2) * HEADING_PX * sc;
        const fromRight = RAIL_W + 6 + (m.total * HEADING_PX * sc - cx);
        return { x: vw - fromRight, y: rowY, rot: 0, scale: sc, alpha };
      };

      const posVertRail = (m: LabelMetrics, idx: number, railTopY: number) => ({
        x: railCenterX,
        y: railTopY + (m.total - m.cum[idx] - m.adv[idx] / 2) * HEADING_PX * rideScale,
        rot: -90,
        scale: rideScale,
        alpha: 0.35,
      });

      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        const useHero = sec.isHero && heroWordmark.ready;
        const m = useHero ? heroWordmark.metrics : metrics[sec.label];
        const refEntry = wheelRefs.current[i];
        if (!m || !refEntry || (sec.isHero && !useHero) || (sec.isHero && heroWordmark.forming)) continue;

        const { v, rideLen, flipP, detachP, yq } = secStates[i];
        const letterCount = m.adv.length;

        const heroFrom = (idx: number) => ({
          x: heroWordmark.baseX[idx],
          y: heroWordmark.baseDocY[idx] - y,
          rot: 0,
          scale: heroWordmark.fontPx / HEADING_PX,
          alpha: 1,
        });

        let progress = 1;
        let reverseOrder = false;
        let fromFn: (idx: number) => { x: number; y: number; rot: number; scale: number; alpha: number };
        let toFn: (idx: number) => { x: number; y: number; rot: number; scale: number; alpha: number };

        if (flipP > 0) {
          progress = flipP;
          reverseOrder = true;
          fromFn = useHero ? heroFrom : (idx) => posVertRail(m, idx, v);
          if (flipP >= 1) {
            const compress = i === flippedCount - 1 ? partialFlip : 1;
            const rowY = topPileY + i * QUEUE_SLOT + CURRENT_GAP * (1 - compress);
            const sc = 1 - (1 - queueScale) * compress;
            const al = 1 - (1 - 0.35) * compress;
            toFn = (idx) => posHoriz(m, idx, rowY, sc, al);
          } else {
            const rowY = topPileY + i * QUEUE_SLOT + CURRENT_GAP;
            toFn = (idx) => posHoriz(m, idx, rowY, 1, 1);
          }
        } else if (detachP < 1) {
          progress = detachP;
          reverseOrder = true;
          const topOfRail = yq - rideLen;
          fromFn = (idx) => posHoriz(m, idx, yq, queueScale, 0.35);
          toFn = (idx) => posVertRail(m, idx, topOfRail);
        } else {
          progress = 1;
          fromFn = useHero ? heroFrom : (idx) => posVertRail(m, idx, v);
          toFn = fromFn;
        }

        const spanFactor = 1 + (letterCount - 1) * STAGGER;
        const els = useHero ? heroWordmark.els : refEntry.letters;
        const heroScaleNorm = useHero ? HEADING_PX / heroWordmark.fontPx : 1;
        const hoverW = (hoverWeights[i] += ((hoveredIdxRef.current === i ? 1 : 0) - hoverWeights[i]) * (1 - Math.exp(-dt / 0.08)));
        const flashW = clamp01(((flashUntilRef.current[i] ?? 0) - performance.now()) / 350);

        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        let maxA = 0;

        for (let k = 0; k < letterCount; k++) {
          const el = els[k];
          if (!el) continue;
          const ord = reverseOrder ? letterCount - 1 - k : k;
          const localP = clamp01(progress * spanFactor - ord * STAGGER);
          const eased = easeInOutCubic(localP);
          const pA = fromFn(k);
          const pB = toFn(k);
          const midX = (pA.x + pB.x) / 2 - ARC_PX;
          const midY = (pA.y + pB.y) / 2;
          const inv = 1 - eased;
          const lx = inv * inv * pA.x + 2 * inv * eased * midX + eased * eased * pB.x;
          const ly = inv * inv * pA.y + 2 * inv * eased * midY + eased * eased * pB.y;
          const lRot = pA.rot + (pB.rot - pA.rot) * eased;
          const lSc = pA.scale + (pB.scale - pA.scale) * eased;
          const lAl = pA.alpha + (pB.alpha - pA.alpha) * eased;

          if (useHero) {
            const dx = lx - heroWordmark.baseX[k];
            const dy = ly - (heroWordmark.baseDocY[k] - y);
            el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${lRot.toFixed(1)}deg) scale(${(lSc * heroScaleNorm).toFixed(4)})`;
            const morphT = flipP > 0 ? eased : 0;
            el.style.fontWeight = String(Math.round(WORDMARK_WEIGHT - (WORDMARK_WEIGHT - DISPLAY_WEIGHT) * morphT));
            el.style.fontStretch = `${(WORDMARK_STRETCH - (WORDMARK_STRETCH - DISPLAY_STRETCH) * morphT).toFixed(1)}%`;
          } else {
            el.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${lRot.toFixed(1)}deg) scale(${lSc.toFixed(3)})`;
          }
          el.style.opacity = lAl > 0.01 ? "1" : "0";
          const mixA = lAl + (1 - lAl) * hoverW;
          const baseCol =
            mixA >= 0.995
              ? "var(--ink-strong)"
              : `color-mix(in srgb, var(--ink-strong) ${(100 * clamp01(mixA)).toFixed(1)}%, var(--bg))`;
          el.style.color =
            flashW > 0.01 ? `color-mix(in srgb, var(--accent-ink) ${(70 * flashW).toFixed(0)}%, ${baseCol})` : baseCol;

          if (lAl > maxA) maxA = lAl;
          const hw = (m.adv[k] * HEADING_PX * lSc) / 2 + 2;
          const hh = (HEADING_PX * lSc) / 2 + 2;
          const isVert = Math.abs(lRot) > 45;
          const rx = isVert ? hh : hw;
          const ry = isVert ? hw : hh;
          if (lx - rx < minX) minX = lx - rx;
          if (lx + rx > maxX) maxX = lx + rx;
          if (ly - ry < minY) minY = ly - ry;
          if (ly + ry > maxY) maxY = ly + ry;
        }

        if (refEntry.hit && Number.isFinite(minX)) {
          refEntry.hit.style.left = `${(minX - 2).toFixed(1)}px`;
          refEntry.hit.style.top = `${(minY - 2).toFixed(1)}px`;
          refEntry.hit.style.width = `${(maxX - minX + 4).toFixed(1)}px`;
          refEntry.hit.style.height = `${(maxY - minY + 4).toFixed(1)}px`;
          refEntry.hit.style.pointerEvents = maxA > 0.05 && (!sec.isHero || flipP > 0.05) ? "auto" : "none";
        }
      }
    };

    gsap.ticker.add(onTick);
    return () => {
      gsap.ticker.remove(onTick);
    };
  }, [mode, metrics, sections, geom]);
  const jumpToSection = useCallback((sec: SectionEntry, idx: number) => {
    flashUntilRef.current[idx] = performance.now() + 350;
    const el = document.getElementById(sec.id);
    const targetY = sec.isHero
      ? 0
      : el
      ? el.getBoundingClientRect().top + window.scrollY - NAV_H
      : sec.anchor - NAV_H;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.25, easing: easeOutExpo });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, [lenisRef]);

  if (!mode) return null;

  const base = NAV_H + EDGE_PAD;
  const span = Math.max(80, geom.vh - base - EDGE_PAD);

  const scrollToClientY = (clientY: number, isDrag = false) => {
    const ratio = clamp01((clientY - base) / span);
    const targetY = ratio * Math.max(1, geom.docH - geom.vh);
    if (lenisRef.current) {
      if (isDrag) {
        lenisRef.current.scrollTo(targetY, { lerp: 0.35 });
      } else {
        const dist = Math.abs(targetY - window.scrollY);
        const dur = 1.25 * (0.4 + 0.6 * Math.min(1, dist / (2.5 * Math.max(1, geom.vh))));
        lenisRef.current.scrollTo(targetY, { duration: dur, easing: easeOutExpo });
      }
    } else {
      window.scrollTo({ top: targetY });
    }
  };


  if (mode === "static") {
    return (
      <nav aria-label="Sections" className="fixed z-40" style={{ right: RAIL_W, bottom: QUEUE_PAD, textAlign: "right" }}>
        <ul className="relative flex flex-col gap-1.5">
          {sections.map((sec, idx) => (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpToSection(sec, idx);
                }}
                className="font-display text-lg text-ink hover:text-ink-strong"
              >
                {sec.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  const maxScroll = Math.max(1, geom.docH - geom.vh);
  const topPoolH = NAV_H + TOP_PAD + Math.max(0, sections.length - 1) * QUEUE_SLOT + CURRENT_GAP + HEADING_PX + 40;
  const botPoolH = QUEUE_PAD + sections.length * QUEUE_SLOT + 40;
  const poolMask = (cornerY: string) =>
    `radial-gradient(100% 100% at 100% ${cornerY}, black 38%, rgba(0,0,0,0.82) 56%, rgba(0,0,0,0.48) 72%, rgba(0,0,0,0.2) 86%, rgba(0,0,0,0.05) 94%, transparent 97%)`;

  return (
    <>
      <div
        ref={railRef}
        role="scrollbar"
        aria-controls="main"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        aria-label="Page position"
        className="fixed inset-y-0 right-0 z-40 cursor-crosshair overflow-hidden select-none"
        style={{ width: RAIL_W }}
        onPointerDown={(e) => {
          e.preventDefault();
          const st = stateRef.current;
          st.dragStartY = e.clientY;
          st.dragMoved = 0;
          st.dragging = true;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const st = stateRef.current;
          const clampedY = Math.max(base, Math.min(base + span, e.clientY));
          st.ghostActive = true;
          st.ghostY = clampedY;
          if (st.dragging) {
            st.dragMoved = Math.max(st.dragMoved, Math.abs(e.clientY - st.dragStartY));
            scrollToClientY(clampedY, true);
          }
        }}
        onPointerUp={(e) => {
          const st = stateRef.current;
          if (!st.dragging) return;
          st.dragging = false;
          if (st.dragMoved < 4) scrollToClientY(e.clientY, false);
          if (ghostBarRef.current) {
            gsap.fromTo(ghostBarRef.current, { opacity: 1 }, { opacity: 0.35, duration: 0.45 });
          }
        }}
        onPointerCancel={() => {
          stateRef.current.dragging = false;
        }}
        onPointerLeave={() => {
          stateRef.current.ghostActive = false;
          stateRef.current.dragging = false;
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backdropFilter: "blur(9px)",
            WebkitBackdropFilter: "blur(9px)",
            backgroundColor: "color-mix(in srgb, var(--bg) 55%, transparent)",
            maskImage: "linear-gradient(to left, black 40%, rgba(0,0,0,0.53) 65%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to left, black 40%, rgba(0,0,0,0.53) 65%, transparent 100%)",
          }}
        />

        <div ref={trackRef} aria-hidden="true" className="absolute inset-x-0 top-0" style={{ height: geom.docH }}>
          {ticks.map((t, i) => (
            <div
              key={t.pct}
              ref={(el) => {
                tickRowRefs.current[i] = el;
              }}
              className="absolute inset-x-0"
              style={{ top: (t.pct / 100) * maxScroll + base, height: 0 }}
            >
              <span
                ref={(el) => {
                  tickBarRefs.current[i] = el;
                }}
                className="absolute right-0 block bg-ink"
                style={{
                  top: 0,
                  width: t.major ? MAJOR_LEN : MINOR_LEN,
                  height: 1,
                  opacity: t.major ? 0.78 : 0.38,
                  transformOrigin: "right center",
                }}
              />
              {t.major && (
                <span
                  className="absolute -translate-y-1/2 font-mono text-ink"
                  style={{ right: MAJOR_LEN + 4, top: 0, fontSize: 9, letterSpacing: "0.08em", opacity: 0.5 }}
                >
                  {t.pct}
                </span>
              )}
            </div>
          ))}
        </div>

        <div ref={needleRef} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0" style={{ height: 0 }}>
          <span
            className="absolute inset-x-0 block bg-accent"
            style={{ top: 0, height: 1, boxShadow: "0 0 6px var(--accent)" }}
          />
          <span
            className="absolute right-[4px] whitespace-nowrap font-mono text-accent-ink"
            style={{ top: 4, fontSize: 9, letterSpacing: "0.08em" }}
          >
            <span className="ruler-digits">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  ref={(el) => {
                    digitColRefs.current[d] = el;
                  }}
                  className="ruler-digit-col"
                >
                  {"0123456789".split("").map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </span>
              ))}
            </span>
            <span style={{ marginLeft: 2 }}>%</span>
          </span>
        </div>
      </div>

      <div
        ref={ghostRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 z-40"
        style={{ width: RAIL_W, height: 0, opacity: 0, top: 0 }}
      >
        <div
          ref={ghostBarRef}
          className="absolute right-0 block bg-ink"
          style={{ top: -1.5, width: RAIL_W, height: 3, opacity: 0.35 }}
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[39]">
        <div
          ref={topPoolRef}
          className="absolute top-0 right-0"
          style={{
            width: 540,
            height: topPoolH,
            opacity: 0,
            backdropFilter: "blur(9px)",
            WebkitBackdropFilter: "blur(9px)",
            backgroundColor: "color-mix(in srgb, var(--bg) 82%, transparent)",
            maskImage: poolMask("0%"),
            WebkitMaskImage: poolMask("0%"),
          }}
        />
        <div
          ref={botPoolRef}
          className="absolute right-0 bottom-0"
          style={{
            width: 540,
            height: botPoolH,
            opacity: 0,
            backdropFilter: "blur(9px)",
            WebkitBackdropFilter: "blur(9px)",
            backgroundColor: "color-mix(in srgb, var(--bg) 82%, transparent)",
            maskImage: poolMask("100%"),
            WebkitMaskImage: poolMask("100%"),
          }}
        />
      </div>

      {sections.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-40">
          {sections.map((sec, idx) => {
            const slot = (wheelRefs.current[idx] ??= { letters: [], hit: null });
            return (
              <Fragment key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  ref={(el) => {
                    slot.hit = el;
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    jumpToSection(sec, idx);
                  }}
                  onPointerEnter={() => {
                    hoveredIdxRef.current = idx;
                  }}
                  onPointerLeave={() => {
                    if (hoveredIdxRef.current === idx) hoveredIdxRef.current = -1;
                  }}
                  aria-label={`Jump to ${sec.label}`}
                  className="pointer-events-auto absolute cursor-pointer"
                />
                {!sec.isHero &&
                  sec.label.split("").map((ch, k) => (
                    <span
                      key={k}
                      ref={(el) => {
                        slot.letters[k] = el;
                      }}
                      aria-hidden="true"
                      className="font-display absolute top-0 left-0 whitespace-pre text-ink-strong"
                      style={{
                        fontSize: HEADING_PX,
                        lineHeight: 1,
                        opacity: 0,
                        willChange: "transform, opacity",
                        textShadow: "0 0 4px var(--bg), 0 0 10px var(--bg)",
                      }}
                    >
                      {ch}
                    </span>
                  ))}
              </Fragment>
            );
          })}
        </div>
      )}
    </>
  );
}
