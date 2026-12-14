import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export const metadata: Metadata = {
  title: "Seedance 2.5 in ArtCraft. AI Video Generation. Fast and Open Desktop App. - ArtCraft",
  description: "Seedance 2.5 in ArtCraft Studio — compose scenes and render AI video with complete control.",
};

export default function Seedance25Page() {
  return (
    <>
      <SectionFrame id="seedance-2-5" topRule={false} eyebrowNum="01" eyebrowTitle="Seedance 2.5" eyebrowRight="Coming to ArtCraft first">
        <div className="px-6 py-16 text-center md:px-10 md:py-24">
          <h1 className="mx-auto max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-6xl">
            Seedance 2.5, soon in <span className="text-accent-ink">ArtCraft</span>.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Generate jaw-dropping AI videos with Seedance 2.5 before it&apos;s available anywhere else.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              Use on web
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

      <SectionFrame id="overview" eyebrowNum="02" eyebrowTitle="Overview" eyebrowRight="Rumor vs. fact, flagged">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h2 className="font-display text-4xl font-medium text-ink-strong sm:text-5xl">
            What is <span className="text-accent-ink">Seedance 2.5</span>?
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Seedance 2.5 is shaping up to be the next step in ByteDance&apos;s Seedance video family. Compose scenes
            with 2D layers, 3D meshes, and character posing inside ArtCraft Studio, then render shots cleanly with
            full creative control.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="tips" eyebrowNum="03" eyebrowTitle="Prompt tips" eyebrowRight="Carries over to 2.5">
        <div className="grid gap-px bg-line md:grid-cols-3">
          {[
            { num: "01", title: "Direct it, don't describe it", desc: "Treat the prompt like camera and blocking direction rather than generic adjectives." },
            { num: "02", title: "Stage the first frame", desc: "Use the 2D canvas and 3D viewport to anchor subjects before generating motion." },
            { num: "03", title: "Iterate in drafts", desc: "Block timing and composition quickly, then upscale final shots." },
          ].map((t) => (
            <div key={t.num} className="bg-bg p-6 md:p-8">
              <p className="hud-label text-faint">{t.num}</p>
              <h3 className="mt-5 font-display text-2xl font-medium text-ink-strong">{t.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{t.desc}</p>
            </div>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="start">
        <div className="flex flex-col items-center px-6 py-20 text-center md:py-28">
          <p className="hud-label text-faint">Free to download</p>
          <h2 className="mt-6 font-display text-5xl font-medium text-ink-strong">
            Ready to <span className="text-accent-ink">craft</span>?
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Join thousands of artists and filmmakers using ArtCraft to bring their vision to life.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              Use on web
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
