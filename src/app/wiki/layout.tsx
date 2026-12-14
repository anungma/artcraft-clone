import { WikiHtmlScope } from "@/components/sites/craft-wiki/WikiHtmlScope";

export default function WikiRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WikiHtmlScope>{children}</WikiHtmlScope>;
}
