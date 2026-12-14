import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWikiPageByRoute, getWikiSidebar } from "@/lib/wiki";
import { WikiLayout } from "@/components/sites/craft-wiki/WikiLayout";

export const metadata: Metadata = {
  title: "Craft Wiki | Craft Wiki",
  description: "Guides for ArtCraft and the Craft Apps.",
};

export default function WikiHomePage() {
  const page = getWikiPageByRoute("");
  if (!page) notFound();
  const sidebar = getWikiSidebar();
  return <WikiLayout page={page} sidebar={sidebar} />;
}
