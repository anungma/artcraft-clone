"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { DiscordIcon } from "./Icons";

export function SiteNav() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"studio" | "resources" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      const root = document.documentElement;
      const saved = localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") {
        root.dataset.theme = saved;
        setIsDark(saved === "dark");
      } else {
        delete root.dataset.theme;
        setIsDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setOpenMenu(null);
      setMobileOpen(false);
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  const toggleTheme = () => {
    const root = document.documentElement;
    root.classList.add("theme-anim");
    const nextDark = !isDark;
    const nextTheme = nextDark ? "dark" : "light";
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch {}
    setIsDark(nextDark);
    window.setTimeout(() => {
      root.classList.remove("theme-anim");
    }, 450);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const studioActive = isActive("/studio") || isActive("/download");
  const resourcesActive =
    isActive("/tutorials") || isActive("/news") || isActive("/faq") || isActive("/press-kit");

  return (
    <nav
      ref={navRef}
      id="site-nav"
      className="sticky top-0 left-0 z-50 w-full border-b border-line bg-bg/95 backdrop-blur-sm"
    >
      <div className="flex min-h-12 items-stretch justify-between">
        <div className="flex min-w-0 items-stretch">
          <Link className="flex items-center border-r border-line px-4 hover:opacity-70 sm:px-5" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="ArtCraft" className="themed-logo h-6 w-auto" src="/artcraft-icon.svg" />
          </Link>

          <nav aria-label="Main" className="hidden min-w-0 items-stretch lg:flex">
            <ul className="flex h-full flex-wrap items-stretch">
              <li className="flex items-stretch">
                <Link
                  aria-current={isActive("/") ? "page" : undefined}
                  className={`group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${
                    isActive("/") ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                  href="/"
                >
                  <span
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${
                      isActive("/") ? "bg-invert-bg text-invert-fg" : ""
                    }`}
                  >
                    Home
                  </span>
                </Link>
              </li>

              <li
                className="relative flex items-stretch"
                onMouseEnter={() => setOpenMenu("studio")}
                onMouseLeave={() => setOpenMenu((m) => (m === "studio" ? null : m))}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "studio"}
                  data-state={openMenu === "studio" ? "open" : "closed"}
                  onClick={() => setOpenMenu((m) => (m === "studio" ? null : "studio"))}
                  className={`group flex h-full cursor-pointer items-center px-2.5 hud-label whitespace-nowrap focus:outline-none ${
                    studioActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${
                      studioActive ? "bg-invert-bg text-invert-fg" : ""
                    }`}
                  >
                    Studio
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3 w-3 transition-transform duration-150 ${
                        openMenu === "studio" ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {openMenu === "studio" && (
                  <div className="absolute top-full left-0 border border-t-0 border-line bg-bg">
                    <ul className="flex min-w-[200px] flex-col">
                      <li>
                        <Link
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="/studio"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            Overview
                          </span>
                        </Link>
                      </li>
                      <li>
                        <a
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="https://app.getartcraft.com/create-image"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            Image
                          </span>
                        </a>
                      </li>
                      <li>
                        <a
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="https://app.getartcraft.com/create-video"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            Video
                          </span>
                        </a>
                      </li>
                      <li>
                        <Link
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="/download"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            Download
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </li>

              <li
                className="relative flex items-stretch"
                onMouseEnter={() => setOpenMenu("resources")}
                onMouseLeave={() => setOpenMenu((m) => (m === "resources" ? null : m))}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "resources"}
                  data-state={openMenu === "resources" ? "open" : "closed"}
                  onClick={() => setOpenMenu((m) => (m === "resources" ? null : "resources"))}
                  className={`group flex h-full cursor-pointer items-center px-2.5 hud-label whitespace-nowrap focus:outline-none ${
                    resourcesActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${
                      resourcesActive ? "bg-invert-bg text-invert-fg" : ""
                    }`}
                  >
                    Resources
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3 w-3 transition-transform duration-150 ${
                        openMenu === "resources" ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {openMenu === "resources" && (
                  <div className="absolute top-full left-0 border border-t-0 border-line bg-bg">
                    <ul className="flex min-w-[200px] flex-col">
                      <li>
                        <Link
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="/tutorials"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            Tutorials
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="/news"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            News
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="/faq"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            FAQ
                          </span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="group flex px-3 py-2.5 hud-label whitespace-nowrap text-muted hover:text-ink"
                          href="/press-kit"
                        >
                          <span className="flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg">
                            Press Kit
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </li>

              <li className="flex items-stretch">
                <Link
                  className={`group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${
                    isActive("/wiki") ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                  href="/wiki"
                >
                  <span
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${
                      isActive("/wiki") ? "bg-invert-bg text-invert-fg" : ""
                    }`}
                  >
                    Wiki
                  </span>
                </Link>
              </li>

              <li className="flex items-stretch">
                <Link
                  className={`group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${
                    isActive("/support") ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                  href="/support"
                >
                  <span
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${
                      isActive("/support") ? "bg-invert-bg text-invert-fg" : ""
                    }`}
                  >
                    Support
                  </span>
                </Link>
              </li>

              <li className="flex items-stretch ml-1.5 border-l border-line pl-1.5">
                <Link
                  className={`group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${
                    isActive("/apps") ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                  href="/apps"
                >
                  <span
                    className={`flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${
                      isActive("/apps") ? "bg-invert-bg text-invert-fg" : ""
                    }`}
                  >
                    Craft Apps
                  </span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex shrink-0 items-stretch">
          <div className="hidden items-stretch md:flex">
            <Link
              className={`group flex h-full items-center px-2.5 hud-label whitespace-nowrap ${
                isActive("/pricing") ? "text-ink" : "text-muted hover:text-ink"
              }`}
              href="/pricing"
            >
              <span
                className={`flex items-center gap-1.5 px-1.5 py-0.5 group-hover:bg-invert-bg group-hover:text-invert-fg ${
                  isActive("/pricing") ? "bg-invert-bg text-invert-fg" : ""
                }`}
              >
                Pricing
              </span>
            </Link>

            <a
              aria-label="Join the ArtCraft Discord"
              className="flex w-12 items-center justify-center border-l border-line text-muted hover:bg-invert-bg hover:text-invert-fg"
              href="https://discord.gg/artcraft"
              rel="noopener noreferrer"
              target="_blank"
              title="Join the ArtCraft Discord"
            >
              <DiscordIcon className="h-4 w-4" />
            </a>

            <button
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              onClick={toggleTheme}
              className="invert-block flex w-12 cursor-pointer items-center justify-center border-l border-line text-muted hover:text-invert-fg"
              type="button"
            >
              {isDark ? <Sun aria-hidden="true" className="h-4 w-4" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
            </button>

            <a
              className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 py-2 text-[11px] h-full border-l border-line px-5"
              data-cta=""
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Launch App
            </a>
          </div>

          <div className="flex items-stretch md:hidden">
            <button
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              onClick={toggleTheme}
              className="invert-block flex w-12 cursor-pointer items-center justify-center border-l border-line text-muted hover:text-invert-fg"
              type="button"
            >
              {isDark ? <Sun aria-hidden="true" className="h-4 w-4" /> : <Moon aria-hidden="true" className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex items-stretch lg:hidden">
            <button
              aria-controls="mobile-nav"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
              className="flex w-12 cursor-pointer items-center justify-center border-l border-line text-muted hover:bg-invert-bg hover:text-invert-fg"
              type="button"
            >
              <span className="sr-only">Open main menu</span>
              {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="max-h-[calc(100svh-3rem)] overflow-y-auto border-t border-line lg:hidden">
          <div className="flex flex-col">
            <Link
              className={`group flex px-3 hud-label whitespace-nowrap py-3 ${
                isActive("/") ? "text-ink" : "text-muted active:text-ink"
              }`}
              href="/"
            >
              <span className={`flex items-center px-1.5 py-0.5 ${isActive("/") ? "bg-invert-bg text-invert-fg" : ""}`}>
                Home
              </span>
            </Link>

            <div className="flex flex-col">
              <div className="hud-label px-4 pt-3 pb-1 text-[10px] font-semibold tracking-[0.25em] text-faint">
                Studio
              </div>
              <div className="flex flex-col">
                <Link className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="/studio">
                  <span className="flex items-center px-1.5 py-0.5">Overview</span>
                </Link>
                <a className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="https://app.getartcraft.com/create-image" target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center px-1.5 py-0.5">Image</span>
                </a>
                <a className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="https://app.getartcraft.com/create-video" target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center px-1.5 py-0.5">Video</span>
                </a>
                <Link className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="/download">
                  <span className="flex items-center px-1.5 py-0.5">Download</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="hud-label px-4 pt-3 pb-1 text-[10px] font-semibold tracking-[0.25em] text-faint">
                Resources
              </div>
              <div className="flex flex-col">
                <Link className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="/tutorials">
                  <span className="flex items-center px-1.5 py-0.5">Tutorials</span>
                </Link>
                <Link className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="/news">
                  <span className="flex items-center px-1.5 py-0.5">News</span>
                </Link>
                <Link className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="/faq">
                  <span className="flex items-center px-1.5 py-0.5">FAQ</span>
                </Link>
                <Link className="group flex px-3 hud-label whitespace-nowrap py-3 pl-8 text-muted active:text-ink" href="/press-kit">
                  <span className="flex items-center px-1.5 py-0.5">Press Kit</span>
                </Link>
              </div>
            </div>

            <Link className="group flex px-3 hud-label whitespace-nowrap py-3 text-muted active:text-ink" href="/wiki">
              <span className="flex items-center px-1.5 py-0.5">Wiki</span>
            </Link>
            <Link className="group flex px-3 hud-label whitespace-nowrap py-3 text-muted active:text-ink" href="/support">
              <span className="flex items-center px-1.5 py-0.5">Support</span>
            </Link>
            <Link className="group flex px-3 hud-label whitespace-nowrap py-3 border-t border-line text-muted active:text-ink" href="/apps">
              <span className="flex items-center px-1.5 py-0.5">Craft Apps</span>
            </Link>
          </div>

          <div className="border-t border-line" />
          <a
            href="https://app.getartcraft.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 px-4 py-2 text-[11px] h-11 w-full active:opacity-80"
            data-cta=""
          >
            Launch App
          </a>
          <div className="flex items-stretch border-t border-line">
            <Link
              className="hud-label flex h-10 flex-1 items-center justify-center gap-1.5 border-r border-line text-[11px] text-muted active:bg-invert-bg active:text-invert-fg"
              href="/pricing"
            >
              Pricing
            </Link>
            <a
              href="https://discord.gg/artcraft"
              target="_blank"
              rel="noopener noreferrer"
              className="hud-label flex h-10 flex-1 items-center justify-center gap-1.5 text-[11px] text-muted active:bg-invert-bg active:text-invert-fg"
            >
              Discord
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
