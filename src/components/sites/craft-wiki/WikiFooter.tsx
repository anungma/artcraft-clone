import Link from "next/link";

export function WikiFooter({ isHome }: { isHome: boolean }) {
  return (
    <nav
      className={`wiki-footer${isHome ? " wiki-revealed" : ""}`}
      aria-label="Site information"
    >
      <div className="wiki-footer-main">
        <div className="wiki-footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sites/craft-wiki/assets/apps/artcraft-studio.svg" alt="ArtCraft" />
          <p>Guides for ArtCraft Studio and every Craft App.</p>
        </div>
        <div className="wiki-footer-links">
          <Link href="/wiki/about">About</Link>
          <Link href="/wiki/contact">Contact</Link>
          <Link href="/wiki/terms">Terms</Link>
          <Link href="/wiki/privacy">Privacy</Link>
        </div>
      </div>
      <div className="wiki-footer-bottom">
        <span>© 2026 ARTCRAFT</span>
        <span>FREE AND OPEN SOURCE</span>
      </div>
    </nav>
  );
}
