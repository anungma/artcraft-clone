import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { DiscordIcon } from "@/components/sites/artcraft/Icons";

export const metadata: Metadata = {
  title: "Support - ArtCraft",
  description: "Find answers, join the community, or reach the ArtCraft team directly.",
};

export default function SupportPage() {
  return (
    <>
      <SectionFrame id="support" topRule={false} eyebrowNum="01" eyebrowTitle="Support" eyebrowRight="We're happy to help">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1
            className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
            data-reveal="true"
          >
            Get <span className="text-accent-ink">help</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
            Find answers, join the community, or reach us directly.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="contact" eyebrowNum="02" eyebrowTitle="Channels" eyebrowRight="Pick one">
        <div className="grid gap-px bg-line md:grid-cols-3" data-reveal-group="true">
          <div className="flex flex-col justify-between bg-bg p-6 md:p-8" data-reveal="true">
            <div>
              <p className="hud-label text-faint">A</p>
              <h2 className="mt-6 font-display text-2xl font-medium text-ink-strong">Join our Discord</h2>
              <p className="mt-2 leading-relaxed text-muted">
                The fastest way to reach us. Quick replies from the team and credit refunds if something goes wrong.
              </p>
            </div>
            <a
              href="https://discord.gg/artcraft"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-2 bg-invert-bg px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              <DiscordIcon className="h-4 w-4" />
              Open Discord
            </a>
          </div>

          <div className="flex flex-col justify-between bg-bg p-6 md:p-8" data-reveal="true">
            <div>
              <p className="hud-label text-faint">B</p>
              <h2 className="mt-6 font-display text-2xl font-medium text-ink-strong">Email us</h2>
              <p className="mt-2 font-mono text-sm text-ink">hello@storyteller.ai</p>
            </div>
            <a
              href="mailto:hello@storyteller.ai"
              className="mt-8 inline-flex w-fit items-center gap-2 border border-line-strong bg-bg px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              Write to us
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex flex-col justify-between bg-bg p-6 md:p-8" data-reveal="true">
            <div>
              <p className="hud-label text-faint">C</p>
              <h2 className="mt-6 font-display text-2xl font-medium text-ink-strong">Browse the FAQ</h2>
              <p className="mt-2 leading-relaxed text-muted">Answers to common questions about ArtCraft.</p>
            </div>
            <Link
              href="/faq"
              className="mt-8 inline-flex w-fit items-center gap-2 border border-line-strong bg-bg px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink hover:bg-invert-bg hover:text-invert-fg"
            >
              Read the FAQ
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
