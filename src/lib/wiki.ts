import fs from "node:fs";
import path from "node:path";
import type { WikiManifest, WikiPageData, WikiSidebarData } from "@/types/wiki";

const WIKI_DATA_DIR = path.join(process.cwd(), "src", "data", "wiki");
const WIKI_PAGES_DIR = path.join(WIKI_DATA_DIR, "pages");

let cachedManifest: WikiManifest | null = null;
let cachedSidebar: WikiSidebarData | null = null;

export function getWikiManifest(): WikiManifest {
  if (cachedManifest) return cachedManifest;
  const raw = fs.readFileSync(path.join(WIKI_DATA_DIR, "manifest.json"), "utf-8");
  cachedManifest = JSON.parse(raw) as WikiManifest;
  return cachedManifest;
}

export function getWikiSidebar(): WikiSidebarData {
  if (cachedSidebar) return cachedSidebar;
  const raw = fs.readFileSync(path.join(WIKI_DATA_DIR, "sidebar.json"), "utf-8");
  cachedSidebar = JSON.parse(raw) as WikiSidebarData;
  return cachedSidebar;
}

export function getWikiPageByRoute(route: string): WikiPageData | null {
  const manifest = getWikiManifest();
  const normalized = route.replace(/^\/+|\/+$/g, "");
  const entry = manifest[normalized];
  if (!entry) return null;
  const raw = fs.readFileSync(path.join(WIKI_PAGES_DIR, `${entry.key}.json`), "utf-8");
  return JSON.parse(raw) as WikiPageData;
}

export function getAllWikiSlugParams(): { slug: string[] }[] {
  const manifest = getWikiManifest();
  return Object.keys(manifest)
    .filter((route) => route !== "" && route !== "edit")
    .map((route) => ({ slug: route.split("/") }));
}
