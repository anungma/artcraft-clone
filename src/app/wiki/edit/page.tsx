import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWikiPageByRoute, getWikiSidebar } from "@/lib/wiki";
import { WikiLayout } from "@/components/sites/craft-wiki/WikiLayout";

export const metadata: Metadata = {
  title: "Edit Craft Wiki",
  description: "Help improve guides for ArtCraft and the Craft Apps.",
};

export default function WikiEditPage() {
  const page = getWikiPageByRoute("edit");
  if (!page) notFound();
  const sidebar = getWikiSidebar();
  return <WikiLayout page={page} sidebar={sidebar} />;
}
