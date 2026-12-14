"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { SectionFrame } from "@/components/sites/artcraft/SectionFrame";

const PLANS = [
  {
    id: "basic",
    num: "01",
    name: "Basic",
    eyebrow: "Plan",
    desc: "For getting started",
    monthlyPrice: 10,
    yearlyMonthlyPrice: 8,
    yearlyBilled: 96,
    yearlySave: 24,
    highlight: false,
    cta: "Get Basic",
    features: [
      "1,000 credits / month",
      "~250 Nano Banana images",
      "~67 Nano Banana Pro images",
      "~33 Nano Banana Pro 4K images",
      "~200 GPT-Image-1.5 images",
      "~63 seconds Seedance 2.0 video",
      "~45 seconds Kling 3.0 Pro video",
      "You own ArtCraft forever",
    ],
  },
  {
    id: "pro",
    num: "02",
    name: "Pro",
    eyebrow: "Most popular",
    desc: "For serious creators",
    monthlyPrice: 35,
    yearlyMonthlyPrice: 28,
    yearlyBilled: 336,
    yearlySave: 84,
    highlight: true,
    cta: "Get Pro",
    features: [
      "3,750 credits / month",
      "~938 Nano Banana images",
      "~250 Nano Banana Pro images",
      "~125 Nano Banana Pro 4K images",
      "~750 GPT-Image-1.5 images",
      "~234 seconds Seedance 2.0 video",
      "~167 seconds Kling 3.0 Pro video",
      "You own ArtCraft forever",
    ],
  },
  {
    id: "max",
    num: "03",
    name: "Max",
    eyebrow: "Best value",
    desc: "For studios and power users",
    monthlyPrice: 60,
    yearlyMonthlyPrice: 48,
    yearlyBilled: 576,
    yearlySave: 144,
    highlight: false,
    cta: "Get Max",
    features: [
      "6,600 credits / month",
      "~1,650 Nano Banana images",
      "~440 Nano Banana Pro images",
      "~220 Nano Banana Pro 4K images",
      "~1,320 GPT-Image-1.5 images",
      "~413 seconds Seedance 2.0 video",
      "~295 seconds Kling 3.0 Pro video",
      "You own ArtCraft forever",
    ],
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <div id="pricing">
      <div className="border-b border-line bg-bg-sunken px-6 py-3 text-center">
        <p className="hud-label text-ink">
          Limited-time offer · Save <span className="text-accent-ink">20%</span> on every plan, monthly or yearly — lock
          in the lowest price today.
        </p>
      </div>

      <SectionFrame
        id="pricing-hero"
        topRule={false}
        eyebrowNum="01"
        eyebrowTitle="Pricing"
        eyebrowRight="Free & open source · Subscriptions optional†"
      >
        <div className="px-6 py-14 md:px-10 md:py-20">
          <h1
            className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
            data-reveal="true"
          >
            Create without <span className="text-accent-ink">limits</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
            Get a ton of generations and invest in a tool you&apos;ll always own. Your subscription helps keep ArtCraft
            free and open for everyone.
          </p>
        </div>
      </SectionFrame>

      <SectionFrame
        id="plans"
        eyebrowNum="02"
        eyebrowTitle="Choose your plan"
        eyebrowRight="Every paid plan includes video credits"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5 md:px-10">
          <div className="inline-flex border border-line bg-bg-sunken p-1">
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`hud-label cursor-pointer px-4 py-2 transition-colors ${
                yearly ? "bg-invert-bg text-invert-fg" : "text-muted hover:text-ink"
              }`}
            >
              Yearly <span className="ml-1 opacity-75">· 20% off</span>
            </button>
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`hud-label cursor-pointer px-4 py-2 transition-colors ${
                !yearly ? "bg-invert-bg text-invert-fg" : "text-muted hover:text-ink"
              }`}
            >
              Monthly
            </button>
          </div>
          <p className="hud-label text-faint">2 months free · Prices in USD</p>
        </div>

        <div className="grid gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              data-highlight={plan.highlight ? "true" : undefined}
              className={`plan-card plan-${plan.id} flex flex-col justify-between p-6 md:p-8`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="hud-label text-(--plan-ink)">{plan.eyebrow}</span>
                  <span className="hud-label text-faint">{plan.num}</span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-ink-strong">{plan.name}</h2>
                  <span className="hud-label border border-line bg-bg-sunken px-2 py-0.5 text-(--plan-ink)">
                    20% off
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">{plan.desc}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-mono text-lg text-faint line-through">${plan.monthlyPrice}</span>
                  <span className="font-display text-5xl font-medium tracking-[-0.03em] text-ink-strong">
                    ${yearly ? plan.yearlyMonthlyPrice : Math.round(plan.monthlyPrice * 0.8)}
                  </span>
                  <span className="hud-label text-faint">/mo</span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {yearly ? (
                    <>
                      ${plan.yearlyBilled} billed yearly ·{" "}
                      <span className="text-(--plan-ink)">Save ${plan.yearlySave}</span>
                    </>
                  ) : (
                    "Billed monthly · 20% launch discount"
                  )}
                </p>

                <a
                  href="https://app.getartcraft.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-none bg-invert-bg font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg transition-opacity hover:opacity-80"
                >
                  {plan.cta}
                </a>

                <p className="hud-label mt-8 text-faint">What you get</p>
                <ul className="mt-4 flex flex-col gap-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="plan-check mt-px flex h-4 w-4 shrink-0 items-center justify-center">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <article className="plan-card plan-enterprise flex flex-col justify-between p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="hud-label text-(--plan-ink)">For teams</span>
                <span className="hud-label text-faint">04</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-ink-strong">Enterprise</h2>
              <p className="mt-1 text-sm text-muted">Bespoke volume &amp; terms</p>

              <div className="mt-6">
                <span className="font-display text-5xl font-medium tracking-[-0.03em] text-ink-strong">Custom</span>
              </div>

              <a
                href="mailto:hello@storyteller.ai?subject=ArtCraft%20Enterprise"
                className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-none border border-line-strong bg-bg font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-invert-bg hover:text-invert-fg"
              >
                Contact us
              </a>

              <p className="hud-label mt-8 text-faint">Everything in Max, plus</p>
              <ul className="mt-4 flex flex-col gap-3">
                {[
                  "Bespoke credit allocation",
                  "Secure models",
                  "Support SLAs",
                  "Custom integrations",
                ].map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="plan-check mt-px flex h-4 w-4 shrink-0 items-center justify-center">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </SectionFrame>

      <SectionFrame id="credits">
        <div className="grid gap-px bg-line md:grid-cols-2">
          <div className="bg-bg p-6 md:p-10">
            <p className="hud-label text-faint">Already have an account?</p>
            <h2 className="mt-4 font-display text-3xl font-medium text-ink-strong">One-time credit packs</h2>
            <p className="mt-3 text-muted">Top up without changing your plan. Credit packs never expire.</p>
            <a
              href="https://app.getartcraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center justify-center bg-invert-bg px-6 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-invert-fg hover:opacity-80"
            >
              Sign in to buy credits
            </a>
          </div>
          <div className="bg-bg-sunken p-6 md:p-10">
            <p className="hud-label text-faint">† Footnote</p>
            <p className="mt-4 leading-relaxed text-muted">
              ArtCraft can be used without paying for a subscription. You can bring your own compute and third-party
              subscriptions. We hope you&apos;ll subscribe, though, as that helps accelerate our development.
            </p>
          </div>
        </div>
      </SectionFrame>
    </div>
  );
}
