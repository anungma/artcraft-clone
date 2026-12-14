import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { FAQ_ARTICLES } from "@/data/articles";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export function generateStaticParams() {
  return FAQ_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = FAQ_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "FAQ - ArtCraft" };
  return { title: `${article.title} - ArtCraft`, description: article.description };
}

export default async function FaqArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = FAQ_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <>
      <SectionFrame id="faq" topRule={false} eyebrowNum="01" eyebrowTitle="FAQ" eyebrowRight={article.meta || "Guide"}>
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            {article.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{article.description}</p>
          <div className="mt-8">
            <Link href="/faq" className="hud-label inline-flex items-center gap-1.5 text-muted hover:text-ink">
              <ChevronLeft className="h-3.5 w-3.5" />
              Back to FAQ
            </Link>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="articles">
        <div className="mx-auto max-w-3xl px-6 py-14 md:px-10 md:py-20">
          <div className="article-content" dangerouslySetInnerHTML={{ __html: article.bodyHtml }} />
        </div>
      </SectionFrame>
    </>
  );
}
