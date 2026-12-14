"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

const DISTRO_TABS = [
  {
    id: "flatpak",
    label: "Flatpak (OCI)",
    title: "Flatpak (OCI Registry Remote)",
    subtitle: "Any Linux distribution with flatpak installed",
    arches: ["x86_64 (amd64)", "aarch64 (arm64)"],
    steps: [
      {
        heading: "Add the ArtCraft OCI Flatpak remote:",
        code: `# Add ArtCraft OCI Flatpak repository
flatpak remote-add --user --if-not-exists artcraft-oci https://getartcraft.com/artcraft-oci.flatpakrepo

# Search and install Craft apps
flatpak remote-ls artcraft-oci
flatpak install --user artcraft-oci ai.storyteller.artcraft-launcher ai.storyteller.pdfcraft`,
      },
      {
        heading: "Single-app installation via .flatpakref file:",
        code: `# Install pdfcraft directly via its flatpakref descriptor
flatpak install --user https://getartcraft.com/apps/pdfcraft/pdfcraft-oci.flatpakref`,
      },
    ],
  },
  {
    id: "debian",
    label: "Ubuntu / Debian",
    title: "APT Repository (Debian / Ubuntu)",
    subtitle: "Debian 12+, Ubuntu 22.04+ and derivatives",
    arches: ["x86_64 (amd64)", "aarch64 (arm64)", "riscv64"],
    steps: [
      {
        heading: "Add the ArtCraft APT repository:",
        code: `echo "deb [trusted=yes] https://getartcraft.com/apt stable main" | sudo tee /etc/apt/sources.list.d/artcraft.list
sudo apt update
sudo apt install artcraft-launcher photocraft`,
      },
    ],
  },
  {
    id: "fedora",
    label: "Fedora / RHEL",
    title: "DNF / RPM Repository (Fedora / RHEL)",
    subtitle: "Fedora 39+, RHEL 9+, Rocky, AlmaLinux",
    arches: ["x86_64", "aarch64", "riscv64"],
    steps: [
      {
        heading: "Add the ArtCraft RPM repository:",
        code: `sudo dnf config-manager --add-repo https://getartcraft.com/rpm/artcraft.repo
sudo dnf install artcraft-launcher photocraft`,
      },
    ],
  },
  {
    id: "opensuse",
    label: "openSUSE",
    title: "Zypper Repository (openSUSE)",
    subtitle: "openSUSE Tumbleweed and Leap",
    arches: ["x86_64", "aarch64"],
    steps: [
      {
        heading: "Add the ArtCraft Zypper repository:",
        code: `sudo zypper ar -f https://getartcraft.com/rpm/artcraft.repo
sudo zypper install artcraft-launcher photocraft`,
      },
    ],
  },
  {
    id: "arch",
    label: "Arch Linux",
    title: "Pacman / AUR (Arch Linux)",
    subtitle: "Arch Linux, Manjaro, EndeavourOS",
    arches: ["x86_64", "aarch64"],
    steps: [
      {
        heading: "Add the ArtCraft Pacman repository or install .pkg.tar.zst:",
        code: `# Or download the signed .pkg.tar.zst directly from GitHub Releases
sudo pacman -U photocraft-linux-x86_64.pkg.tar.zst`,
      },
    ],
  },
];

export default function LinuxPage() {
  const [activeTab, setActiveTab] = useState(DISTRO_TABS[0].id);
  const [copiedIdx, setCopiedIdx] = useState<string | null>(null);

  const current = DISTRO_TABS.find((t) => t.id === activeTab) ?? DISTRO_TABS[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(id);
      setTimeout(() => setCopiedIdx(null), 1500);
    } catch {}
  };

  return (
    <>
      <SectionFrame
        id="linux"
        topRule={false}
        eyebrowNum="01"
        eyebrowTitle="Linux Repositories"
        eyebrowRight="Flatpak · DEB · RPM · Arch"
      >
        <div className="flex flex-col justify-between gap-8 px-6 py-14 md:flex-row md:items-center md:px-10 md:py-20">
          <div>
            <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
              Install on <span className="text-accent-ink">Linux</span>.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Native package repositories for Flatpak, Debian, Ubuntu, Fedora, RHEL, openSUSE, and Arch Linux. Keep
              ArtCraft apps and the ArtCraft Launcher up to date directly through your distribution&apos;s package
              manager.
            </p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/linux-logo.png" alt="Linux" className="h-24 w-24 shrink-0 object-contain opacity-80" />
        </div>
      </SectionFrame>

      <SectionFrame id="instructions" eyebrowNum="02" eyebrowTitle="Instructions" eyebrowRight="One-line setup">
        <div className="flex flex-wrap border-b border-line bg-bg-sunken">
          {DISTRO_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`hud-label cursor-pointer border-r border-line px-5 py-3.5 transition-colors ${
                activeTab === tab.id ? "bg-invert-bg text-invert-fg" : "text-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-10">
          <p className="hud-label text-accent-ink">Continuous updates via native packages</p>
          <h2 className="mt-3 font-display text-3xl font-medium text-ink-strong">{current.title}</h2>
          <p className="mt-2 text-muted">{current.subtitle}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="hud-label text-faint">Supported CPU:</span>
            {current.arches.map((arch) => (
              <span
                key={arch}
                className="border border-line bg-bg-sunken px-2 py-0.5 font-mono text-[11px] text-ink"
              >
                {arch}
              </span>
            ))}
          </div>

          <div className="mt-8 space-y-8">
            {current.steps.map((step, i) => {
              const key = `${current.id}-${i}`;
              return (
                <div key={key}>
                  <p className="mb-3 font-medium text-ink">{step.heading}</p>
                  <div className="border border-line bg-bg-sunken">
                    <div className="flex items-center justify-between border-b border-line px-4 py-2">
                      <span className="hud-label text-faint">Terminal</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(key, step.code)}
                        className="hud-label inline-flex cursor-pointer items-center gap-1.5 text-muted hover:text-ink"
                      >
                        {copiedIdx === key ? <Check className="h-3.5 w-3.5 text-accent-ink" /> : <Copy className="h-3.5 w-3.5" />}
                        {copiedIdx === key ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-ink">
                      <code>{step.code}</code>
                    </pre>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
            <div className="bg-bg p-6">
              <p className="hud-label text-faint">Cryptographic Integrity</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Package managers verify all downloaded <code>.deb</code> and <code>.rpm</code> files against exact
                SHA-256 checksums published in the repository index. Downloads are streamed directly from official GitHub
                Releases via HTTP 302 redirects.
              </p>
            </div>
            <div className="bg-bg p-6">
              <p className="hud-label text-faint">Standalone Binaries &amp; Tarballs</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Prefer not to configure system package repositories? Every Crafting App also publishes standalone
                portable packages (AppImage and tarballs) on its app page.
              </p>
            </div>
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
