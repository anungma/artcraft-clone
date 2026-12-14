import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllWikiSlugParams,
  getWikiPageByRoute,
  getWikiSidebar,
} from "@/lib/wiki";
import { WikiLayout } from "@/components/sites/craft-wiki/WikiLayout";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllWikiSlugParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getWikiPageByRoute(slug.join("/"));
  if (!page) {
    return { title: "Not found | Craft Wiki" };
  }
  return {
    title: `${page.title} | Craft Wiki`,
    description: page.description || undefined,
  };
}

export default async function WikiDocPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const page = getWikiPageByRoute(slug.join("/"));
  if (!page) notFound();
  const sidebar = getWikiSidebar();
  return <WikiLayout page={page} sidebar={sidebar} />;
}
