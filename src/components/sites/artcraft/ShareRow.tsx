"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { XIcon } from "./Icons";

export function ShareRow({
  url,
  title,
  centered = false,
}: {
  url: string;
  title: string;
  centered?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const encUrl = encodeURIComponent(url);
  const encTitle = encodeURIComponent(title);

  return (
    <div className={`flex flex-wrap items-center gap-2 ${centered ? "justify-center" : ""}`}>
      <button
        type="button"
        onClick={handleCopy}
        className="hud-label inline-flex h-8 cursor-pointer items-center gap-1.5 border border-line bg-bg-raised px-2.5 text-muted hover:border-line-strong hover:text-ink"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-accent-ink" /> : <Link2 className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy link"}
      </button>

      <a
        href={`https://x.com/intent/post?text=${encTitle}&url=${encUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hud-label inline-flex h-8 items-center gap-1.5 border border-line bg-bg-raised px-2.5 text-muted hover:border-line-strong hover:text-ink"
      >
        <XIcon className="h-3 w-3" />
        X
      </a>

      <a
        href={`https://www.reddit.com/submit?url=${encUrl}&title=${encTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hud-label inline-flex h-8 items-center gap-1.5 border border-line bg-bg-raised px-2.5 text-muted hover:border-line-strong hover:text-ink"
      >
        Reddit
      </a>

      <a
        href={`https://bsky.app/intent/compose?text=${encTitle}%20${encUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hud-label inline-flex h-8 items-center gap-1.5 border border-line bg-bg-raised px-2.5 text-muted hover:border-line-strong hover:text-ink"
      >
        Bluesky
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="hud-label inline-flex h-8 items-center gap-1.5 border border-line bg-bg-raised px-2.5 text-muted hover:border-line-strong hover:text-ink"
      >
        LinkedIn
      </a>
    </div>
  );
}
