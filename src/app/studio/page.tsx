import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Play } from "lucide-react";
import { HeroGalaxyCanvas } from "@/components/sites/artcraft/HeroGalaxyCanvas";
import { Wordmark } from "@/components/sites/artcraft/Wordmark";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { LauncherDownloadButton } from "@/components/sites/artcraft/LauncherDownloadButton";
import { GitHubIcon } from "@/components/sites/artcraft/Icons";
import { CRAFT_APPS } from "@/data/apps";

export const metadata: Metadata = {
  title: "ArtCraft Studio - Capable tools for artists",
  description:
    "ArtCraft Studio is our generative app: compose scenes yourself, then render them with the latest image and video models.",
};

const STUDIO_GALAXY_ITEMS = [
  { label: "2K Performance", src: "/videos/minimax-h3/posters/2k-performance.jpg" },
  { label: "Animated Poster", src: "/videos/minimax-h3/posters/animated-poster.jpg" },
  { label: "Opening Titles", src: "/videos/minimax-h3/posters/film-opening-titles.jpg" },
  { label: "Product Website", src: "/videos/minimax-h3/posters/product-website.jpg" },
  { label: "Advertising", src: "/videos/minimax-h3/posters/advertising-ecommerce.jpg" },
  { label: "Stereo Sound", src: "/videos/minimax-h3/posters/stereo-sound.jpg" },
  { label: "Sci-Fi", src: "/images/video-thumbnails/artcraft-sci-fi.png" },
  { label: "Knight Pose", src: "/images/video-thumbnails/artcraft-knight-pose.png" },
  { label: "Pirate", src: "/images/video-thumbnails/artcraft-pirate.png" },
];

const MARQUEE_ITEMS = [
  "Seedance 2.5",
  "Nano Banana 2",
  "Image to Location",
  "3D Compositing",
  "Character Posing",
  "Image to 3D Mesh",
  "Background Removal",
  "2D Compositing",
  "Mixed Assets",
];

const STUDIO_FEATURES = [
  {
    tag: "Worlds",
    num: "01",
    title: "Image to Location",
    desc: "Place virtual actors into physical environments. Establish single-location consistency and film multiple shots in a room without things disappearing.",
    video: "/videos/features/WorldLabs_Demo_2.webm",
  },
  {
    tag: "3D Compositing",
    num: "02",
    title: "Build scenes with depth",
    desc: "Use images, backdrops, foreground elements, and props in scenes with real depth. A couple of images blends naturally into a finished composition.",
    video: "/videos/features/Panel.webm",
  },
  {
    tag: "2D Compositing",
    num: "03",
    title: "Precise layered control",
    desc: "Combine images, background removal, layers, and simple drawing tools to compose a scene exactly the way you imagined it.",
    video: "/videos/features/Editor.webm",
  },
  {
    tag: "3D Mesh",
    num: "04",
    title: "Image to 3D Mesh",
    desc: "Turning images into 3D helps position elements exactingly. Block complex scenes with intentional geometry instead of fighting prompts.",
    video: "/videos/features/Make_3D.webm",
  },
  {
    tag: "Mixed Assets",
    num: "05",
    title: "Mix every kind of asset",
    desc: "Combine image cutouts, worlds, and 3D meshes in one canvas to lay out scenes with precision and intention.",
    video: "/videos/features/Mixed.webm",
  },
  {
    tag: "Posing",
    num: "06",
    title: "Character Posing",
    desc: 'Dynamically pose your characters to nail the precise character, scene, and camera blocking before calling "action".',
    video: "/videos/features/Character-Pose.webm",
  },
  {
    tag: "Cutouts",
    num: "07",
    title: "Background Removal",
    desc: "Instantly remove backgrounds from images to create assets for your scenes. Clean, precise, and ready for compositing.",
    video: "/videos/features/Background.webm",
  },
];

const COMMUNITY_FILMS = [
  { num: "01", href: "https://www.youtube.com/watch?v=HDdsKJl92H4", thumb: "https://i.ytimg.com/vi/HDdsKJl92H4/hqdefault.jpg" },
  { num: "02", href: "https://www.youtube.com/watch?v=oqoCWdOwr2U", thumb: "https://i.ytimg.com/vi/oqoCWdOwr2U/hqdefault.jpg" },
  { num: "03", href: "https://www.youtube.com/watch?v=H4NFXGMuwpY", thumb: "https://i.ytimg.com/vi/H4NFXGMuwpY/hqdefault.jpg" },
];

