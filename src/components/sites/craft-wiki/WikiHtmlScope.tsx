"use client";

import { useEffect } from "react";
import "./craft-wiki.css";

export function WikiHtmlScope({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.wikiSite = "true";

    let saved: string | null = null;
    try {
      saved = localStorage.getItem("wiki-theme");
    } catch {}
    root.dataset.theme = saved === "light" ? "light" : "dark";

    return () => {
      delete root.dataset.wikiSite;
      delete root.dataset.hasSidebar;
      delete root.dataset.hasToc;
      delete root.dataset.wikiMotion;
      delete root.dataset.wikiThemeTransition;
      try {
        const siteTheme = localStorage.getItem("theme");
        if (siteTheme === "dark" || siteTheme === "light") {
          root.dataset.theme = siteTheme;
        } else {
          delete root.dataset.theme;
        }
      } catch {
        delete root.dataset.theme;
      }
    };
  }, []);

  return <>{children}</>;
}
