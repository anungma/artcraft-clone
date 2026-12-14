import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDownToLine, ArrowUpRight, BookOpen, Terminal } from "lucide-react";
import { CRAFT_APPS } from "@/data/apps";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";
import { AppCard } from "@/components/sites/artcraft/AppCard";
import { LauncherDownloadButton } from "@/components/sites/artcraft/LauncherDownloadButton";
import { ShareRow } from "@/components/sites/artcraft/ShareRow";
import { AppleIcon, CpuIcon } from "@/components/sites/artcraft/IconsFallback";
import { DiscordIcon, GitHubIcon, WindowsIcon } from "@/components/sites/artcraft/Icons";

export function generateStaticParams() {
  return CRAFT_APPS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = CRAFT_APPS.find((a) => a.slug === slug);
  if (!app) return { title: "App not found - ArtCraft" };
  return {
    title: `${app.name}: ${app.shortDesc} - ArtCraft`,
    description: app.heroSubtitle,
  };
}

export default async function CraftAppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const appIndex = CRAFT_APPS.findIndex((a) => a.slug === slug);
  if (appIndex === -1) notFound();

  const app = CRAFT_APPS[appIndex];
  const siblings = CRAFT_APPS.filter((a) => a.slug !== app.slug).slice(0, 4);

  const webLink = app.heroLinks.find((l) => l.label.toLowerCase().includes("try") || l.label.toLowerCase().includes("web"));
  const docsLink = app.heroLinks.find((l) => l.label.toLowerCase().includes("doc"));

  return (
    <div className={app.colorClass}>
      <SectionFrame
        id={app.slug}
        topRule={false}
        eyebrowNum={app.num}
        eyebrowTitle={app.name}
        eyebrowRight={app.eyebrowRight || `${app.category} · ${app.status}`}
      >
        <div className="flex flex-col items-center px-6 py-14 text-center md:px-10 md:py-20" data-reveal-group="true">
          <div className="mb-6" data-reveal="true">
            <span className="flex flex-col items-center gap-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                className="h-24 w-24 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] md:h-28 md:w-28"
                decoding="async"
                fetchPriority="high"
                height={256}
                src={app.icon}
                width={256}
              />
              <span className="flex items-center gap-3">
                <span className="hud-label bg-(--app) px-2 py-1 font-bold text-black">{app.num}</span>
                <span className="font-display text-2xl font-medium tracking-[-0.03em] text-ink-strong">
                  {app.splitParts.map((part, i) =>
                    part.accent ? (
                      <span key={i} className="text-(--app-ink,var(--accent-ink))">
                        {part.text}
                      </span>
                    ) : (
                      <span key={i}>{part.text}</span>
                    )
                  )}
                </span>
              </span>
            </span>
          </div>

          <h1
            className="max-w-4xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl lg:text-7xl"
            data-reveal="true"
          >
            {app.h1Parts.map((part, i) =>
              part.accent ? (
                <span key={i} className="text-(--app-ink,var(--accent-ink))">
                  {part.text}
                </span>
              ) : (
                <span key={i}>{part.text}</span>
              )
            )}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted" data-reveal="true">
            {app.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3" data-reveal="true">
            <a
              href="#get-it"
              data-cta=""
              className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap duration-150 bg-invert-bg text-invert-fg transition-opacity hover:opacity-80 h-12 px-6 text-[11px]"
            >
              <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
              Download {app.name}
            </a>

            {webLink && (
              <a
                href={webLink.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
              >
                {webLink.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            {docsLink && (
              <Link
                href={docsLink.href}
                className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
              >
                <BookOpen className="h-4 w-4" />
                Documentation
              </Link>
            )}

            {app.githubRepo && (
              <a
                href={app.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-12 px-6 text-[11px]"
              >
                <GitHubIcon className="h-4 w-4" />
                View on GitHub
              </a>
            )}
          </div>

          <div className="mt-6" data-reveal="true">
            <ShareRow url={`https://getartcraft.com/apps/${app.slug}`} title={`${app.name}: ${app.shortDesc}`} centered />
          </div>

          {app.pageHeroImage && (
            <div
              className="mt-12 w-full overflow-hidden border border-line bg-bg-sunken aspect-[16/10]"
              data-reveal="true"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={app.pageHeroImage}
                alt={app.pageHeroAlt}
                className="h-full w-full object-cover"
                decoding="async"
              />
            </div>
          )}
        </div>
      </SectionFrame>

      {app.highlights.length > 0 && (
        <SectionFrame id="highlights" eyebrowNum="02" eyebrowTitle="Highlights" eyebrowRight={app.category}>
          <div className="px-6 py-14 md:px-10 md:py-20">
            <h2
              className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
              data-reveal="true"
            >
              What&apos;s <span className="text-(--app-ink,var(--accent-ink))">inside</span>.
            </h2>
          </div>
          <ol className="grid gap-px border-t border-line bg-line md:grid-cols-3" data-reveal-group="true">
            {app.highlights.map((h) => (
              <li key={h.num} className="bg-bg p-6 md:p-8" data-reveal="true">
                <div className="flex items-center justify-between gap-4">
                  <span className="h-2.5 w-2.5 bg-(--app)" />
                  <p className="hud-label text-faint">{h.num}</p>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">
                  {h.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted">{h.desc}</p>
              </li>
            ))}
          </ol>
        </SectionFrame>
      )}

      {app.gallery.length > 0 && (
        <SectionFrame id="gallery" eyebrowNum="03" eyebrowTitle="Screenshots" eyebrowRight={`Captured in ${app.name}`}>
          <div className="grid gap-px bg-line md:grid-cols-2" data-reveal-group="true">
            {app.gallery.map((item, idx) => (
              <figure key={idx} className={`bg-bg ${item.span2 ? "md:col-span-2" : ""}`} data-reveal="true">
                {item.videoSrc ? (
                  <div className="relative aspect-[16/10] overflow-hidden bg-bg-sunken">
                    <video
                      src={item.videoSrc}
                      poster={item.poster || undefined}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <a
                    className="group relative block aspect-[16/10] overflow-hidden bg-bg-sunken"
                    href={item.href || item.imgSrc}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={item.imgAlt}
                      className="h-full w-full object-cover"
                      decoding="async"
                      loading="lazy"
                      src={item.imgSrc}
                    />
                    <span className="hud-label absolute right-3 bottom-3 flex items-center gap-1 bg-bg/80 px-2 py-1 text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      Full size
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </a>
                )}
                {item.caption && (
                  <figcaption className="border-t border-line px-6 py-4 text-sm text-muted">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </SectionFrame>
      )}

      <SectionFrame id="get-it" eyebrowNum="04" eyebrowTitle={`Get ${app.name}`} eyebrowRight="Free · Open source">
        <div className="grid gap-px bg-line lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]" data-reveal="true">
          <div className="flex flex-col bg-bg p-6 md:p-10">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" className="themed-logo h-5 w-5" src="/artcraft-icon.svg" />
              </span>
              <p className="hud-label text-(--app-ink,var(--accent-ink))">Option 1 · Recommended</p>
            </div>
            <h3 className="mt-6 font-display text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-ink-strong sm:text-4xl">
              Get {app.name} with the <span className="text-(--app-ink,var(--accent-ink))">Launcher</span>.
            </h3>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              ArtCraft Launcher installs {app.name} and every other Crafting App from one place, picks the right build
              for your computer and keeps them all up to date. Install it once and every update is a click away.
            </p>
            <div className="mt-8">
              <LauncherDownloadButton />
            </div>
          </div>

          <div className="flex flex-col justify-between bg-bg p-6 md:p-10">
            <div>
              <p className="hud-label text-faint">Option 2 · Standalone</p>
              <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">
                Just {app.name}? Download it <span className="text-(--app-ink,var(--accent-ink))">standalone</span>.
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                These installers add {app.name} on its own, without the launcher. Come back here for new versions, or
                install the launcher later and it will find {app.name} and keep it updated.
              </p>
            </div>
            {app.githubRepo && (
              <a
                href={app.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="hud-label mt-8 inline-flex items-center gap-1.5 text-muted hover:text-ink"
              >
                <GitHubIcon className="h-4 w-4" />
                View source on GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {app.platforms.length > 0 && (
          <div className="grid gap-px border-t border-line bg-line md:grid-cols-2 xl:grid-cols-4">
            {app.platforms.map((plat, idx) => (
              <article key={plat.platform} className="flex min-w-0 flex-col bg-bg" data-reveal="true">
                <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-2.5 md:px-8">
                  <p className="hud-label text-muted">Platform</p>
                  <p className="hud-label text-faint">{String(idx + 1).padStart(2, "0")}</p>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center border border-line text-ink">
                      {plat.platform === "macOS" && <AppleIcon className="h-5 w-5" />}
                      {plat.platform === "Windows" && <WindowsIcon className="h-5 w-5" />}
                      {plat.platform === "Linux" && <Terminal className="h-5 w-5" />}
                      {plat.platform !== "macOS" && plat.platform !== "Windows" && plat.platform !== "Linux" && (
                        <CpuIcon className="h-5 w-5" />
                      )}
                    </span>
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">
                      {plat.platform}
                    </h3>
                  </div>

                  <p className="mt-5 text-sm text-ink">{plat.primaryLabel}</p>
                  <p className="mt-1 text-sm text-muted">{plat.primaryDesc}</p>

                  {plat.primaryHref && (
                    <a
                      href={plat.primaryHref}
                      data-cta=""
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-none font-mono font-bold uppercase tracking-[0.12em] transition-colors duration-150 invert-block border border-line-strong bg-bg text-ink hover:border-transparent h-10 px-4 text-[11px]"
                    >
                      <ArrowDownToLine className="h-4 w-4" />
                      Standalone for {plat.platform}
                    </a>
                  )}

                  {plat.otherFiles.length > 0 && (
                    <>
                      <p className="hud-label mt-8 text-faint">
                        Other {app.name} files for {plat.platform}
                      </p>
                      <ul className="mt-2 border-t border-line">
                        {plat.otherFiles.map((f) => (
                          <li key={f.href} className="border-b border-line">
                            <a
                              href={f.href}
                              title={f.fileName}
                              className="group/file flex items-center justify-between gap-4 py-3 hover:bg-bg-sunken"
                            >
                              <span className="min-w-0">
                                <span className="block text-sm text-ink">{f.label}</span>
                                <span className="block text-sm text-muted">{f.description}</span>
                                <span className="mt-1 block truncate font-mono text-[11px] text-faint">
                                  {f.fileName}
                                </span>
                              </span>
                              <ArrowDownToLine className="h-4 w-4 shrink-0 text-muted group-hover/file:text-ink" />
                            </a>
                          </li>
                        ))}
                      </ul>
                      {plat.platform === "Linux" && (
                        <Link
                          href="/linux"
                          className="hud-label mt-4 inline-flex items-center gap-1.5 text-muted hover:text-ink"
                        >
                          Package repositories (Flatpak, APT &amp; RPM) →
                        </Link>
                      )}
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </SectionFrame>

      <SectionFrame id="family" eyebrowNum="05" eyebrowTitle="The family" eyebrowRight="Crafting Apps">
        <div className="flex flex-col gap-4 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-10 md:py-16">
          <h2
            className="max-w-2xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl"
            data-reveal="true"
          >
            More from the <span className="text-(--app-ink,var(--accent-ink))">family</span>.
          </h2>
          <Link className="hud-label flex items-center gap-1.5 text-muted hover:text-ink" href="/apps">
            All Crafting Apps
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-px border-t border-line bg-line md:grid-cols-2 xl:grid-cols-4" data-reveal-group="true">
          {siblings.map((sib) => (
            <AppCard key={sib.slug} app={sib} />
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="start">
        <div className="flex flex-col items-center px-6 py-20 text-center md:py-28">
          <p className="hud-label text-faint">Open source · Free</p>
          <h2
            className="mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-ink-strong sm:text-6xl md:text-7xl"
            data-reveal="true"
          >
            Help shape{" "}
            <span className="font-display font-medium tracking-[-0.03em] text-ink-strong">
              {app.splitParts.map((part, i) =>
                part.accent ? (
                  <span key={i} className="text-(--app-ink,var(--accent-ink))">
                    {part.text}
                  </span>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </span>
            .
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Report bugs, request features and get early builds of {app.name} in the ArtCraft Discord.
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
    </div>
  );
}
