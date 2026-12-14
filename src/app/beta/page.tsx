"use client";

import { useState } from "react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

export default function BetaPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <SectionFrame id="beta" topRule={false} eyebrowNum="01" eyebrowTitle="ArtCraft beta" eyebrowRight="Takes about a minute">
      <div className="px-6 py-14 md:px-10 md:py-20">
        <h1
          className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
          data-reveal="true"
        >
          Join the <span className="text-accent-ink">early beta</span>.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
          We&apos;re looking to select a few to join the early beta.
        </p>

        {submitted ? (
          <div className="mt-10 max-w-xl border border-line bg-bg-raised p-8">
            <p className="hud-label text-accent-ink">Request received</p>
            <h2 className="mt-3 font-display text-2xl font-medium text-ink-strong">Thanks for applying.</h2>
            <p className="mt-2 text-muted">We&apos;ll reach out by email if your project is selected for this wave.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-10 grid max-w-xl gap-6 border border-line bg-bg-raised p-6 md:p-8"
          >
            <label className="flex flex-col gap-2">
              <span className="hud-label text-muted">App name</span>
              <input
                type="text"
                required
                placeholder="PhotoCraft / VectorCraft / Custom"
                className="border border-line bg-bg px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="hud-label text-muted">Email</span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="border border-line bg-bg px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="hud-label text-muted">Repo</span>
              <input
                type="url"
                placeholder="https://github.com/..."
                className="border border-line bg-bg px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="hud-label text-muted">Description</span>
              <textarea
                rows={4}
                placeholder="Tell us what you are building or testing"
                className="border border-line bg-bg px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="hud-label text-muted">Website</span>
              <input
                type="url"
                placeholder="https://..."
                className="border border-line bg-bg px-3 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </label>
            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex h-12 w-fit cursor-pointer items-center justify-center bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
              >
                Request access
              </button>
              <p className="text-xs text-faint">We only use this to contact you about the beta.</p>
            </div>
          </form>
        )}
      </div>
    </SectionFrame>
  );
}
