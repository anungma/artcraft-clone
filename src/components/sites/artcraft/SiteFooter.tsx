import Link from "next/link";
import { CRAFT_APPS } from "@/data/apps";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1280px] border-x border-line">
        <div className="grid gap-px bg-line md:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div className="bg-bg p-6 md:col-span-4 md:p-10 lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="ArtCraft" className="themed-logo h-8 w-auto" src="/artcraft-icon.svg" />
            <p className="mt-4 max-w-xs leading-relaxed text-muted">
              Capable open source tools: the Craft Apps and ArtCraft Studio, our AI image and video app.
            </p>
            <a className="hud-label mt-6 inline-block text-faint hover:text-ink" href="mailto:hello@storyteller.ai">
              hello@storyteller.ai
            </a>
          </div>

          <nav aria-label="ArtCraft Studio" className="bg-bg p-6 md:p-8">
            <p className="hud-label text-faint">ArtCraft Studio</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><Link className="text-muted hover:text-ink" href="/studio">Overview</Link></li>
              <li><Link className="text-muted hover:text-ink" href="/download">Download</Link></li>
              <li><Link className="text-muted hover:text-ink" href="/pricing">Pricing</Link></li>
              <li>
                <a className="text-muted hover:text-ink" href="https://app.getartcraft.com/" rel="noopener noreferrer" target="_blank">
                  Use on web
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Craft Apps" className="bg-bg p-6 md:p-8">
            <p className="hud-label text-faint">Craft Apps</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><Link className="text-muted hover:text-ink" href="/apps">All Craft Apps</Link></li>
              {CRAFT_APPS.map((app) => (
                <li key={app.slug}>
                  <Link className="text-muted hover:text-ink" href={`/apps/${app.slug}`}>
                    {app.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources" className="bg-bg p-6 md:p-8">
            <p className="hud-label text-faint">Resources</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><Link className="text-muted hover:text-ink" href="/linux">Linux Repositories</Link></li>
              <li>
                <Link className="text-muted hover:text-ink" href="/wiki">
                  Wiki
                </Link>
              </li>
              <li><Link className="text-muted hover:text-ink" href="/tutorials">Tutorials</Link></li>
              <li><Link className="text-muted hover:text-ink" href="/news">News</Link></li>
              <li><Link className="text-muted hover:text-ink" href="/faq">FAQ</Link></li>
              <li><Link className="text-muted hover:text-ink" href="/press-kit">Press Kit</Link></li>
              <li><Link className="text-muted hover:text-ink" href="/support">Support</Link></li>
            </ul>
          </nav>

          <nav aria-label="Community" className="bg-bg p-6 md:p-8">
            <p className="hud-label text-faint">Community</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><a className="text-muted hover:text-ink" href="https://discord.gg/artcraft" rel="noopener noreferrer" target="_blank">Discord</a></li>
              <li><a className="text-muted hover:text-ink" href="https://github.com/storytold/artcraft" rel="noopener noreferrer" target="_blank">GitHub</a></li>
              <li><a className="text-muted hover:text-ink" href="https://www.youtube.com/@OfficialArtCraftStudios" rel="noopener noreferrer" target="_blank">YouTube</a></li>
              <li><a className="text-muted hover:text-ink" href="https://www.instagram.com/get_artcraft" rel="noopener noreferrer" target="_blank">Instagram</a></li>
              <li><a className="text-muted hover:text-ink" href="https://www.tiktok.com/@artcraft.studios" rel="noopener noreferrer" target="_blank">TikTok</a></li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-line px-6 py-4 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="hud-label text-faint">© 2026 ArtCraft</p>
          <p className="hud-label text-faint">Free and open source</p>
        </div>
      </div>
    </footer>
  );
}
