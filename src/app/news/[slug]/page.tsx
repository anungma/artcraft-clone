import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { NEWS_ARTICLES } from "@/data/articles";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export function generateStaticParams() {
  return NEWS_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!item) return { title: "News - ArtCraft" };
  return { title: `${item.title} - ArtCraft`, description: item.description };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = NEWS_ARTICLES.find((a) => a.slug === slug);
  if (!item) notFound();

  return (
    <>
      <SectionFrame id="news" topRule={false} eyebrowNum="01" eyebrowTitle="News" eyebrowRight={item.meta || "2026"}>
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            {item.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{item.description}</p>
          <div className="mt-8">
            <Link href="/news" className="hud-label inline-flex items-center gap-1.5 text-muted hover:text-ink">
              <ChevronLeft className="h-3.5 w-3.5" />
              Back to news
            </Link>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="articles">
        <div className="mx-auto max-w-4xl px-6 py-14 md:px-10 md:py-20">
          <div className="article-content" dangerouslySetInnerHTML={{ __html: item.bodyHtml || item.sectionHtml }} />
        </div>
      </SectionFrame>
    </>
  );
}
