import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/articles";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export const metadata: Metadata = {
  title: "News & Updates - ArtCraft",
  description: "Announcements, technical deep dives, and updates from the ArtCraft team.",
};

export default function NewsIndexPage() {
  return (
    <>
      <SectionFrame id="news" topRule={false} eyebrowNum="01" eyebrowTitle="News" eyebrowRight="Updates & dispatches">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            News &amp; <span className="text-accent-ink">updates</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Announcements, technical write-ups, and behind-the-scenes dispatches from ArtCraft.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="articles" eyebrowNum="02" eyebrowTitle="Posts" eyebrowRight={`${NEWS_ARTICLES.length} articles`}>
        <div className="grid gap-px bg-line md:grid-cols-2">
          {NEWS_ARTICLES.map((item) => (
            <Link
              key={item.slug}
              href={`/news/${item.slug}`}
              className="group flex flex-col justify-between bg-bg p-6 transition-colors hover:bg-bg-raised md:p-8"
            >
              <div>
                <p className="hud-label text-faint">{item.meta || "2026"}</p>
                <h2 className="mt-4 font-display text-2xl font-medium text-ink-strong group-hover:text-accent-ink">
                  {item.title}
                </h2>
                <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
              </div>
              <span className="hud-label mt-6 inline-flex items-center gap-1.5 text-muted group-hover:text-ink">
                Read post <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </SectionFrame>
    </>
  );
}
