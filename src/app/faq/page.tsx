import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FAQ_ARTICLES } from "@/data/articles";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export const metadata: Metadata = {
  title: "Frequently Asked Questions - ArtCraft",
  description: "Answers to common questions about ArtCraft, image generation, 2D Canvas, 3D Editor, and supported models.",
};

export default function FaqIndexPage() {
  return (
    <>
      <SectionFrame id="faq" topRule={false} eyebrowNum="01" eyebrowTitle="FAQ" eyebrowRight="Answers & documentation">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            Frequently asked <span className="text-accent-ink">questions</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Guides and answers for ArtCraft Studio, image generation, video tools, and 3D compositing.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="articles" eyebrowNum="02" eyebrowTitle="Guides" eyebrowRight={`${FAQ_ARTICLES.length} articles`}>
        <div className="grid gap-px bg-line md:grid-cols-2">
          {FAQ_ARTICLES.map((item, idx) => (
            <Link
              key={item.slug}
              href={`/faq/${item.slug}`}
              className="group flex flex-col justify-between bg-bg p-6 transition-colors hover:bg-bg-raised md:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="hud-label text-accent-ink">{item.meta || "Guide"}</span>
                  <span className="hud-label text-faint">{String(idx + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-5 font-display text-2xl font-medium text-ink-strong group-hover:text-accent-ink">
                  {item.title}
                </h2>
                <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
              </div>
              <span className="hud-label mt-6 inline-flex items-center gap-1.5 text-muted group-hover:text-ink">
                Read article <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </SectionFrame>
    </>
  );
}
