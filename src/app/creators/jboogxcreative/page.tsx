import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export const metadata: Metadata = {
  title: "Jboogx Creative × ArtCraft. Seedance AI Video Creator Spotlight. - ArtCraft",
  description: "Creator spotlight featuring @jboogxcreative using Seedance 2.5 inside ArtCraft Studio.",
};

const CREATOR_FRAMES = [
  "/images/creators/jboogx/DXMXQZmBAqW.jpg",
  "/images/creators/jboogx/DZAO9_LBFw3.jpg",
  "/images/creators/jboogx/DcbGmARh2nL.jpg",
  "/images/creators/jboogx/DcdrZI1hauI.jpg",
  "/images/creators/jboogx/DclZyHHBZYW.jpg",
  "/images/creators/jboogx/Dcn-hmHh3p-.jpg",
  "/images/creators/jboogx/Dcvs75lhrn8.jpg",
];

export default function CreatorSpotlightPage() {
  return (
    <>
      <SectionFrame id="creator" topRule={false} eyebrowNum="01" eyebrowTitle="Creator spotlight" eyebrowRight="Made with ArtCraft">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            jboogxcreative, digital <span className="font-serif italic font-normal">taste maker</span>.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Nearly a million people follow Tyler Bernabe for AI, VFX, and mixed-media work that treats the feed like a
            screening room.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="the-work" eyebrowNum="02" eyebrowTitle="The work" eyebrowRight="Straight from the feed">
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {CREATOR_FRAMES.map((src, idx) => (
            <a
              key={src}
              href="https://www.instagram.com/jboogxcreative/"
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-bg"
            >
              <div className="aspect-[4/5] overflow-hidden bg-bg-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`jboogxcreative work ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line px-5 py-3">
                <span className="hud-label text-faint">{String(idx + 1).padStart(2, "0")}</span>
                <span className="hud-label inline-flex items-center gap-1 text-muted group-hover:text-ink">
                  Instagram <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="craft" eyebrowNum="03" eyebrowTitle="The craft" eyebrowRight="Seedance 2.5 in ArtCraft">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h2 className="font-display text-4xl font-medium text-ink-strong sm:text-5xl">
            The prompt is the <span className="text-accent-ink">craft</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Tyler&apos;s videos are generated with Seedance 2.5 in ArtCraft, and the magic is in the writing. His
            prompts run long and read like shot lists.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="start">
        <div className="flex flex-col items-center px-6 py-20 text-center md:py-28">
          <p className="hud-label text-faint">Free to start · Web or desktop</p>
          <h2 className="mt-6 font-display text-5xl font-medium text-ink-strong">
            Make something worth a <span className="text-accent-ink">follow</span>.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Everything in Tyler&apos;s toolkit ships in ArtCraft: Seedance 2.5, the canvas, the whole studio.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              Create now
            </a>
            <Link
              href="/download"
              className="inline-flex h-12 items-center gap-2 border border-line-strong bg-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              Download for desktop
            </Link>
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