export default function StudioPage() {
  return (
    <>
      <section className="relative" id="hero">
        <div className="relative flex min-h-[calc(100svh-3rem)] flex-col">
          <HeroGalaxyCanvas items={STUDIO_GALAXY_ITEMS} isAppsMode={false} />

          <div className="pointer-events-none relative z-40 mx-auto flex w-full max-w-[1280px] flex-1 flex-col items-center justify-center px-6 py-36 md:px-10 md:py-10">
            <div className="relative flex w-full max-w-2xl flex-col items-center text-center" data-reveal-group="true">
              <div
                aria-hidden="true"
                className="absolute"
                style={{
                  inset: "-88px -128px",
                  background: "radial-gradient(closest-side, color-mix(in srgb, var(--bg) 78%, transparent), transparent)",
                }}
              />

              <Wordmark text="ARTCRAFT" fontSize="min(17.8cqw, 11.4vw)" />
              <h1
                className="relative mt-8 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl"
                data-reveal="true"
              >
                Capable tools <span className="font-serif italic font-normal">for artists</span>.
              </h1>

              <p className="relative mt-4 max-w-md text-lg leading-relaxed text-muted" data-reveal="true">
                ArtCraft Studio is our generative app: compose scenes yourself, then render them with the latest image
                and video models.
              </p>

              <div className="pointer-events-auto relative mt-8 flex flex-wrap items-center justify-center gap-3" data-reveal="true">
                <Link
                  href="/download"
                  data-cta=""
                  className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 text-[11px]"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  Download the studio
                </Link>
                <a
                  href="https://app.getartcraft.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
                >
                  Use on web
                </a>
              </div>

              <p className="pointer-events-auto relative mt-5 text-balance leading-relaxed text-muted" data-reveal="true">
                Looking for native desktop apps?{" "}
                <Link href="/apps" className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current">
                  See the Crafting Apps
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="pointer-events-none relative z-40 mx-auto w-full max-w-[1280px] px-6 pb-8 md:px-10">
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                href="https://github.com/storytold/artcraft"
                target="_blank"
                rel="noopener noreferrer"
                className="hud-label flex items-center gap-1.5 text-faint hover:text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Open source on GitHub
              </a>
              <p className="hud-label text-faint">macOS · Windows · Linux · Web</p>
              <p className="hud-label text-faint">No subscription required</p>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee border-t border-line bg-bg-sunken py-3">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-track items-center gap-8 pr-8">
            {MARQUEE_ITEMS.map((item) => (
              <span key={item} className="hud-label flex items-center gap-3 whitespace-nowrap text-muted">
                <span className="text-accent-ink">▪</span>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>

      <SectionFrame
        id="features"
        eyebrowNum="01"
        eyebrowTitle="Studio features"
        eyebrowRight="Real footage — captured in ArtCraft"
      >
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h2
            className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
            data-reveal="true"
          >
            The control that mere <span className="font-serif italic font-normal">words</span> cannot buy.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
            Text prompting is neat, but artists crave control. Compose the shot yourself — then let the model render
            it.
          </p>
        </div>

        <div className="grid gap-px border-t border-line bg-line md:grid-cols-2" data-reveal-group="true">
          {STUDIO_FEATURES.map((f) => (
            <article key={f.num} className="flex flex-col bg-bg" data-reveal="true">
              <div className="flex items-center justify-between border-b border-line px-6 py-3">
                <span className="hud-label text-accent-ink">{f.tag}</span>
                <span className="hud-label text-faint">{f.num}</span>
              </div>
              <div className="aspect-video overflow-hidden border-b border-line bg-bg-sunken">
                <video src={f.video} autoPlay loop muted playsInline className="h-full w-full object-cover" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{f.desc}</p>
              </div>
            </article>
          ))}

          <article className="flex flex-col justify-between bg-bg-sunken p-6 md:p-8" data-reveal="true">
            <div className="flex items-center justify-between">
              <span className="hud-label text-accent-ink">More in the app</span>
              <span className="hud-label text-faint">08</span>
            </div>
            <div className="my-12">
              <p className="hud-label text-faint">app.getartcraft.com</p>
              <h3 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-ink-strong">
                Launch the studio
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">
                Generate, edit, and compose with every model — right in your browser, no install needed.
              </p>
            </div>
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] bg-invert-bg text-invert-fg hover:opacity-80 h-12 px-6 text-[11px]"
            >
              Use on web
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </article>
        </div>
      </SectionFrame>

      <SectionFrame id="ownership" eyebrowNum="02" eyebrowTitle="Ownership" eyebrowRight="Free & open source">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h2
            className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
            data-reveal="true"
          >
            Stop <span className="font-serif italic font-normal">renting</span> from websites.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
            ArtCraft is yours to own and keep, forever. No subscriptions needed, no aggregator middleman, no rent
            payments.
          </p>
        </div>

        <div className="grid gap-px border-t border-line bg-line md:grid-cols-3" data-reveal-group="true">
          <div className="bg-bg p-6 md:p-8" data-reveal="true">
            <p className="hud-label text-faint">A</p>
            <h3 className="mt-6 font-display text-2xl font-medium text-ink-strong">Open source</h3>
            <p className="mt-2 leading-relaxed text-muted">
              The whole studio is on GitHub. Read it, fork it, make it yours.
            </p>
            <a
              href="https://github.com/storytold/artcraft"
              target="_blank"
              rel="noopener noreferrer"
              className="hud-label mt-6 inline-flex items-center gap-1.5 text-ink underline"
            >
              View source <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="bg-bg p-6 md:p-8" data-reveal="true">
            <p className="hud-label text-faint">B</p>
            <h3 className="mt-6 font-display text-2xl font-medium text-ink-strong">Yours forever</h3>
            <p className="mt-2 leading-relaxed text-muted">
              ArtCraft is yours to own and keep, forever. No rent payments.
            </p>
          </div>
          <div className="bg-bg p-6 md:p-8" data-reveal="true">
            <p className="hud-label text-faint">C</p>
            <h3 className="mt-6 font-display text-2xl font-medium text-ink-strong">No middleman</h3>
            <p className="mt-2 leading-relaxed text-muted">
              No aggregator between you and the models. Your work stays yours.
            </p>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="made-with" eyebrowNum="03" eyebrowTitle="Proof" eyebrowRight="From the community">
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h2
            className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
            data-reveal="true"
          >
            Made <span className="font-serif italic font-normal">with</span> ArtCraft.
          </h2>
        </div>

        <div className="grid gap-px border-t border-line bg-line md:grid-cols-3" data-reveal-group="true">
          {COMMUNITY_FILMS.map((film) => (
            <a
              key={film.num}
              href={film.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block bg-bg"
              data-reveal="true"
            >
              <div className="aspect-video overflow-hidden bg-bg-sunken">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={film.thumb}
                  alt={`Community film ${film.num}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line px-6 py-4">
                <span className="hud-label text-muted">Community film {film.num}</span>
                <span className="hud-label inline-flex items-center gap-1.5 text-ink">
                  <Play className="h-3.5 w-3.5 fill-current" /> Play
                </span>
              </div>
            </a>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="start">
        <div className="px-6 py-16 text-center md:px-10 md:py-20">
          <p className="hud-label text-faint">Free · Open source · No subscription</p>
          <h2
            className="mt-6 font-display text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-ink-strong sm:text-6xl"
            data-reveal="true"
          >
            Start <span className="font-serif italic font-normal">crafting</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            ArtCraft makes two things: the Crafting Apps and ArtCraft Studio. Pick the one that fits your work, or get
            both.
          </p>
        </div>

        <div className="grid gap-px border-t border-line bg-line lg:grid-cols-2">
          <div className="flex flex-col justify-between bg-bg p-6 md:p-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="hud-label text-accent-ink">Crafting Apps</span>
                <span className="hud-label text-faint">Native desktop apps</span>
              </div>
              <div className="mt-6 flex items-center gap-2">
                {CRAFT_APPS.slice(0, 6).map((a) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={a.slug} src={a.icon} alt="" className="h-9 w-9" />
                ))}
                <span className="hud-label ml-2 text-faint">+ 11</span>
              </div>
              <h3 className="mt-6 font-display text-3xl font-medium text-ink-strong">
                Desktop apps for every craft.
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                Seventeen native, open-source apps for image editing, vector illustration, video, page layout, audio and
                more. ArtCraft Launcher installs them all and keeps them up to date.
              </p>
            </div>
            <div className="mt-8">
              <LauncherDownloadButton
                secondaryAction={
                  <Link
                    href="/apps"
                    className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] border border-line-strong bg-bg text-ink hover:bg-invert-bg hover:text-invert-fg h-12 px-6 text-[11px]"
                  >
                    Explore the apps
                  </Link>
                }
              />
            </div>
          </div>

          <div className="flex flex-col justify-between bg-bg-sunken p-6 md:p-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="hud-label text-accent-ink">ArtCraft Studio</span>
                <span className="hud-label text-faint">Generative AI</span>
              </div>
              <div className="mt-6 flex h-9 items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/artcraft-icon.svg" alt="" className="themed-logo h-7 w-auto" />
              </div>
              <h3 className="mt-6 font-display text-3xl font-medium text-ink-strong">
                Generative AI for images and video.
              </h3>
              <p className="mt-3 leading-relaxed text-muted">
                Compose scenes on the canvas and in 3D, then render them with the latest image and video models. On your
                desktop or in the browser.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/download"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] bg-invert-bg text-invert-fg hover:opacity-80 h-12 px-6 text-[11px]"
              >
                <ArrowDownToLine className="h-4 w-4" />
                Download the studio
              </Link>
              <a
                href="https://app.getartcraft.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] border border-line-strong bg-bg text-ink hover:bg-invert-bg hover:text-invert-fg h-12 px-6 text-[11px]"
              >
                Use on web
              </a>
            </div>
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
