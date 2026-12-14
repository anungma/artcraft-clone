import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Play } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { DiscordIcon, GitHubIcon } from "@/components/sites/artcraft/Icons";

export const metadata: Metadata = {
  title: "Seedance 2.0 in ArtCraft. AI Video Generation. Fast and Open Desktop App. - ArtCraft",
  description: "Generate jaw-dropping AI videos with Seedance 2.0 in ArtCraft Studio.",
};

const VIDEOS = [
  { num: "01", title: "Image to Location", desc: "Place virtual actors into physical environments with single-location consistency.", src: "/videos/features/WorldLabs_Demo_2.webm" },
  { num: "02", title: "3D Compositing", desc: "Build scenes with real depth using backdrops, props, and foreground layers.", src: "/videos/features/Panel.webm" },
  { num: "03", title: "2D Compositing", desc: "Precise layered control with cutouts and simple drawing tools.", src: "/videos/features/Editor.webm" },
  { num: "04", title: "Character Posing", desc: "Dynamically pose characters to lock camera blocking before generation.", src: "/videos/features/Character-Pose.webm" },
];

export default function Seedance2Page() {
  return (
    <>
      <SectionFrame id="seedance-2" topRule={false} eyebrowNum="01" eyebrowTitle="Seedance 2.0" eyebrowRight="Available today in ArtCraft">
        <div className="px-6 py-16 text-center md:px-10 md:py-24">
          <h1 className="mx-auto max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-6xl">
            Seedance 2.0, now in <span className="text-accent-ink">ArtCraft</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Generate jaw-dropping AI videos with Seedance 2.0 before it&apos;s available anywhere else.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              Get now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/download"
              className="inline-flex h-12 items-center gap-2 border border-line-strong bg-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              <ArrowDownToLine className="h-4 w-4" />
              Download for desktop
            </Link>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="features" eyebrowNum="02" eyebrowTitle="Studio features" eyebrowRight="Real footage — captured in ArtCraft">
        <div className="grid gap-px bg-line md:grid-cols-2">
          {VIDEOS.map((v) => (
            <div key={v.num} className="bg-bg">
              <div className="flex items-center justify-between border-b border-line px-6 py-3">
                <span className="hud-label text-accent-ink">{v.title}</span>
                <span className="hud-label text-faint">{v.num}</span>
              </div>
              <div className="aspect-video overflow-hidden border-b border-line bg-bg-sunken">
                <video src={v.src} autoPlay loop muted playsInline className="h-full w-full object-cover" />
              </div>
              <p className="p-6 text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="made-with" eyebrowNum="03" eyebrowTitle="Proof" eyebrowRight="Made with ArtCraft">
        <div className="grid gap-px bg-line md:grid-cols-3">
          {[
            { num: "01", href: "https://www.youtube.com/watch?v=HDdsKJl92H4", thumb: "https://i.ytimg.com/vi/HDdsKJl92H4/hqdefault.jpg" },
            { num: "02", href: "https://www.youtube.com/watch?v=oqoCWdOwr2U", thumb: "https://i.ytimg.com/vi/oqoCWdOwr2U/hqdefault.jpg" },
            { num: "03", href: "https://www.youtube.com/watch?v=H4NFXGMuwpY", thumb: "https://i.ytimg.com/vi/H4NFXGMuwpY/hqdefault.jpg" },
          ].map((f) => (
            <a key={f.num} href={f.href} target="_blank" rel="noopener noreferrer" className="group block bg-bg">
              <div className="aspect-video overflow-hidden bg-bg-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.thumb} alt={`Community film ${f.num}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between border-t border-line px-6 py-4">
                <span className="hud-label text-muted">Community film {f.num}</span>
                <span className="hud-label inline-flex items-center gap-1.5 text-ink">
                  <Play className="h-3.5 w-3.5 fill-current" /> Play
                </span>
              </div>
            </a>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="start">
        <div className="flex flex-col items-center px-6 py-20 text-center md:py-28">
          <p className="hud-label text-faint">Free to use</p>
          <h2 className="mt-6 font-display text-5xl font-medium text-ink-strong">
            Ready to <span className="text-accent-ink">create</span>?
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Join thousands of artists and filmmakers using ArtCraft to bring their vision to life.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://discord.gg/artcraft"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              <DiscordIcon className="h-4 w-4" /> Join Discord
            </a>
            <a
              href="https://github.com/storytold/artcraft"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-line-strong bg-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              <GitHubIcon className="h-4 w-4" /> Star on GitHub
            </a>
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
