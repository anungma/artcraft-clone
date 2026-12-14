"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { WikiPageData, WikiSidebarData } from "@/types/wiki";
import { WikiHeader } from "./WikiHeader";
import { WikiSidebar } from "./WikiSidebar";
import { WikiToc } from "./WikiToc";
import { WikiBody } from "./WikiBody";

let hasEnteredWiki = false;

export function WikiLayout({
  page,
  sidebar,
}: {
  page: WikiPageData;
  sidebar: WikiSidebarData;
}) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentPath = (pathname || "/wiki").replace(/\/+$/, "") || "/wiki";

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.wikiSite = "true";

    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("wiki-theme");
      } catch {}
      const resolved: "dark" | "light" = saved === "light" ? "light" : "dark";
      root.dataset.theme = resolved;
      setTheme(resolved);
    });

    if (!page.isEdit) {
      root.dataset.hasSidebar = "";
      if (page.toc.length > 0) {
        root.dataset.hasToc = "";
      } else {
        delete root.dataset.hasToc;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        root.dataset.wikiMotion = hasEnteredWiki ? "navigation" : "active";
        hasEnteredWiki = true;
      } else {
        delete root.dataset.wikiMotion;
      }
    } else {
      delete root.dataset.hasSidebar;
      delete root.dataset.hasToc;
      delete root.dataset.wikiMotion;
    }

    return () => {
      active = false;
    };
  }, [page.isEdit, page.toc.length]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setMobileOpen(false);
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  const handleToggleTheme = () => {
    const root = document.documentElement;
    const nextTheme: "dark" | "light" = theme === "light" ? "dark" : "light";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTheme = () => {
      root.dataset.theme = nextTheme;
      try {
        localStorage.setItem("wiki-theme", nextTheme);
      } catch {}
      setTheme(nextTheme);
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (reduced || !docWithVT.startViewTransition) {
      applyTheme();
      return;
    }

    root.dataset.wikiThemeTransition = "";
    const vt = docWithVT.startViewTransition(applyTheme);
    vt.finished.then(
      () => {
        delete root.dataset.wikiThemeTransition;
      },
      () => {
        delete root.dataset.wikiThemeTransition;
      }
    );
  };

  if (page.isEdit) {
    return <WikiBody page={page} />;
  }

  return (
    <div className="wiki-shell">
      <div className="page sl-flex">
        <a href="#_top" className="sl-skiplink">
          Skip to content
        </a>

        <WikiHeader theme={theme} onToggleTheme={handleToggleTheme} />

        <WikiSidebar
          sidebar={sidebar}
          currentPath={currentPath}
          isHome={page.isHome}
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
          onToggleMobile={() => setMobileOpen((prev) => !prev)}
        />

        <div className="main-frame">
          <div className="lg:sl-flex">
            {page.toc.length > 0 && <WikiToc items={page.toc} />}

            <div className="main-pane">
              <main data-pagefind-body={!page.isHome ? "" : undefined} lang="en" dir="ltr">
                <WikiBody page={page} />
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
