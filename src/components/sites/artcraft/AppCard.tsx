import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CraftApp } from "@/data/apps";

export function AppCard({ app }: { app: CraftApp }) {
  return (
    <Link
      className={`group relative flex h-full flex-col bg-bg ${app.colorClass}`}
      data-reveal="true"
      data-track="app_select"
      data-track-app_name={app.slug}
      href={`/apps/${app.slug}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-(--app) transition-transform duration-300 group-hover:scale-x-100"
      />
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3">
        <span className="hud-label bg-(--app) px-2 py-1 font-bold text-black">{app.num}</span>
        <p className="hud-label truncate text-faint">{app.category}</p>
      </div>

      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-sunken">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={app.cardHeroAlt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          decoding="async"
          loading="lazy"
          src={app.cardHeroImage}
        />
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="relative -mt-9 h-18 w-18 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-out group-hover:-translate-y-1"
          decoding="async"
          height={256}
          loading="lazy"
          src={app.icon}
          width={256}
        />

        <h3 className="mt-4 leading-none">
          <span className="font-display text-3xl font-medium tracking-[-0.03em] text-ink-strong">
            {app.splitParts.map((part, idx) =>
              part.accent ? (
                <span key={idx} className="text-(--app-ink,var(--accent-ink))">
                  {part.text}
                </span>
              ) : (
                <span key={idx}>{part.text}</span>
              )
            )}
          </span>
        </h3>

        <p className="mt-3 leading-relaxed text-muted">{app.shortDesc}</p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {app.badges.map((badge, i) => {
            const isPrimary = i < 2;
            return (
              <div
                key={badge}
                className={`flex w-fit items-center gap-1 rounded-none border border-line bg-bg-sunken px-1.5 py-px font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
                  isPrimary ? "text-(--app-ink)" : "text-muted"
                }`}
              >
                {badge}
              </div>
            );
          })}
        </div>

        <span className="hud-label mt-auto flex items-center gap-1.5 pt-6 text-muted group-hover:text-ink">
          Explore {app.name}
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Link>
  );
}
