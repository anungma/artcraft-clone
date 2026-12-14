import type { Metadata } from "next";
import Link from "next/link";
import { CRAFT_APPS } from "@/data/apps";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { AppCard } from "@/components/sites/artcraft/AppCard";
import { PrinciplesSection } from "@/components/sites/artcraft/PrinciplesSection";
import { LauncherDownloadButton } from "@/components/sites/artcraft/LauncherDownloadButton";
import { ShareRow } from "@/components/sites/artcraft/ShareRow";
import { DiscordIcon, GitHubIcon } from "@/components/sites/artcraft/Icons";

export const metadata: Metadata = {
  title: "Crafting Apps: open-source creative tools - ArtCraft",
  description:
    "Seventeen native, open-source creative apps written from scratch in pure Rust: PhotoCraft, VectorCraft, FilmCraft, LightCraft, PdfCraft, and more.",
};

export default function AppsPage() {
  return (
    <>
      <SectionFrame
        id="apps"
        topRule={false}
        eyebrowNum="01"
        eyebrowTitle="Crafting Apps"
        eyebrowRight="Seventeen apps · Open source · Pure Rust"
      >
        <div className="px-6 py-14 md:px-10 md:py-20 xl:flex xl:items-center xl:justify-between xl:gap-12">
          <div className="min-w-0">
            <h1
              className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
              data-reveal="true"
            >
              Seventeen apps.{" "}
              <span className="whitespace-nowrap">
                One <span className="text-(--app-ink,var(--accent-ink))">craft</span>.
              </span>
            </h1>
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
            <div className="mt-8" data-reveal="true">
              <ShareRow
                url="https://getartcraft.com/apps"
                title="Crafting Apps: seventeen open-source creative apps from ArtCraft"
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
                className={`group flex w-18 flex-col items-center gap-2 sm:w-20 ${app.colorClass}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt=""
                  className="h-14 w-14 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:h-20 sm:w-20"
                  decoding="async"
                  height={256}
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
