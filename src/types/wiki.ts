export interface WikiTitlePart {
  text: string;
  accent: boolean;
  dark?: string | null;
  light?: string | null;
}

export interface WikiSidebarNode {
  type: "link" | "parent" | "category" | "subcategory";
  label: string;
  href?: string | null;
  count?: string | null;
  children?: WikiSidebarNode[];
}

export interface WikiSidebarApp {
  name: string;
  label: string;
  titleParts: WikiTitlePart[];
  icon: string;
  items: WikiSidebarNode[];
}

export interface WikiSidebarCategory {
  title: string | null;
  apps: WikiSidebarApp[];
}

export interface WikiSidebarSection {
  label: string;
  categories: WikiSidebarCategory[];
}

export interface WikiSidebarData {
  sections: WikiSidebarSection[];
}

export interface WikiTocItem {
  text: string;
  href: string;
  children: WikiTocItem[];
}

export interface WikiPaginationLink {
  href: string;
  title: string;
}

export interface WikiPagination {
  prev?: WikiPaginationLink;
  next?: WikiPaginationLink;
}

export interface WikiPageData {
  key: string;
  route: string;
  title: string;
  description: string;
  isHome: boolean;
  isEdit: boolean;
  headingHtml: string;
  contentHtml: string;
  toc: WikiTocItem[];
  pagination: WikiPagination;
  activeApp: string | null;
}

export interface WikiManifestEntry {
  key: string;
  title: string;
  description: string;
  isHome: boolean;
  isEdit: boolean;
}

export type WikiManifest = Record<string, WikiManifestEntry>;
