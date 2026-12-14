"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { WikiSidebarApp, WikiSidebarData, WikiSidebarNode } from "@/types/wiki";

function nodeContainsHref(node: WikiSidebarNode, currentPath: string): boolean {
  if (node.href && node.href === currentPath) return true;
  if (node.children) {
    return node.children.some((c) => nodeContainsHref(c, currentPath));
  }
  return false;
}

function appContainsHref(app: WikiSidebarApp, currentPath: string): boolean {
  return app.items.some((item) => nodeContainsHref(item, currentPath));
}

function SidebarNodes({
  nodes,
  currentPath,
  onNavigate,
}: {
  nodes: WikiSidebarNode[];
  currentPath: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      {nodes.map((node, idx) => {
        if (node.type === "link") {
          const isCurrent = node.href === currentPath;
          return (
            <Link
              key={`${node.href || node.label}-${idx}`}
              href={node.href || "/wiki"}
              aria-current={isCurrent ? "page" : undefined}
              onClick={onNavigate}
            >
              <span>{node.label}</span>
            </Link>
          );
        }

        if (node.type === "parent") {
          const isCurrent = node.href === currentPath;
          const isOpen = nodeContainsHref(node, currentPath);
          return (
            <div key={`${node.href || node.label}-${idx}`} className="wiki-guide-parent">
              <Link
                href={node.href || "/wiki"}
                aria-current={isCurrent ? "page" : undefined}
                onClick={onNavigate}
              >
                <span>{node.label}</span>
              </Link>
              <details className="wiki-guide-group" open={isOpen}>
                <summary aria-label={`${node.label} pages`}>
                  <span aria-hidden="true" className="wiki-chevron" />
                </summary>
                <div className="wiki-guide-children">
                  {node.children && (
                    <SidebarNodes
                      nodes={node.children}
                      currentPath={currentPath}
                      onNavigate={onNavigate}
                    />
                  )}
                </div>
              </details>
            </div>
          );
        }

        const isSub = node.type === "subcategory";
        const isOpen = nodeContainsHref(node, currentPath);
        const isCurrent = Boolean(node.href && node.href === currentPath);
        return (
          <details
            key={`${node.label}-${idx}`}
            className={`wiki-guide-category${isSub ? " wiki-guide-subcategory" : ""}`}
            open={isOpen}
          >
            <summary>
              {node.href ? (
                <Link
                  className="wiki-guide-category-label"
                  href={node.href}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={onNavigate}
                >
                  <span>{node.label}</span>
                </Link>
              ) : (
                <span className="wiki-guide-category-label">{node.label}</span>
              )}
              {node.count && <span className="wiki-guide-category-count">{node.count}</span>}
              <span aria-hidden="true" className="wiki-chevron" />
            </summary>
            <div className="wiki-guide-category-pages">
              {node.children && (
                <SidebarNodes
                  nodes={node.children}
                  currentPath={currentPath}
                  onNavigate={onNavigate}
                />
              )}
            </div>
          </details>
        );
      })}
    </>
  );
}

function SidebarAppGroup({
  app,
  currentPath,
  forceOpen,
  onNavigate,
}: {
  app: WikiSidebarApp;
  currentPath: string;
  forceOpen: boolean;
  onNavigate?: () => void;
}) {
  const isOpen = forceOpen || appContainsHref(app, currentPath);

  return (
    <details className="wiki-app-group" data-name={app.name} open={isOpen}>
      <summary>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={app.icon} alt="" />
        <span>
          {app.titleParts.map((part, idx) =>
            part.accent ? (
              <span
                key={idx}
                className="wiki-app-accent"
                style={
                  {
                    "--app-ink-dark": part.dark || "#b9cbff",
                    "--app-ink-light": part.light || "#3156b3",
                  } as CSSProperties
                }
              >
                {part.text}
              </span>
            ) : (
              <span key={idx}>{part.text}</span>
            )
          )}
        </span>
        <span aria-hidden="true" className="wiki-chevron" />
      </summary>
      <div className="wiki-guide-links">
        <SidebarNodes nodes={app.items} currentPath={currentPath} onNavigate={onNavigate} />
      </div>
    </details>
  );
}

