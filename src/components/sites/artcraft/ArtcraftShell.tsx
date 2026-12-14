"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { LenisChoreoProvider } from "./LenisChoreoProvider";
import { SiteNav } from "./SiteNav";
import { ScrollRuler } from "./ScrollRuler";

export function ArtcraftShell({
  footer,
  children,
}: {
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isWiki = pathname === "/wiki" || pathname.startsWith("/wiki/");

  if (isWiki) {
    return <>{children}</>;
  }

  return (
    <LenisChoreoProvider>
      <SiteNav />
      <main id="main">{children}</main>
      {footer}
      <ScrollRuler />
    </LenisChoreoProvider>
  );
}
