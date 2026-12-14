import { Bot, CodeXml, Cpu, Globe, HardDrive, Keyboard } from "lucide-react";
import { SectionFrame } from "./SectionFrame";

const PRINCIPLES = [
  {
    num: "01",
    title: "Open source",
    desc: "Every line is on GitHub under permissive licenses. Read it, fork it, build on it.",
    Icon: CodeXml,
  },
  {
    num: "02",
    title: "Native, not wrapped",
    desc: "Pure Rust compiled to real desktop apps for macOS, Windows and Linux. No Electron, no web views.",
    Icon: Cpu,
  },
  {
    num: "03",
    title: "Familiar from day one",
    desc: "Layouts, tools and shortcuts that working professionals already know, so there's nothing to relearn.",
    Icon: Keyboard,
  },
  {
    num: "04",
    title: "Your files, your machine",
    desc: "Everything runs locally on your own files. No cloud round-trips between you and your work.",
    Icon: HardDrive,
  },
  {
    num: "05",
    title: "Agent-ready",
    desc: "Drive every app from a CLI, a JSON control channel or an MCP server, built for automation and AI agents.",
    Icon: Bot,
  },
  {
    num: "06",
    title: "Also in your browser",
    desc: "PhotoCraft, VectorCraft, LightCraft, PdfCraft, EffectCraft, AniCraft, DesignCraft, FigCraft, TextureCraft, MaterialCraft, SoundCraft, WordCraft, DeckCraft, CADCraft, GridCraft, and Craft Anything also compile to WebAssembly and run in a browser tab.",
    Icon: Globe,
  },
];

export function PrinciplesSection() {
  return (
    <SectionFrame id="principles" eyebrowNum="03" eyebrowTitle="Principles" eyebrowRight="Shared by every craft">
      <div className="px-6 py-14 md:px-10 md:py-20">
        <h2
          className="max-w-3xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-ink-strong sm:text-5xl md:text-6xl"
          data-reveal="true"
        >
          Built the <span className="text-(--app-ink,var(--accent-ink))">hard</span> way.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted" data-reveal="true">
          Every Crafting App is written from scratch in Rust and held to the same rules.
        </p>
      </div>

      <ol className="grid gap-px border-t border-line bg-line md:grid-cols-3" data-reveal-group="true">
        {PRINCIPLES.map(({ num, title, desc, Icon }) => (
          <li key={num} className="bg-bg p-6 md:p-8" data-reveal="true">
            <div className="flex items-center justify-between gap-4">
              <span className="flex h-10 w-10 items-center justify-center border border-line text-accent-ink">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <p className="hud-label text-faint">{num}</p>
            </div>
            <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.02em] text-ink-strong">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{desc}</p>
          </li>
        ))}
      </ol>
    </SectionFrame>
  );
}