export function WikiSidebar({
  sidebar,
  currentPath,
  isHome,
  mobileOpen,
  onCloseMobile,
  onToggleMobile,
}: {
  sidebar: WikiSidebarData;
  currentPath: string;
  isHome: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleMobile: () => void;
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedQuery) return sidebar.sections;
    return sidebar.sections
      .map((sec) => ({
        ...sec,
        categories: sec.categories
          .map((cat) => ({
            ...cat,
            apps: cat.apps.filter(
              (app) =>
                app.name.toLowerCase().includes(normalizedQuery) ||
                app.label.toLowerCase().includes(normalizedQuery)
            ),
          }))
          .filter((cat) => cat.apps.length > 0),
      }))
      .filter((sec) => sec.categories.length > 0);
  }, [sidebar.sections, normalizedQuery]);

  const totalMatches = filteredSections.reduce(
    (sum, sec) => sum + sec.categories.reduce((cs, cat) => cs + cat.apps.length, 0),
    0
  );

  return (
    <nav aria-label="Main" className="sidebar">
      <button
        type="button"
        onClick={onToggleMobile}
        aria-expanded={mobileOpen}
        aria-controls="starlight__sidebar"
        className="sl-menu-button sl-flex md:sl-hidden print:hidden"
      >
        {mobileOpen ? (
          <svg
            aria-hidden="true"
            className="sl-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="m13.41 12 6.3-6.29a1.004 1.004 0 1 0-1.42-1.42L12 10.59l-6.29-6.3a1.004 1.004 0 0 0-1.42 1.42l6.3 6.29-6.3 6.29a1 1 0 0 0 0 1.42.998.998 0 0 0 1.42 0l6.29-6.3 6.29 6.3a.999.999 0 0 0 1.42 0 1 1 0 0 0 0-1.42L13.41 12Z" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            className="sl-icon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M3 8h18a1 1 0 1 0 0-2H3a1 1 0 0 0 0 2Zm18 8H3a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2Zm0-5H3a1 1 0 0 0 0 2h18a1 1 0 0 0 0-2Z" />
          </svg>
        )}
        <span className="sr-only">Menu</span>
      </button>

      <div
        id="starlight__sidebar"
        className="sidebar-pane"
        data-mobile-open={mobileOpen ? "true" : "false"}
      >
        <div className="sidebar-content sl-flex">
          <div className="wiki-sidebar-inner">
            <label className="wiki-search-label" htmlFor="wiki-app-search">
              Search apps
            </label>
            <input
              id="wiki-app-search"
              type="search"
              placeholder="Search apps..."
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Link
              className={`wiki-home-link${isHome ? " active" : ""}`}
              href="/wiki"
              onClick={onCloseMobile}
            >
              <span>All documentation</span>
            </Link>

            {filteredSections.map((section) => (
              <div key={section.label}>
                <p className="wiki-sidebar-label">{section.label}</p>
                {section.label === "OFFICIAL APPS" ? (
                  <div className="wiki-official-apps">
                    {section.categories.map((cat, cIdx) => (
                      <div key={cat.title || cIdx}>
                        {cat.title && <p className="wiki-sidebar-category">{cat.title}</p>}
                        <div className="wiki-app-list">
                          {cat.apps.map((app) => (
                            <SidebarAppGroup
                              key={app.name}
                              app={app}
                              currentPath={currentPath}
                              forceOpen={Boolean(normalizedQuery)}
                              onNavigate={onCloseMobile}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="wiki-app-list">
                    {section.categories.flatMap((cat) =>
                      cat.apps.map((app) => (
                        <SidebarAppGroup
                          key={app.name}
                          app={app}
                          currentPath={currentPath}
                          forceOpen={Boolean(normalizedQuery)}
                          onNavigate={onCloseMobile}
                        />
                      ))
                    )}
                  </div>
                )}
              </div>
            ))}

            {normalizedQuery && totalMatches === 0 && (
              <p id="wiki-no-results">No matching apps.</p>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
