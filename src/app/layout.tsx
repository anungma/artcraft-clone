import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { ArtcraftShell } from "@/components/sites/artcraft/ArtcraftShell";
import { SiteFooter } from "@/components/sites/artcraft/SiteFooter";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f1ee" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

export const metadata: Metadata = {
  title: "ArtCraft - Capable open source tools",
  description:
    "ArtCraft builds capable open source tools: seventeen native Crafting Apps and ArtCraft Studio, our AI image and video app.",
  icons: {
    icon: "/artcraft-icon.svg",
  },
  openGraph: {
    title: "ArtCraft — Capable open source tools",
    description:
      "ArtCraft builds capable open source tools: seventeen native Crafting Apps and ArtCraft Studio, our AI image and video app.",
    siteName: "ArtCraft",
    type: "website",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArtCraft — Capable open source tools",
    description:
      "ArtCraft builds capable open source tools: seventeen native Crafting Apps and ArtCraft Studio, our AI image and video app.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ArtcraftShell footer={<SiteFooter />}>{children}</ArtcraftShell>
      </body>
    </html>
  );
}
