import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export const metadata: Metadata = {
  title: "MiniMax H3 Free in ArtCraft. AI Video with Native Sound. Try It Now. - ArtCraft",
  description: "MiniMax H3 generates up to 15 seconds of 2K video with native stereo sound in ArtCraft.",
};

const EXAMPLES = [
  { title: "2K Performance", poster: "/videos/minimax-h3/posters/2k-performance.jpg" },
  { title: "Film Opening Titles", poster: "/videos/minimax-h3/posters/film-opening-titles.jpg" },
  { title: "Product Website", poster: "/videos/minimax-h3/posters/product-website.jpg" },
  { title: "Advertising & Ecommerce", poster: "/videos/minimax-h3/posters/advertising-ecommerce.jpg" },
  { title: "Animated Poster", poster: "/videos/minimax-h3/posters/animated-poster.jpg" },
  { title: "Stereo Sound", poster: "/videos/minimax-h3/posters/stereo-sound.jpg" },
];

export default function MiniMaxH3Page() {
  return (
    <>
      <SectionFrame id="minimax-h3" topRule={false} eyebrowNum="01" eyebrowTitle="MiniMax H3" eyebrowRight="Generations are free right now">
        <div className="px-6 py-16 text-center md:px-10 md:py-24">
          <h1 className="mx-auto max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-6xl">
            Try <span className="text-accent-ink">MiniMax H3</span>, free in ArtCraft.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            MiniMax&apos;s new multimodal model generates up to 15 seconds of 2K video with native stereo sound.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              Try in ArtCraft Web
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/download"
              className="inline-flex h-12 items-center gap-2 border border-line-strong bg-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              Download desktop app
            </Link>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="highlights" eyebrowNum="02" eyebrowTitle="Highlights" eyebrowRight="Built as one model">
        <div className="grid gap-px bg-line md:grid-cols-3">
          {[
            { num: "01", title: "Native 2K", desc: "Sharp 2K output by default, with a faster 768p mode when you want quick drafts." },
            { num: "02", title: "Up to 15 seconds", desc: "Enough room for an actual beat: setup, action, payoff." },
            { num: "03", title: "Native stereo sound", desc: "Dialogue, foley, and score generated together with the video frame by frame." },
          ].map((h) => (
            <div key={h.num} className="bg-bg p-6 md:p-8">
              <p className="hud-label text-faint">{h.num}</p>
              <h2 className="mt-5 font-display text-2xl font-medium text-ink-strong">{h.title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{h.desc}</p>
            </div>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="examples" eyebrowNum="03" eyebrowTitle="Examples" eyebrowRight="Turn the sound on">
        <div className="grid gap-px bg-line md:grid-cols-3">
          {EXAMPLES.map((ex, i) => (
            <div key={ex.title} className="bg-bg">
              <div className="flex items-center justify-between border-b border-line px-6 py-3">
                <span className="hud-label text-ink">{ex.title}</span>
                <span className="hud-label text-faint">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="aspect-video overflow-hidden bg-bg-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ex.poster} alt={ex.title} className="h-full w-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="start">
        <div className="flex flex-col items-center px-6 py-20 text-center md:py-28">
          <p className="hud-label text-faint">Every model, one library</p>
          <h2 className="mt-6 font-display text-5xl font-medium text-ink-strong">
            One model down. <span className="text-accent-ink">Plenty</span> to go.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Run the same shot through Seedance, MiniMax H3, and Nano Banana Pro right inside ArtCraft Studio.
          </p>
          <a
            href="https://app.getartcraft.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
          >
            Open ArtCraft Studio
          </a>
        </div>
      </SectionFrame>
    </>
  );
}
