"use client";

import { useEffect, useState } from "react";
import type { WikiTocItem } from "@/types/wiki";

function flattenTocIds(items: WikiTocItem[]): string[] {
  const ids: string[] = [];
  for (const item of items) {
    if (item.href.startsWith("#")) {
      ids.push(item.href.slice(1));
    }
    if (item.children.length > 0) {
      ids.push(...flattenTocIds(item.children));
    }
  }
  return ids;
}

function TocList({
  items,
  activeId,
  onSelect,
}: {
  items: WikiTocItem[];
  activeId: string;
  onSelect?: () => void;
}) {
  return (
    <ul>
      {items.map((item) => {
        const id = item.href.startsWith("#") ? item.href.slice(1) : "";
        const isCurrent = id === activeId;
        return (
          <li key={`${item.href}-${item.text}`}>
            <a
              href={item.href}
              aria-current={isCurrent ? "true" : undefined}
              onClick={onSelect}
            >
              <span>{item.text}</span>
            </a>
            {item.children.length > 0 && (
              <TocList items={item.children} activeId={activeId} onSelect={onSelect} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function WikiToc({ items }: { items: WikiTocItem[] }) {
  const [activeId, setActiveId] = useState<string>("_top");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;
    const ids = flattenTocIds(items);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-72px 0px -70% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  const findLabel = (list: WikiTocItem[]): string | null => {
    for (const item of list) {
      if (item.href === `#${activeId}`) return item.text;
      const nested = findLabel(item.children);
      if (nested) return nested;
    }
    return null;
  };
  const currentLabel = findLabel(items) || "Overview";

  return (
    <>
      <div className="right-sidebar-container">
        <div className="right-sidebar">
          <div className="right-sidebar-panel">
            <div className="sl-container">
              <nav aria-labelledby="starlight__on-this-page">
                <h2 id="starlight__on-this-page">On this page</h2>
                <TocList items={items} activeId={activeId} />
              </nav>
            </div>
          </div>
        </div>
      </div>

      <nav aria-labelledby="starlight__on-this-page--mobile" className="mobile-toc-nav lg:sl-hidden">
        <details
          className="mobile-toc-details"
          open={mobileOpen}
          onToggle={(e) => setMobileOpen((e.currentTarget as HTMLDetailsElement).open)}
        >
          <summary id="starlight__on-this-page--mobile" className="mobile-toc-summary sl-flex">
            <span className="mobile-toc-toggle sl-flex">
              <span>On this page</span>
              <svg
                aria-hidden="true"
                className="mobile-toc-caret sl-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="m14.83 11.29-4.24-4.24a1 1 0 1 0-1.42 1.41L12.71 12l-3.54 3.54a1 1 0 0 0 0 1.41 1 1 0 0 0 .71.29 1 1 0 0 0 .71-.29l4.24-4.24a1.002 1.002 0 0 0 0-1.42Z" />
              </svg>
            </span>
            <span className="mobile-toc-current">{currentLabel}</span>
          </summary>
          <div className="mobile-toc-dropdown">
            <TocList
              items={items}
              activeId={activeId}
              onSelect={() => setMobileOpen(false)}
            />
          </div>
        </details>
      </nav>
    </>
  );
}
