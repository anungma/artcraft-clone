import type { Metadata } from "next";
import { ArrowDownToLine, Play } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { CRAFT_APPS } from "@/data/apps";
import { DiscordIcon } from "@/components/sites/artcraft/Icons";

export const metadata: Metadata = {
  title: "Press Kit - ArtCraft",
  description: "Logos, promotional videos, Crafting Apps icons, and screenshots for press coverage.",
};

const PROMO_VIDEOS = [
  { num: "01", title: "ArtCraft Commercial", desc: "Official ArtCraft commercial showcasing the app", size: "125 MB", thumb: "/images/video-thumbnails/artcraft-commercial.png" },
  { num: "02", title: "ArtCraft WorldLabs Demo", desc: "Real-time world generation and compositing", size: "48 MB", thumb: "/images/video-thumbnails/artcraft-worldlabs-ad.png" },
  { num: "03", title: "Character Posing Showcase", desc: "3D character blocking inside the studio", size: "32 MB", thumb: "/images/video-thumbnails/artcraft-knight-pose.png" },
  { num: "04", title: "Sci-Fi Scene Render", desc: "End-to-end sci-fi shot rendered in ArtCraft", size: "41 MB", thumb: "/images/video-thumbnails/artcraft-sci-fi.png" },
];

export default function PressKitPage() {
  return (
    <>
      <SectionFrame id="press-kit" topRule={false} eyebrowNum="01" eyebrowTitle="Press kit" eyebrowRight="Logos · Videos · Screenshots">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            Press <span className="text-accent-ink">kit</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Everything you need for press coverage, reviews, and content creation. Download high-quality assets and
            promotional materials about ArtCraft Studio and the Crafting Apps.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="articles" eyebrowNum="02" eyebrowTitle="Promotional videos" eyebrowRight="High-quality promotional videos for press coverage">
        <div className="grid gap-px bg-line md:grid-cols-2">
          {PROMO_VIDEOS.map((v) => (
            <div key={v.num} className="bg-bg">
              <div className="flex items-center justify-between border-b border-line px-6 py-3">
                <span className="hud-label text-faint">Video {v.num}</span>
                <span className="hud-label text-accent-ink inline-flex items-center gap-1">
                  <Play className="h-3 w-3" /> Preview
                </span>
              </div>
              <div className="aspect-video overflow-hidden border-b border-line bg-bg-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.thumb} alt={v.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center justify-between gap-4 p-6">
                <div>
                  <h2 className="font-display text-xl font-medium text-ink-strong">{v.title}</h2>
                  <p className="mt-1 text-sm text-muted">{v.desc}</p>
                </div>
                <span className="hud-label shrink-0 border border-line px-3 py-1.5 text-muted">{v.size}</span>
              </div>
            </div>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="logos" eyebrowNum="03" eyebrowTitle="Logos & branding" eyebrowRight="Official ArtCraft logos and branding assets">
        <div className="grid gap-px bg-line md:grid-cols-2">
          <div className="flex items-center justify-between bg-bg p-6 md:p-8">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center border border-line bg-bg-sunken p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/artcraft-logo.png" alt="ArtCraft Logo PNG" className="h-full w-full object-contain" />
              </div>
              <div>
                <h2 className="font-display text-xl font-medium text-ink-strong">ArtCraft Logo (PNG)</h2>
                <p className="text-sm text-muted">High-resolution raster logo</p>
              </div>
            </div>
            <a
              href="/images/artcraft-logo.png"
              download
              className="hud-label inline-flex items-center gap-1.5 border border-line-strong px-4 py-2 text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" /> Download
            </a>
          </div>

          <div className="flex items-center justify-between bg-bg p-6 md:p-8">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center border border-line bg-bg-sunken p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/artcraft-icon.svg" alt="ArtCraft Mark SVG" className="themed-logo h-full w-full object-contain" />
              </div>
              <div>
                <h2 className="font-display text-xl font-medium text-ink-strong">ArtCraft Mark (SVG)</h2>
                <p className="text-sm text-muted">Vector wordmark glyph</p>
              </div>
            </div>
            <a
              href="/artcraft-icon.svg"
              download
              className="hud-label inline-flex items-center gap-1.5 border border-line-strong px-4 py-2 text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              <ArrowDownToLine className="h-3.5 w-3.5" /> Download
            </a>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="app-icons" eyebrowNum="04" eyebrowTitle="Crafting Apps icons" eyebrowRight="App icons for every Crafting App">
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {CRAFT_APPS.map((app) => (
            <div key={app.slug} className="flex items-center justify-between gap-4 bg-bg p-5">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={app.icon} alt={app.name} className="h-12 w-12 shrink-0" />
                <div>
                  <p className="font-medium text-ink">{app.name} icon</p>
                  <p className="hud-label text-faint">{app.num}</p>
                </div>
              </div>
              <a
                href={app.icon}
                download
                className="flex h-9 w-9 items-center justify-center border border-line text-muted hover:border-line-strong hover:text-ink"
                title={`Download ${app.name} icon`}
              >
                <ArrowDownToLine className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="contact">
        <div className="flex flex-col items-center px-6 py-20 text-center md:py-28">
          <p className="hud-label text-faint">Need something specific?</p>
          <h2 className="mt-6 font-display text-4xl font-medium text-ink-strong sm:text-5xl">
            Talk to a <span className="text-accent-ink">human</span>.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            For specific press inquiries, interview requests, or custom assets, reach out to us on Discord or email
            hello@storyteller.ai.
          </p>
          <a
            href="https://discord.gg/artcraft"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
          >
            <DiscordIcon className="h-4 w-4" />
            Contact us on Discord
          </a>
        </div>
      </SectionFrame>
    </>
  );
}
