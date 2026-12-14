import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, Terminal } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { CRAFT_APPS } from "@/data/apps";
import { AppleIcon } from "@/components/sites/artcraft/IconsFallback";
import { WindowsIcon } from "@/components/sites/artcraft/Icons";

export const metadata: Metadata = {
  title: "Download ArtCraft Studio for Windows, macOS and Linux - ArtCraft",
  description:
    "Download ArtCraft Studio for macOS, Windows, and Linux, or run directly in your browser.",
};

const STUDIO_VERSION = "0.41.1";

export default function DownloadPage() {
  return (
    <>
      <SectionFrame
        id="download"
        topRule={false}
        eyebrowNum="01"
        eyebrowTitle="Download"
        eyebrowRight="ArtCraft Studio · macOS · Windows · Linux · Web"
      >
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1
            className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
            data-reveal="true"
          >
            Download ArtCraft <span className="text-accent-ink">Studio</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
            The generative AI studio for images and video. Edit on the canvas, compose 3D scenes and render them with
            the latest models, right on your desktop.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3" data-reveal="true">
            <a
              href="#platforms"
              className="inline-flex h-12 items-center justify-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Download for Desktop
            </a>
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 border border-line-strong bg-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              Use on web
            </a>
          </div>
          <p className="hud-label mt-4 text-faint">Free · Open source · v{STUDIO_VERSION}</p>

          <div className="mt-10 flex flex-col gap-4 border border-line bg-bg-sunken p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                {CRAFT_APPS.slice(0, 6).map((a) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={a.slug} src={a.icon} alt="" className="h-7 w-7" />
                ))}
                <span className="hud-label ml-1 text-faint">+ 11</span>
              </div>
              <div className="text-sm">
                <p className="font-medium text-ink">Looking for the Crafting Apps?</p>
                <p className="text-muted">
                  PhotoCraft, VectorCraft and the rest of the seventeen open-source apps are installed by ArtCraft
                  Launcher.
                </p>
              </div>
            </div>
            <Link
              href="/apps"
              className="hud-label shrink-0 border border-line-strong bg-bg px-4 py-2 text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              Explore Crafting Apps
            </Link>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="preview">
        <div className="flex items-center justify-between border-b border-line px-6 py-3 md:px-10">
          <span className="hud-label text-muted">Viewport — 3D scene editor</span>
          <span className="hud-label text-faint">Desktop app</span>
        </div>
        <div className="aspect-video overflow-hidden bg-bg-sunken">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/3d-interface-preview.jpg"
            alt="ArtCraft Studio 3D viewport"
            className="h-full w-full object-cover"
          />
        </div>
      </SectionFrame>

      <SectionFrame id="platforms" eyebrowNum="02" eyebrowTitle="Platforms" eyebrowRight="Universal macOS · x64 Windows · Linux">
        <div className="grid gap-px bg-line md:grid-cols-3">
          <article className="flex flex-col justify-between bg-bg p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="hud-label text-muted">Platform</span>
                <span className="hud-label text-faint">01</span>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-line">
                  <WindowsIcon className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-medium text-ink-strong">Windows</h2>
              </div>
              <ul className="mt-5 space-y-1.5 text-sm text-muted">
                <li>Windows 10 (64-bit) or newer</li>
                <li>8 GB RAM recommended</li>
                <li>2 GB available storage</li>
              </ul>
            </div>
            <a
              href={`https://github.com/storytold/artcraft/releases/download/v${STUDIO_VERSION}/artcraft-${STUDIO_VERSION}-windows-x64.msi`}
              className="mt-8 inline-flex h-11 items-center justify-center gap-2 bg-invert-bg px-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Download for Windows
            </a>
          </article>

          <article className="flex flex-col justify-between bg-bg p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="hud-label text-muted">Platform</span>
                <span className="hud-label text-faint">02</span>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-line">
                  <AppleIcon className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-medium text-ink-strong">macOS</h2>
              </div>
              <ul className="mt-5 space-y-1.5 text-sm text-muted">
                <li>macOS 12.0 or newer</li>
                <li>8 GB RAM recommended</li>
                <li>2 GB available storage</li>
              </ul>
            </div>
            <a
              href={`https://github.com/storytold/artcraft/releases/download/v${STUDIO_VERSION}/artcraft-${STUDIO_VERSION}-macos-universal.dmg`}
              className="mt-8 inline-flex h-11 items-center justify-center gap-2 bg-invert-bg px-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Download for Mac
            </a>
          </article>

          <article className="flex flex-col justify-between bg-bg p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="hud-label text-muted">Platform</span>
                <span className="hud-label text-faint">03</span>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-line">
                  <Terminal className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-medium text-ink-strong">Linux</h2>
              </div>
              <ul className="mt-5 space-y-1.5 text-sm text-muted">
                <li>x86_64, ARM64 or RISC-V (glibc 2.35+)</li>
                <li>8 GB RAM recommended</li>
                <li>2 GB available storage</li>
              </ul>
              <Link href="/linux" className="hud-label mt-4 inline-block text-muted underline hover:text-ink">
                Package repositories (Flatpak, APT, RPM &amp; Pacman) →
              </Link>
            </div>
            <a
              href={`https://github.com/storytold/artcraft/releases/download/v${STUDIO_VERSION}/artcraft-${STUDIO_VERSION}-linux-x86_64.AppImage`}
              className="mt-8 inline-flex h-11 items-center justify-center gap-2 bg-invert-bg px-5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Download for Linux
            </a>
          </article>
        </div>
      </SectionFrame>

      <SectionFrame id="quick-start" eyebrowNum="03" eyebrowTitle="Quick start" eyebrowRight="Minutes, not hours">
        <div className="grid gap-px bg-line md:grid-cols-3">
          {[
            { step: "Step 1", title: "Download", desc: "Grab the installer for your platform." },
            { step: "Step 2", title: "Install & sign in", desc: "Create a free account or log in." },
            { step: "Step 3", title: "Create", desc: "Start generating artwork immediately." },
          ].map((s) => (
            <div key={s.step} className="bg-bg p-6 md:p-8">
              <p className="hud-label text-faint">{s.step}</p>
              <h3 className="mt-4 font-display text-2xl font-medium text-ink-strong">{s.title}</h3>
              <p className="mt-2 text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </SectionFrame>
    </>
  );
}
