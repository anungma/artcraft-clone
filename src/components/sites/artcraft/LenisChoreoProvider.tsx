"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface LenisContextValue {
  lenisRef: React.RefObject<Lenis | null>;
}

const LenisContext = createContext<LenisContextValue>({
  lenisRef: { current: null },
});

export function useLenisInstance() {
  return useContext(LenisContext);
}

export function LenisChoreoProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      autoRaf: false,
    });
    lenisRef.current = lenis;
    document.documentElement.classList.add("lenis");

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis");
    };
  }, []);

  useEffect(() => {
    // Scroll to top on route change unless hash is present
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const fromVars = { autoAlpha: 0, y: 28, filter: "blur(8px)" };
      const toVars = {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "power3.out",
        overwrite: true as const,
        clearProps: "all",
      };

      gsap.utils.toArray<HTMLElement>("[data-choreo]").forEach((el) => {
        const rule = el.querySelector<HTMLElement>("[data-draw-rule]");
        const ticks = el.querySelectorAll<HTMLElement>("[data-draw-tick]");
        const eyebrow = el.querySelector<HTMLElement>("[data-draw-eyebrow]");

        if (rule) gsap.set(rule, { scaleX: 0 });
        if (ticks.length) gsap.set(ticks, { scale: 0, opacity: 0 });
        if (eyebrow) gsap.set(eyebrow, fromVars);

        ScrollTrigger.create({
          trigger: el,
          start: "top 88%",
          once: true,
          onEnter: () => {
            const tl = gsap.timeline();
            if (rule) tl.to(rule, { scaleX: 1, duration: 0.7, ease: "power2.out", clearProps: "all" }, 0);
            if (eyebrow) tl.to(eyebrow, { ...toVars }, 0.15);
            if (ticks.length)
              tl.to(ticks, { scale: 1, opacity: 1, duration: 0.35, ease: "power3.out", stagger: 0.06, clearProps: "all" }, 0.35);
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-reveal-group] [data-reveal])").forEach((el) => {
        if (el.closest("#hero")) return;
        gsap.set(el, fromVars);
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => gsap.to(el, toVars),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
        const items = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]"));
        if (!items.length) return;
        gsap.set(items, fromVars);

        if (group.closest("#hero")) {
          gsap.to(items, { ...toVars, stagger: 0.08, delay: 0.85 });
          return;
        }

        const rect = group.getBoundingClientRect();
        items.forEach((item) => {
          const delay = rect.width > 0 ? ((item.getBoundingClientRect().left - rect.left) / rect.width) * 0.18 : 0;
          ScrollTrigger.create({
            trigger: item,
            start: "top 88%",
            once: true,
            onEnter: () => gsap.to(item, { ...toVars, delay }),
          });
        });
      });

      ScrollTrigger.refresh();
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [pathname]);

  return <LenisContext.Provider value={{ lenisRef }}>{children}</LenisContext.Provider>;
}
