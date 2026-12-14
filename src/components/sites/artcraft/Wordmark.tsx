"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArtCraftMarkSvg } from "./Icons";
import { heroWordmark, WORDMARK_STRETCH, WORDMARK_WEIGHT } from "./heroWordmarkState";

const LOGO_RATIO = 116.34 / 97.5;
const LOGO_CAP = 0.7;
const LOGO_PAD = 0.05;
const LOGO_LIFT = -0.006;
const BLADE_TUCK = 0.14;
const WORD_AT = 0.35;
const WORD_DUR = 0.85;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export function Wordmark({
  text = "ARTCRAFT",
  fontSize = "min(17.8cqw, 11.4vw)",
}: {
  text?: string;
  fontSize?: string;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [computedPx, setComputedPx] = useState(0);

  // Compute exact font size inside container
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    let cancelled = false;

    const measurePx = () => {
      if (cancelled) return;
      const probe = document.createElement("span");
      probe.style.cssText =
        "position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre;font-size:100px;line-height:1;";
      probe.style.fontFamily = "var(--font-archivo), system-ui, sans-serif";
      probe.style.fontWeight = String(WORDMARK_WEIGHT);
      probe.style.fontStretch = `${WORDMARK_STRETCH}%`;
      probe.textContent = text.slice(1);
      document.body.appendChild(probe);
      const restWidth = probe.getBoundingClientRect().width;
      probe.remove();

      const avail = wrap.clientWidth;
      if (restWidth > 0 && avail > 0) {
        const px = Math.round((avail / (restWidth / 100 + LOGO_CAP * LOGO_RATIO + LOGO_PAD)) * 10) / 10;
        setComputedPx(px);
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(measurePx).catch(measurePx);
    } else {
      measurePx();
    }
    const ro = new ResizeObserver(measurePx);
    ro.observe(wrap);
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [text]);

  // Register heroWordmark letter geometries for ScrollRuler flight
  useEffect(() => {
    if (!computedPx) return;
    const els = lettersRef.current.filter((el): el is HTMLSpanElement => Boolean(el));
    if (els.length !== text.length) return;

    const register = () => {
      for (const el of els) {
        el.style.transform = "";
        el.style.fontWeight = "";
        el.style.fontStretch = "";
        el.style.width = "";
      }
      const rects = els.map((el) => el.getBoundingClientRect());
      els.forEach((el, i) => {
        el.style.width = `${rects[i].width}px`;
      });
      heroWordmark.els = els;
      heroWordmark.baseX = rects.map((r) => r.left + r.width / 2);
      heroWordmark.baseDocY = rects.map((r) => r.top + r.height / 2 + window.scrollY);
      const adv = rects.map((r) => r.width / computedPx);
      const cum: number[] = [];
      let total = 0;
      for (const w of adv) {
        cum.push(total);
        total += w;
      }
      heroWordmark.metrics = { adv, cum, total };
      heroWordmark.fontPx = computedPx;
      heroWordmark.ready = true;
    };

    register();
    window.addEventListener("resize", register);
    return () => {
      window.removeEventListener("resize", register);
      heroWordmark.ready = false;
      heroWordmark.els = [];
    };
  }, [computedPx, text]);

  // Exact A-blade reveal + clipPath wipe intro animation
  useEffect(() => {
    if (!computedPx) return;
    const els = lettersRef.current.filter((el): el is HTMLSpanElement => Boolean(el));
    if (els.length !== text.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const el of els) {
        el.style.opacity = "1";
        el.style.transform = "";
        el.style.clipPath = "";
      }
      heroWordmark.forming = false;
      return;
    }

    heroWordmark.forming = true;
    for (const el of els) el.style.opacity = "0";
    const startMs = performance.now();

    const tick = () => {
      if (!heroWordmark.ready) return;
      const s = (performance.now() - startMs) / 1000;
      const baseX = heroWordmark.baseX;
      const adv = heroWordmark.metrics.adv;
      const px = heroWordmark.fontPx;
      const n = els.length;

      const leftEdge = baseX[0] - (adv[0] * px) / 2;
      const rightEdge = baseX[n - 1] + (adv[n - 1] * px) / 2;

      const tRaw = clamp01((s - WORD_AT) / Math.max(0.1, WORD_DUR));
      const m = tRaw < 0.5 ? 4 * tRaw * tRaw * tRaw : 1 - Math.pow(-2 * tRaw + 2, 3) / 2;
      const aCenter = baseX[0] + ((leftEdge + rightEdge) / 2 - baseX[0]) * (1 - m);

      els[0].style.transform = `translate3d(${(aCenter - baseX[0]).toFixed(1)}px, 0, 0)`;
      els[0].style.opacity = String(clamp01(s / 0.3));

      const bladeRight = aCenter + (adv[0] * px) / 2;
      const tuckSpan = -(baseX[n - 1] + (adv[n - 1] * px) / 2 - (baseX[0] + (adv[0] * px) / 2)) - BLADE_TUCK * px;
      const wEase = 1 - Math.pow(1 - tRaw, 3);
      const slideX = tuckSpan * (1 - wEase);

      for (let i = 1; i < n; i++) {
        const curCenter = baseX[i] + slideX;
        els[i].style.transform = `translate3d(${slideX.toFixed(1)}px, 0, 0)`;
        els[i].style.opacity = "1";
        const clipLeft = bladeRight - (curCenter - (adv[i] * px) / 2);
        els[i].style.clipPath = clipLeft > 0.5 ? `inset(-20% 0 -20% ${clipLeft.toFixed(1)}px)` : "";
      }

      if (tRaw >= 1 && s > 0.35) {
        for (const el of els) {
          el.style.transform = "";
          el.style.opacity = "1";
          el.style.clipPath = "";
        }
        heroWordmark.forming = false;
        gsap.ticker.remove(tick);
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      heroWordmark.forming = false;
      for (const el of els) {
        el.style.transform = "";
        el.style.opacity = "";
        el.style.clipPath = "";
      }
    };
  }, [computedPx, text]);

  return (
    <div ref={wrapRef} className="pointer-events-none relative z-40 w-full" style={{ containerType: "inline-size" }}>
      <div
        aria-hidden="true"
        className="absolute -inset-x-[6%] -inset-y-[34%]"
        style={{
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          maskImage: "radial-gradient(closest-side, black 45%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(closest-side, black 45%, transparent 100%)",
        }}
      />
      <div
        role="img"
        aria-label={text}
        className="relative whitespace-pre text-ink-strong"
        style={{
          fontFamily: "var(--font-archivo), system-ui, sans-serif",
          fontWeight: WORDMARK_WEIGHT,
          fontStretch: `${WORDMARK_STRETCH}%`,
          fontSize: computedPx ? `${computedPx}px` : fontSize,
          lineHeight: 1,
        }}
      >
        {text.split("").map((ch, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            ref={(el) => {
              lettersRef.current[idx] = el;
            }}
            className="wm-letter inline-block text-center"
            style={{
              ...(idx === 0 ? { paddingRight: `${LOGO_PAD}em` } : {}),
              willChange: "transform, opacity",
              textShadow:
                "0 0 0.6vw color-mix(in srgb, var(--bg) 92%, transparent), 0 0.25vw 2.4vw color-mix(in srgb, var(--bg) 78%, transparent), 0 0.4vw 5vw color-mix(in srgb, var(--bg) 55%, transparent)",
            }}
          >
            {idx === 0 ? (
              <ArtCraftMarkSvg
                style={{
                  display: "inline-block",
                  width: `${LOGO_CAP * LOGO_RATIO}em`,
                  height: `${LOGO_CAP}em`,
                  verticalAlign: `${LOGO_LIFT}em`,
                  filter:
                    "drop-shadow(0 0 0.3vw color-mix(in srgb, var(--bg) 85%, transparent)) drop-shadow(0 0.2vw 1.6vw color-mix(in srgb, var(--bg) 60%, transparent))",
                }}
              />
            ) : (
              ch
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
