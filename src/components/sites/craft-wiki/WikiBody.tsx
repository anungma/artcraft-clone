"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { WikiPageData } from "@/types/wiki";
import { WikiFooter } from "./WikiFooter";

export function WikiBody({ page }: { page: WikiPageData }) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const rootEl = containerRef.current;
    if (!rootEl) return;

    // 1. Scroll-reveal animations on .wiki-home
    const revealSelector =
      ".wiki-hero-copy, .wiki-app-showcase, .wiki-section-heading, .app-category-heading, .app-tile, .wiki-thirdparty-intro";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(rootEl.querySelectorAll<HTMLElement>(revealSelector));
    let observer: IntersectionObserver | null = null;

    if (page.isHome && targets.length > 0) {
      if (reduced || !("IntersectionObserver" in window)) {
        targets.forEach((el) => el.classList.add("wiki-revealed"));
      } else {
        targets.forEach((el) => {
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
          const delay = el.classList.contains("app-tile")
            ? Math.min(Math.max(siblings.indexOf(el), 0), 3) * 60
            : 0;
          el.style.setProperty("--wiki-reveal-delay", `${delay}ms`);
        });

        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                observer?.unobserve(entry.target);
                entry.target.classList.add("wiki-revealed");
              }
            }
          },
          { rootMargin: "0px 0px 40px 0px", threshold: 0.05 }
        );
        targets.forEach((el) => observer?.observe(el));
      }
    }

    // 2. Event delegation for Expressive Code copy buttons & internal Next.js links
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target) return;

      const copyBtn = target.closest<HTMLButtonElement>(".expressive-code .copy button");
      if (copyBtn) {
        const rawCode = copyBtn.getAttribute("data-code") || "";
        const text = rawCode
          ? rawCode.replace(/\u007f/g, "\n")
          : copyBtn.closest("figure")?.querySelector("pre")?.textContent || "";
        navigator.clipboard?.writeText(text).catch(() => {});

        const liveRegion = copyBtn.parentElement?.querySelector<HTMLElement>("[aria-live]");
        if (liveRegion) {
          const label = copyBtn.getAttribute("data-copied") || "Copied!";
          liveRegion.innerHTML = `<div class="feedback show">${label}</div>`;
          window.setTimeout(() => {
            liveRegion.innerHTML = "";
          }, 1500);
        }
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0 ||
        anchor.target === "_blank"
      ) {
        return;
      }

      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("/")) {
        e.preventDefault();
        router.push(href);
      }
    };

    rootEl.addEventListener("click", onClick);
    return () => {
      observer?.disconnect();
      rootEl.removeEventListener("click", onClick);
    };
  }, [page.isHome, page.key, router]);

  if (page.isEdit) {
    return (
      <div ref={containerRef} className="wiki-edit-page">
        <main dangerouslySetInnerHTML={{ __html: page.contentHtml }} />
      </div>
    );
  }

  const hasHeading = page.headingHtml.trim().length > 0;

  return (
    <div ref={containerRef}>
      <div className="content-panel">
        <div
          className="sl-container"
          dangerouslySetInnerHTML={hasHeading ? { __html: page.headingHtml } : undefined}
        />
      </div>

      <div className="content-panel">
        <div className="sl-container">
          <div
            className="sl-markdown-content"
            dangerouslySetInnerHTML={{ __html: page.contentHtml }}
          />

          <footer className="sl-flex wiki-doc-footer">
            <div className="meta sl-flex" />
            <div className="pagination-links print:hidden" dir="ltr">
              {page.pagination.prev && (
                <Link href={page.pagination.prev.href} rel="prev">
                  <svg
                    aria-hidden="true"
                    className="sl-icon"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ "--sl-icon-size": "1.5rem" } as React.CSSProperties}
                  >
                    <path d="M17 11H9.41l3.3-3.29a1.004 1.004 0 1 0-1.42-1.42l-5 5a1 1 0 0 0-.21.33 1 1 0 0 0 0 .76 1 1 0 0 0 .21.33l5 5a1.002 1.002 0 0 0 1.639-.325 1 1 0 0 0-.219-1.095L9.41 13H17a1 1 0 0 0 0-2Z" />
                  </svg>
                  <span>
                    Previous
                    <br />
                    <span className="link-title">{page.pagination.prev.title}</span>
                  </span>
                </Link>
              )}

              {page.pagination.next && (
                <Link href={page.pagination.next.href} rel="next">
                  <svg
                    aria-hidden="true"
                    className="sl-icon"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ "--sl-icon-size": "1.5rem" } as React.CSSProperties}
                  >
                    <path d="M17.92 11.62a1.001 1.001 0 0 0-.21-.33l-5-5a1.003 1.003 0 1 0-1.42 1.42l3.3 3.29H7a1 1 0 0 0 0 2h7.59l-3.3 3.29a1.002 1.002 0 0 0 .325 1.639 1 1 0 0 0 1.095-.219l5-5a1 1 0 0 0 .21-.33 1 1 0 0 0 0-.76Z" />
                  </svg>
                  <span>
                    Next
                    <br />
                    <span className="link-title">{page.pagination.next.title}</span>
                  </span>
                </Link>
              )}
            </div>
          </footer>

          <WikiFooter isHome={page.isHome} />
        </div>
      </div>
    </div>
  );
}
