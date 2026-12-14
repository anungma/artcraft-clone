import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TUTORIAL_ARTICLES } from "@/data/articles";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export const metadata: Metadata = {
  title: "Tutorials - ArtCraft",
  description: "Learn ArtCraft Studio tools: 2D Editor basics, 3D Editor basics, and turning images into 3D objects.",
};

const THUMBS: Record<string, string> = {
  "2d-editor-basics": "/images/tutorial-thumbnails/2D_Editor_Basics.jpg",
  "3d-editor-basics": "/images/tutorial-thumbnails/3D_Editor_Basics.jpg",
  "turn-images-into-objects": "/images/tutorial-thumbnails/Turn_Images_Into_Objects.jpg",
};

export default function TutorialsIndexPage() {
  return (
    <>
      <SectionFrame id="tutorials" topRule={false} eyebrowNum="01" eyebrowTitle="Tutorials" eyebrowRight="Step-by-step guides">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl">
            Learn the <span className="text-accent-ink">craft</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Video walkthroughs and guides for composing scenes in 2D and 3D with ArtCraft Studio.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame id="articles" eyebrowNum="02" eyebrowTitle="Videos & Guides" eyebrowRight={`${TUTORIAL_ARTICLES.length} tutorials`}>
        <div className="grid gap-px bg-line md:grid-cols-3">
          {TUTORIAL_ARTICLES.map((item) => (
            <Link
              key={item.slug}
              href={`/tutorials/${item.slug}`}
              className="group flex flex-col justify-between bg-bg transition-colors hover:bg-bg-raised"
            >
              <div>
                <div className="aspect-video overflow-hidden border-b border-line bg-bg-sunken">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={THUMBS[item.slug] || "/images/tutorial-thumbnails/2D_Editor_Basics.jpg"}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <p className="hud-label text-accent-ink">{item.meta || "Tutorial"}</p>
                  <h2 className="mt-3 font-display text-2xl font-medium text-ink-strong group-hover:text-accent-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
                </div>
              </div>
              <span className="hud-label flex items-center gap-1.5 border-t border-line px-6 py-4 text-muted group-hover:text-ink md:px-8">
                Watch tutorial <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </SectionFrame>
    </>
  );
}
