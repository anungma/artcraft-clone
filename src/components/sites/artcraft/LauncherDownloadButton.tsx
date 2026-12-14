"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ChevronDown } from "lucide-react";

const LAUNCHER_RELEASE_TAG = "v0.20.7";
const LAUNCHER_BASE = `https://github.com/storytold/craft-launcher/releases/download/${LAUNCHER_RELEASE_TAG}`;
const LAUNCHER_RELEASES_TAG = `https://github.com/storytold/craft-launcher/releases/tag/${LAUNCHER_RELEASE_TAG}`;

interface LauncherOption {
  group: "Windows" | "macOS" | "Linux" | "FreeBSD";
  label: string;
  description: string;
  fileName: string;
  href: string;
}

const LINUX_OPTIONS: LauncherOption[] = [
  {
    group: "Linux",
    label: "Flatpak (x86_64)",
    description: "Universal sandboxed package for any Linux distro.",
    fileName: "artcraft-launcher-0.20.7-linux-x86_64.flatpak",
    href: `${LAUNCHER_BASE}/artcraft-launcher-0.20.7-linux-x86_64.flatpak`,
  },
  {
    group: "Linux",
    label: "AppImage (x86_64)",
    description: "Portable single-file binary. Mark executable and run.",
    fileName: "artcraft-launcher-0.20.7-linux-x86_64.AppImage",
    href: `${LAUNCHER_BASE}/artcraft-launcher-0.20.7-linux-x86_64.AppImage`,
  },
  {
    group: "Linux",
    label: "Debian / Ubuntu (.deb)",
    description: "Native package for Debian, Ubuntu and derivatives.",
    fileName: "artcraft-launcher-0.20.7-linux-x86_64.deb",
    href: `${LAUNCHER_BASE}/artcraft-launcher-0.20.7-linux-x86_64.deb`,
  },
  {
    group: "Linux",
    label: "Fedora / RHEL (.rpm)",
    description: "Native package for Fedora, RHEL and openSUSE.",
    fileName: "artcraft-launcher-0.20.7-linux-x86_64.rpm",
    href: `${LAUNCHER_BASE}/artcraft-launcher-0.20.7-linux-x86_64.rpm`,
  },
  {
    group: "Linux",
    label: "Tarball (.tar.gz)",
    description: "Plain binaries to unpack anywhere.",
    fileName: "artcraft-launcher-0.20.7-linux-x86_64.tar.gz",
    href: `${LAUNCHER_BASE}/artcraft-launcher-0.20.7-linux-x86_64.tar.gz`,
  },
];

export function LauncherDownloadButton({
  centered = false,
  secondaryAction,
}: {
  centered?: boolean;
  secondaryAction?: React.ReactNode;
}) {
  const [platform, setPlatform] = useState<"Windows" | "macOS" | "Linux" | "FreeBSD" | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLinux, setSelectedLinux] = useState<LauncherOption>(LINUX_OPTIONS[0]);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      const ua = navigator.userAgent;
      if (/Android|iPhone|iPad|iPod|Mobile|CrOS/i.test(ua)) {
        setPlatform(null);
      } else if (/FreeBSD|GhostBSD/i.test(ua)) {
        setPlatform("FreeBSD");
      } else if (/Windows/i.test(ua)) {
        setPlatform("Windows");
      } else if (/Macintosh|Mac OS X/i.test(ua) && navigator.maxTouchPoints <= 1) {
        setPlatform("macOS");
      } else if (/Linux/i.test(ua)) {
        setPlatform("Linux");
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const primaryHref =
    platform === "Windows"
      ? `${LAUNCHER_BASE}/artcraft-launcher-0.20.7-windows-x64.msi`
      : platform === "macOS"
      ? `${LAUNCHER_BASE}/artcraft-launcher-0.20.7-macos-universal.dmg`
      : platform === "Linux"
      ? selectedLinux.href
      : LAUNCHER_RELEASES_TAG;

  const platformLabel =
    platform === "Windows"
      ? "Installer (64-bit)"
      : platform === "macOS"
      ? "Universal (.dmg)"
      : platform === "Linux"
      ? selectedLinux.label
      : null;

  return (
    <div
      className={`flex flex-col gap-3 ${
        centered ? "w-full max-w-sm items-center text-center sm:max-w-none" : ""
      }`}
    >
      <div
        className={`flex w-full flex-col gap-3 max-sm:*:w-full sm:flex-row sm:flex-wrap sm:items-start ${
          centered ? "sm:justify-center" : ""
        }`}
      >
        {platform === "Linux" ? (
          <div ref={menuRef} className="relative inline-flex w-fit items-stretch">
            <a
              href={primaryHref}
              data-cta=""
              className="inline-flex grow items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 pr-4 text-[11px]"
            >
              <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
              Download Launcher
            </a>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Other Linux download formats"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-12 cursor-pointer items-center justify-center border-l border-invert-fg/20 bg-invert-bg px-3.5 text-invert-fg transition-opacity duration-150 hover:opacity-80"
            >
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-150 ${menuOpen ? "rotate-180" : ""}`}
              />
            </button>
            {menuOpen && (
              <div
                role="menu"
                className="absolute top-full left-0 z-50 mt-1 w-full min-w-[280px] border border-line bg-bg-raised p-1 text-left shadow-lg"
              >
                <div className="border-b border-line px-3 py-2">
                  <p className="hud-label text-[11px] text-faint">Select Linux format</p>
                </div>
                <ul className="flex flex-col">
                  {LINUX_OPTIONS.map((opt) => (
                    <li key={opt.fileName}>
                      <a
                        href={opt.href}
                        download={opt.fileName}
                        role="menuitem"
                        onClick={() => {
                          setSelectedLinux(opt);
                          setMenuOpen(false);
                        }}
                        className={`group/opt flex items-center justify-between gap-3 p-2.5 text-left transition-colors duration-150 hover:bg-bg-sunken ${
                          selectedLinux.fileName === opt.fileName ? "bg-ink/5" : ""
                        }`}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-ink">{opt.label}</span>
                          <span className="block text-xs text-muted">{opt.description}</span>
                          <span className="mt-0.5 block truncate font-mono text-[10px] text-faint">
                            {opt.fileName}
                          </span>
                        </span>
                        <ArrowDownToLine
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-muted group-hover/opt:text-ink"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          <a
            href={primaryHref}
            data-cta=""
            className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 text-[11px]"
          >
            <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
            Download Launcher
          </a>
        )}
        {secondaryAction}
      </div>

      <div className={`flex flex-col gap-2 ${centered ? "items-center" : "items-start"}`}>
        <span aria-hidden={!platform} className="hud-label min-h-4 text-faint">
          {platform ? (
            <>
              For {platform} · {platformLabel}
              {platform === "Linux" && (
                <>
                  {" · "}
                  <Link href="/linux" className="underline hover:text-ink">
                    Repository Setup
                  </Link>
                </>
              )}
            </>
          ) : (
            "\u00a0"
          )}
        </span>
        <a href={LAUNCHER_RELEASES_TAG} target="_blank" rel="noopener noreferrer" className="text-sm text-muted underline hover:text-ink">
          All launcher downloads (other architectures)
        </a>
      </div>
    </div>
  );
}
