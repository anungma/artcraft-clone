import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { CRAFT_APPS } from "@/data/apps";
import { HeroGalaxyCanvas } from "@/components/sites/artcraft/HeroGalaxyCanvas";
import { Wordmark } from "@/components/sites/artcraft/Wordmark";
import { LauncherDownloadButton } from "@/components/sites/artcraft/LauncherDownloadButton";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { AppCard } from "@/components/sites/artcraft/AppCard";
import { PrinciplesSection } from "@/components/sites/artcraft/PrinciplesSection";
import { DiscordIcon, GitHubIcon } from "@/components/sites/artcraft/Icons";

const HERO_CARDS = CRAFT_APPS.map((a) => ({
  label: a.name,
  src: a.icon,
  href: `/apps/${a.slug}`,
}));

export default function Home() {
  return (
    <>
      <section className="relative" id="hero">
        <div className="relative flex min-h-[calc(100svh-3rem)] flex-col">
          <HeroGalaxyCanvas items={HERO_CARDS} isAppsMode={true} />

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
                Capable open source tools.
              </h1>

              <p className="relative mt-4 max-w-md text-lg leading-relaxed text-muted" data-reveal="true">
                ArtCraft builds open source tools, free to use. We pride ourselves on freedom of control and expression.
              </p>

              <div className="pointer-events-auto relative mt-8 flex justify-center" data-reveal="true">
                <LauncherDownloadButton
                  centered={true}
                  secondaryAction={
                    <Link
                      href="#apps"
                      data-cta=""
                      className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
                    >
                      <LayoutGrid aria-hidden="true" className="h-4 w-4" />
                      Explore Crafting Apps
                    </Link>
                  }
                />
              </div>

              <p className="pointer-events-auto relative mt-5 text-balance leading-relaxed text-muted" data-reveal="true">
                Looking for AI images and video?{" "}
                <Link
                  href="/studio"
                  className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-current"
                >
                  See ArtCraft Studio
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="pointer-events-none relative z-40 mx-auto w-full max-w-[1280px] px-6 pb-8 md:px-10">
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                href="https://github.com/storytold"
                target="_blank"
                rel="noopener noreferrer"
                className="hud-label flex items-center gap-1.5 text-faint hover:text-ink"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                Open source on GitHub
              </a>
              <p className="hud-label text-faint">macOS · Windows · Linux</p>
              <p className="hud-label text-faint">No subscription required</p>
            </div>
          </div>
        </div>
      </section>

      <SectionFrame
        id="apps"
        eyebrowNum="01"
        eyebrowTitle="Crafting Apps"
        eyebrowRight="Seventeen apps · Open source · Pure Rust"
      >
        <div className="px-6 py-14 md:px-10 md:py-20 xl:flex xl:items-center xl:justify-between xl:gap-12">
          <div className="min-w-0">
            <h2
              className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
              data-reveal="true"
            >
              Seventeen apps.{" "}
              <span className="whitespace-nowrap">
                One <span className="text-(--app-ink,var(--accent-ink))">craft</span>.
              </span>
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
              Image editing, vector illustration, video, photography, PDFs, motion graphics, 2D animation, page layout,
              interface design, 3D texture painting, procedural materials, word processing, audio, presentations, CAD and
              spreadsheets. Native, open-source apps from the ArtCraft team, built in Rust and free to use.
            </p>
            <div className="mt-8" data-reveal="true">
              <LauncherDownloadButton
                secondaryAction={
                  <>
                    <a
                      href="https://discord.gg/artcraft"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta=""
                      className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
                    >
                      <DiscordIcon className="h-4 w-4" />
                      Join the Discord
                    </a>
                    <a
                      href="https://github.com/storytold"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta=""
                      className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      View on GitHub
                    </a>
                  </>
                }
              />
            </div>
          </div>

          <nav
            aria-label="Crafting Apps"
            className="mt-12 flex w-81 flex-wrap justify-center gap-x-3 gap-y-6 sm:w-145 sm:gap-x-5 lg:w-220 xl:mt-0 xl:w-145 xl:shrink-0"
            data-reveal="true"
          >
            {CRAFT_APPS.map((app) => (
              <Link
                key={app.slug}
                href={`/apps/${app.slug}`}
                data-track="app_select"
                data-track-app_name={app.slug}
                className={`group flex w-18 flex-col items-center gap-2 sm:w-20 ${app.colorClass}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt=""
                  className="h-14 w-14 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:h-20 sm:w-20"
                  decoding="async"
                  height={256}
                  loading="eager"
                  src={app.icon}
                  width={256}
                />
                <span className="text-center text-xs font-medium text-muted group-hover:text-(--app-ink)">
                  {app.name}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </SectionFrame>

      <SectionFrame id="lineup" eyebrowNum="02" eyebrowTitle="The lineup" eyebrowRight="Pick a craft to explore">
        <div className="grid gap-px bg-line sm:grid-cols-2 xl:grid-cols-4" data-reveal-group="true">
          {CRAFT_APPS.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}

          <div
            className="flex flex-col gap-8 bg-bg p-6 md:p-8 xl:col-span-3 xl:flex-row xl:items-end xl:justify-between"
            data-reveal="true"
          >
            <div>
              <p className="hud-label text-faint">Next up</p>
              <h3 className="mt-4 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong">
                More crafts <span className="text-(--app-ink,var(--accent-ink))">on the way</span>.
              </h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">
                Tell us what to rebuild next, test early builds and follow development with the team in the ArtCraft
                Discord.
              </p>
            </div>
            <a
              className="mt-auto inline-flex w-fit shrink-0 self-start items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 px-4 py-2 text-[11px] xl:mt-0 xl:self-auto"
              data-cta=""
              href="https://discord.gg/artcraft"
              rel="noopener noreferrer"
              target="_blank"
            >
              <DiscordIcon className="h-4 w-4" />
              Join Discord
            </a>
          </div>
        </div>
      </SectionFrame>

      <PrinciplesSection />

      <SectionFrame id="studio" eyebrowNum="04" eyebrowTitle="ArtCraft Studio" eyebrowRight="Generative images & video">
        <div className="flex flex-col items-center bg-bg-sunken px-6 py-16 text-center md:px-10 md:py-24">
          <p className="hud-label text-accent-ink" data-reveal="true">
            Also from ArtCraft
          </p>
          <h2
            className="mt-6 max-w-3xl text-balance font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
            data-reveal="true"
          >
            The AI studio for <span className="font-serif italic font-normal">images and video</span>.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
            ArtCraft Studio is our generative app: compose scenes yourself, then render them with the latest image and
            video models. On your desktop or in the browser.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3" data-reveal="true">
            <Link
              className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 text-[11px]"
              data-cta=""
              href="/studio"
            >
              Explore the studio
            </Link>
            <a
              className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
              data-cta=""
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Use on web
            </a>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="start">
        <div className="flex flex-col items-center px-6 py-20 text-center md:py-28">
          <p className="hud-label text-faint">Open source · Free</p>
          <h2
            className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-ink-strong sm:text-6xl md:text-7xl"
            data-reveal="true"
          >
            Build it <span className="text-(--app-ink,var(--accent-ink))">with us</span>.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Early builds, roadmaps and the people making the Crafting Apps all live in the ArtCraft Discord.
          </p>
          <div className="mt-10">
            <a
              className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 text-[11px]"
              data-cta=""
              href="https://discord.gg/artcraft"
              rel="noopener noreferrer"
              target="_blank"
            >
              <DiscordIcon className="h-4 w-4" />
              Join the Discord
            </a>
          </div>
        </div>
      </SectionFrame>
    </>
  );
}
