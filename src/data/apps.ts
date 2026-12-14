export interface AppTextPart {
  text: string;
  accent: boolean;
}

export interface AppHighlight {
  num: string;
  title: string;
  desc: string;
}

export interface AppGalleryItem {
  href: string;
  imgSrc: string;
  imgAlt: string;
  videoSrc?: string;
  poster?: string;
  caption: string;
  span2: boolean;
}

export interface AppPlatformFile {
  label: string;
  description: string;
  fileName: string;
  href: string;
}

export interface AppPlatformDownload {
  platform: string;
  primaryHref: string;
  primaryLabel: string;
  primaryDesc: string;
  otherFiles: AppPlatformFile[];
}

export interface CraftApp {
  slug: string;
  num: string;
  name: string;
  splitParts: AppTextPart[];
  colorClass: string;
  category: string;
  status: string;
  shortDesc: string;
  badges: string[];
  icon: string;
  cardHeroImage: string;
  cardHeroAlt: string;
  pageHeroImage: string;
  pageHeroAlt: string;
  h1Parts: AppTextPart[];
  heroSubtitle: string;
  heroLinks: { href: string; label: string }[];
  eyebrowRight: string;
  highlights: AppHighlight[];
  gallery: AppGalleryItem[];
  githubRepo: string;
  platforms: AppPlatformDownload[];
}

export const CRAFT_APPS: CraftApp[] = [
  {
    "slug": "photocraft",
    "num": "01",
    "name": "PhotoCraft",
    "splitParts": [
      {
        "text": "Photo",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-photocraft",
    "category": "Image editor",
    "status": "Early alpha",
    "shortDesc": "The open-source image editor you already know how to use.",
    "badges": [
      "Early alpha",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/photocraft/icon.webp",
    "cardHeroImage": "/images/apps/photocraft/hero.webp",
    "cardHeroAlt": "PhotoCraft editing The Great Wave off Kanagawa with a Curves adjustment and type layers in the Layers panel",
    "pageHeroImage": "/images/apps/photocraft/hero.webp",
    "pageHeroAlt": "PhotoCraft editing The Great Wave off Kanagawa with a Curves adjustment and type layers in the Layers panel",
    "h1Parts": [
      {
        "text": "The image editor you already ",
        "accent": false
      },
      {
        "text": "know",
        "accent": true
      },
      {
        "text": " how to use.",
        "accent": false
      }
    ],
    "heroSubtitle": "Layers, masks, adjustment layers, layer styles, type, vectors and brushes in a native app written entirely in Rust. Open source, offline, and yours.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/photocraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/photocraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=PhotoCraft%3A%20The%20open-source%20image%20editor%20you%20already%20know%20how%20to%20use.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fphotocraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fphotocraft&title=PhotoCraft%3A%20The%20open-source%20image%20editor%20you%20already%20know%20how%20to%20use.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=PhotoCraft%3A%20The%20open-source%20image%20editor%20you%20already%20know%20how%20to%20use.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fphotocraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fphotocraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Image editor \u00b7 Early alpha",
    "highlights": [
      {
        "num": "01",
        "title": "Familiar by design",
        "desc": "The menus, shortcuts, panels and tools your hands already know. Productive on day one, no retraining."
      },
      {
        "num": "02",
        "title": "Native GPU canvas",
        "desc": "Renders on Metal, Vulkan, DirectX 12 and WebGPU. No Electron and no web view, just a fast native compositor."
      },
      {
        "num": "03",
        "title": "Real layered files",
        "desc": "Opens and saves layered PSD and PSB documents. 134 of 135 real-world test files round-trip byte for byte."
      },
      {
        "num": "04",
        "title": "Non-destructive editing",
        "desc": "16 adjustment layers, 70+ live-preview filters, smart objects with smart filters, and a full set of layer styles."
      },
      {
        "num": "05",
        "title": "On-device selection",
        "desc": "Select subjects and objects and refine masks with tools that run on your machine, not someone else's server."
      },
      {
        "num": "06",
        "title": "Serious color",
        "desc": "8, 16 and 32-bit documents in RGB, CMYK, Lab and Grayscale, with ICC color management and soft proofing."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/photocraft/main/docs/images/photocraft-adjustments.jpg",
        "imgSrc": "/images/apps/photocraft/adjustments.webp",
        "imgAlt": "PhotoCraft applying a Levels adjustment layer to Impression, Sunrise with the histogram panel open",
        "videoSrc": "",
        "poster": "",
        "caption": "Levels with a live histogram 02",
        "span2": true
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/photocraft/main/docs/images/photocraft-layer-styles.jpg",
        "imgSrc": "/images/apps/photocraft/layer-styles.webp",
        "imgAlt": "PhotoCraft's Layer Style dialog adding an outer glow and stroke to the word Earthrise",
        "videoSrc": "",
        "poster": "",
        "caption": "Layer styles on live type 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/photocraft/main/docs/images/photocraft-masks.jpg",
        "imgSrc": "/images/apps/photocraft/masks.webp",
        "imgAlt": "PhotoCraft with an elliptical selection and a Hue/Saturation adjustment on Girl with a Pearl Earring",
        "videoSrc": "",
        "poster": "",
        "caption": "Selections and masked adjustments 04",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/photocraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "photocraft-cli-0.23.1-macos-universal.zip",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-cli-0.23.1-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "photocraft-0.23.1-windows-x64-portable.zip",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "photocraft-0.23.1-windows-arm64.msi",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "photocraft-0.23.1-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "photocraft-0.23.1-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "photocraft-0.23.1-linux-x86_64.deb",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "photocraft-0.23.1-linux-x86_64.rpm",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "photocraft-0.23.1-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "photocraft-0.23.1-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "photocraft-0.23.1-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "photocraft-0.23.1-linux-aarch64.deb",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "photocraft-0.23.1-linux-aarch64.rpm",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "photocraft-0.23.1-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "photocraft-0.23.1-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "photocraft-0.23.1-linux-riscv64.deb",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "photocraft-0.23.1-linux-riscv64.rpm",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "photocraft-0.23.1-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "photocraft-0.23.1-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/photocraft/releases/download/v0.23.1/photocraft-0.23.1-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "vectorcraft",
    "num": "02",
    "name": "VectorCraft",
    "splitParts": [
      {
        "text": "Vector",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-vectorcraft",
    "category": "Vector illustration",
    "status": "In development",
    "shortDesc": "Fast, open-source vector illustration, reimagined in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/vectorcraft/icon.webp",
    "cardHeroImage": "/images/apps/vectorcraft/hero.webp",
    "cardHeroAlt": "VectorCraft editing the Neon Drive poster: the title is selected, the Appearance panel lists its live outer glow, and the Properties panel shows its character settings",
    "pageHeroImage": "/images/apps/vectorcraft/hero.webp",
    "pageHeroAlt": "VectorCraft editing the Neon Drive poster: the title is selected, the Appearance panel lists its live outer glow, and the Properties panel shows its character settings",
    "h1Parts": [
      {
        "text": "Vector illustration, ",
        "accent": false
      },
      {
        "text": "reimagined",
        "accent": true
      },
      {
        "text": " in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "The pen, panels and shortcuts working illustrators expect, in a native app that keeps up with you. Open source, and in your browser too.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/vectorcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/vectorcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=VectorCraft%3A%20Fast%2C%20open-source%20vector%20illustration%2C%20reimagined%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fvectorcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fvectorcraft&title=VectorCraft%3A%20Fast%2C%20open-source%20vector%20illustration%2C%20reimagined%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=VectorCraft%3A%20Fast%2C%20open-source%20vector%20illustration%2C%20reimagined%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fvectorcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fvectorcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Vector illustration \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "The workflow you know",
        "desc": "Pen, direct selection, shape booleans, snapping guides and an appearance panel, laid out the way you expect."
      },
      {
        "num": "02",
        "title": "Genuinely fast",
        "desc": "20,000 shapes render in about 27 ms at retina resolution, and the interface runs at 120 fps."
      },
      {
        "num": "03",
        "title": "Booleans that never fail",
        "desc": "Exact curve booleans mean no more \u201ccannot perform operation\u201d. Unlimited undo means no more fear."
      },
      {
        "num": "04",
        "title": "Live, editable effects",
        "desc": "Blends, envelope distort, gradient mesh, live radial, grid and mirror repeats, glows and drop shadows \u2014 all still editable."
      },
      {
        "num": "05",
        "title": "Image tracing",
        "desc": "Turn raster images into clean vector paths with 12 tracing presets."
      },
      {
        "num": "06",
        "title": "Open formats",
        "desc": "Native JSON documents, SVG and PDF import and export, PNG, JPEG and WebP output, and multi-size export for screens."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/vectorcraft/main/docs/images/shot-2-ribbons.png",
        "imgSrc": "/images/apps/vectorcraft/ribbons.webp",
        "imgAlt": "VectorCraft showing three live blend ribbons clipped to the artboard, one selected with its key paths, and the Layers panel listing the clip group and blends",
        "videoSrc": "",
        "poster": "",
        "caption": "Live blends and layers 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/vectorcraft/main/docs/images/shot-4-bezier.png",
        "imgSrc": "/images/apps/vectorcraft/bezier.webp",
        "imgAlt": "VectorCraft direct-selecting the anchor points and bezier handles of a crescent moon, with the contextual task bar below it",
        "videoSrc": "",
        "poster": "",
        "caption": "Pen and direct selection 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/vectorcraft/main/docs/images/shot-6-revolve.png",
        "imgSrc": "/images/apps/vectorcraft/revolve.webp",
        "imgAlt": "VectorCraft with a still life of a vase, a bowl, a sphere and a bottle made with 3D revolve; the vase is selected and the Revolve dialog shows its rotation, cap and view settings beside the rotation gizmo",
        "videoSrc": "",
        "poster": "",
        "caption": "3D revolve with vector shading 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/vectorcraft/main/docs/images/shot-7-dimensions.png",
        "imgSrc": "/images/apps/vectorcraft/dimensions.webp",
        "imgAlt": "VectorCraft in its light theme with a bracket drawing measured by linear, angular, diameter and radius dimensions, the Dimension tool active and the Properties panel showing the selected dimension's units, precision and style",
        "videoSrc": "",
        "poster": "",
        "caption": "Dimensions that follow the art 05",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/vectorcraft/main/docs/images/shot-5-perspective.png",
        "imgSrc": "/images/apps/vectorcraft/perspective.webp",
        "imgAlt": "VectorCraft with two lit building facades drawn on the left and right planes of a two-point perspective grid at sunset",
        "videoSrc": "",
        "poster": "",
        "caption": "Perspective grid, still editable 06",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/vectorcraft/main/docs/images/shot-3-sheet.png",
        "imgSrc": "/images/apps/vectorcraft/sheet.webp",
        "imgAlt": "VectorCraft in its light theme with four artboards: shape booleans, a gradient mesh, a live radial repeat and an envelope distort",
        "videoSrc": "",
        "poster": "",
        "caption": "Booleans, mesh, repeat and envelope 07",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/vectorcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "vectorcraft-cli-0.25.2-macos-universal.zip",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-cli-0.25.2-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "vectorcraft-0.25.2-windows-x64-portable.zip",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "vectorcraft-0.25.2-windows-arm64.msi",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "vectorcraft-0.25.2-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "vectorcraft-0.25.2-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "vectorcraft-0.25.2-linux-x86_64.deb",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "vectorcraft-0.25.2-linux-x86_64.rpm",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "vectorcraft-0.25.2-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "vectorcraft-0.25.2-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "vectorcraft-0.25.2-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "vectorcraft-0.25.2-linux-aarch64.deb",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "vectorcraft-0.25.2-linux-aarch64.rpm",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "vectorcraft-0.25.2-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "vectorcraft-0.25.2-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "vectorcraft-0.25.2-linux-riscv64.deb",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "vectorcraft-0.25.2-linux-riscv64.rpm",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "vectorcraft-0.25.2-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "vectorcraft-0.25.2-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/vectorcraft/releases/download/v0.25.2/vectorcraft-0.25.2-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "filmcraft",
    "num": "03",
    "name": "FilmCraft",
    "splitParts": [
      {
        "text": "Film",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-filmcraft",
    "category": "Video editor",
    "status": "In development",
    "shortDesc": "Professional, open-source video editing, rebuilt from scratch in Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux"
    ],
    "icon": "/images/apps/filmcraft/icon.webp",
    "cardHeroImage": "/images/apps/filmcraft/color.webp",
    "cardHeroAlt": "FilmCraft with video scopes, the program monitor showing Charade (1963), and a multi-track timeline",
    "pageHeroImage": "/images/apps/filmcraft/color.webp",
    "pageHeroAlt": "FilmCraft with video scopes, the program monitor showing Charade (1963), and a multi-track timeline",
    "h1Parts": [
      {
        "text": "Professional video editing, ",
        "accent": false
      },
      {
        "text": "rebuilt",
        "accent": true
      },
      {
        "text": " from scratch.",
        "accent": false
      }
    ],
    "heroSubtitle": "Source and program monitors, a real timeline and every trim mode, in a native editor written in pure Rust \u2014 down to its own codecs.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/filmcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/filmcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=FilmCraft%3A%20Professional%2C%20open-source%20video%20editing%2C%20rebuilt%20from%20scratch%20in%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffilmcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffilmcraft&title=FilmCraft%3A%20Professional%2C%20open-source%20video%20editing%2C%20rebuilt%20from%20scratch%20in%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=FilmCraft%3A%20Professional%2C%20open-source%20video%20editing%2C%20rebuilt%20from%20scratch%20in%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffilmcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffilmcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Video editor \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "A timeline you already know",
        "desc": "Source and program monitors, three-point editing, every trim mode, and J/K/L dynamic trimming."
      },
      {
        "num": "02",
        "title": "Frame-exact time",
        "desc": "An integer timebase keeps 23.976 and 29.97 drop-frame exact. No drift, no rounding, no mystery frames."
      },
      {
        "num": "03",
        "title": "Its own codecs",
        "desc": "No FFmpeg inside. Native H.264, HEVC, ProRes, VP9, AAC and Opus, with bit-exact decoders."
      },
      {
        "num": "04",
        "title": "Color grading",
        "desc": "Curves, color wheels, HSL secondaries, LUTs, HDR and log workflows, plus scopes to check your work."
      },
      {
        "num": "05",
        "title": "Effects and keyframes",
        "desc": "About 55 video effects and 30 transitions, keyframes with value and velocity graphs, and a linear-light GPU compositor."
      },
      {
        "num": "06",
        "title": "Broadcast-ready audio",
        "desc": "EBU R128 loudness meters, a mixer with automation, and native DSP effects."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/filmcraft/main/docs/images/filmcraft-hero.png",
        "imgSrc": "/images/apps/filmcraft/hero.webp",
        "imgAlt": "FilmCraft's effect controls and timeline editing Night of the Living Dead (1968)",
        "videoSrc": "",
        "poster": "",
        "caption": "Effect controls \u2014 Night of the Living Dead (1968) 02",
        "span2": true
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/filmcraft/main/docs/images/filmcraft-keyframes.png",
        "imgSrc": "/images/apps/filmcraft/keyframes.webp",
        "imgAlt": "FilmCraft keyframing scale with value and velocity graphs on a title shot",
        "videoSrc": "",
        "poster": "",
        "caption": "Keyframes with value and velocity graphs 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/filmcraft/main/docs/images/filmcraft-export.png",
        "imgSrc": "/images/apps/filmcraft/export.webp",
        "imgAlt": "FilmCraft export screen with H.264 settings and destination presets",
        "videoSrc": "",
        "poster": "",
        "caption": "Export with destination presets 04",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/filmcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "filmcraft-cli-0.21.0-macos-universal.zip",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-cli-0.21.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "filmcraft-0.21.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "filmcraft-0.21.0-windows-arm64.msi",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "filmcraft-0.21.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "filmcraft-0.21.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "filmcraft-0.21.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "filmcraft-0.21.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "filmcraft-0.21.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "filmcraft-0.21.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "filmcraft-0.21.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "filmcraft-0.21.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "filmcraft-0.21.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "filmcraft-0.21.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "filmcraft-0.21.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "filmcraft-0.21.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "filmcraft-0.21.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "filmcraft-0.21.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "filmcraft-0.21.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/filmcraft/releases/download/v0.21.0/filmcraft-0.21.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "lightcraft",
    "num": "04",
    "name": "LightCraft",
    "splitParts": [
      {
        "text": "Light",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-lightcraft",
    "category": "Photo library & raw developer",
    "status": "In development",
    "shortDesc": "An open-source photo library and raw developer that runs on your machine.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/lightcraft/icon.webp",
    "cardHeroImage": "/images/apps/lightcraft/hero.webp",
    "cardHeroAlt": "LightCraft developing Ansel Adams' The Tetons and the Snake River with light and effects sliders",
    "pageHeroImage": "/images/apps/lightcraft/hero.webp",
    "pageHeroAlt": "LightCraft developing Ansel Adams' The Tetons and the Snake River with light and effects sliders",
    "h1Parts": [
      {
        "text": "Your photos. Your pixels. Your ",
        "accent": false
      },
      {
        "text": "machine",
        "accent": true
      },
      {
        "text": ".",
        "accent": false
      }
    ],
    "heroSubtitle": "A fast photo library and non-destructive raw developer, written from scratch in pure Rust. No account, no cloud, no telemetry, no subscription.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/lightcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/lightcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=LightCraft%3A%20An%20open-source%20photo%20library%20and%20raw%20developer%20that%20runs%20on%20your%20machine.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Flightcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Flightcraft&title=LightCraft%3A%20An%20open-source%20photo%20library%20and%20raw%20developer%20that%20runs%20on%20your%20machine.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=LightCraft%3A%20An%20open-source%20photo%20library%20and%20raw%20developer%20that%20runs%20on%20your%20machine.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Flightcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Flightcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Photo library & raw developer \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "Non-destructive by design",
        "desc": "A scene-referred, wide-gamut, 32-bit float pipeline. Your originals are never touched."
      },
      {
        "num": "02",
        "title": "Every control you reach for",
        "desc": "Light, color, effects, tone curve, an 8-band color mixer, 3-way color grading wheels and 18 built-in presets."
      },
      {
        "num": "03",
        "title": "Precise masking",
        "desc": "Brush, linear and radial gradients, luminance and color ranges, plus sky, subject and background masks."
      },
      {
        "num": "04",
        "title": "Native raw decoding",
        "desc": "Pure-Rust decoders for DNG, CR2, ARW, NEF, RAF (including X-Trans), RW2, PEF and ORF, with more on the way."
      },
      {
        "num": "05",
        "title": "A library that keeps up",
        "desc": "Albums, ratings, flags, field search and virtualized grids built for big catalogs."
      },
      {
        "num": "06",
        "title": "Instant feedback",
        "desc": "The GPU develop pipeline updates a 24 MP raw in about 4 ms per slider move."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/lightcraft/main/docs/images/grading-migrant-mother.jpg",
        "imgSrc": "/images/apps/lightcraft/grading.webp",
        "imgAlt": "LightCraft color grading wheels applied to Dorothea Lange's Migrant Mother",
        "videoSrc": "",
        "poster": "",
        "caption": "Color grading wheels \u2014 Migrant Mother 02",
        "span2": true
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/lightcraft/main/docs/images/masking.jpg",
        "imgSrc": "/images/apps/lightcraft/masking.webp",
        "imgAlt": "LightCraft masking panel with a radial gradient mask warming a sunset sky",
        "videoSrc": "",
        "poster": "",
        "caption": "Sky and radial gradient masks 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/lightcraft/main/docs/images/grid-demo.jpg",
        "imgSrc": "/images/apps/lightcraft/library.webp",
        "imgAlt": "LightCraft library grid with albums, ratings and the develop panel",
        "videoSrc": "",
        "poster": "",
        "caption": "Library with albums and ratings 04",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/lightcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "lightcraft-cli-0.22.0-macos-universal.zip",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-cli-0.22.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "lightcraft-0.22.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "lightcraft-0.22.0-windows-arm64.msi",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "lightcraft-0.22.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "lightcraft-0.22.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "lightcraft-0.22.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "lightcraft-0.22.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "lightcraft-0.22.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "lightcraft-0.22.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "lightcraft-0.22.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "lightcraft-0.22.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "lightcraft-0.22.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "lightcraft-0.22.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "lightcraft-0.22.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "lightcraft-0.22.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "lightcraft-0.22.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "lightcraft-0.22.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "lightcraft-0.22.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/lightcraft/releases/download/v0.22.0/lightcraft-0.22.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "pdfcraft",
    "num": "05",
    "name": "PdfCraft",
    "splitParts": [
      {
        "text": "Pdf",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-pdfcraft",
    "category": "PDF workbench",
    "status": "Early alpha",
    "shortDesc": "The open-source PDF workbench: read, organize, combine, split and secure.",
    "badges": [
      "Early alpha",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/pdfcraft/icon.webp",
    "cardHeroImage": "/images/apps/pdfcraft/hero.webp",
    "cardHeroAlt": "PdfCraft showing a showcase PDF cover with the All tools panel and threaded comments",
    "pageHeroImage": "/images/apps/pdfcraft/hero.webp",
    "pageHeroAlt": "PdfCraft showing a showcase PDF cover with the All tools panel and threaded comments",
    "h1Parts": [
      {
        "text": "The ",
        "accent": false
      },
      {
        "text": "open-source",
        "accent": true
      },
      {
        "text": " PDF workbench.",
        "accent": false
      }
    ],
    "heroSubtitle": "Read, organize, combine, split and secure PDFs in a fast, native app written in Rust from the ground up. No account, no telemetry, no cloud.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/pdfcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/pdfcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=PdfCraft%3A%20The%20open-source%20PDF%20workbench%3A%20read%2C%20organize%2C%20combine%2C%20split%20and%20secure.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fpdfcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fpdfcraft&title=PdfCraft%3A%20The%20open-source%20PDF%20workbench%3A%20read%2C%20organize%2C%20combine%2C%20split%20and%20secure.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=PdfCraft%3A%20The%20open-source%20PDF%20workbench%3A%20read%2C%20organize%2C%20combine%2C%20split%20and%20secure.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fpdfcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fpdfcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "PDF workbench \u00b7 Early alpha",
    "highlights": [
      {
        "num": "01",
        "title": "Faithful rendering",
        "desc": "World scripts, vertical Japanese, color emoji and transparency. Zero crashes across a 983-file test corpus."
      },
      {
        "num": "02",
        "title": "Search as you type",
        "desc": "Instant find, and text selection that follows the document's real reading order."
      },
      {
        "num": "03",
        "title": "Organize like cards",
        "desc": "Rotate, delete, insert and reorder pages, with deep undo behind every change."
      },
      {
        "num": "04",
        "title": "Combine, extract, split",
        "desc": "Assemble and break apart documents while keeping links, form fields, layers and bookmarks intact."
      },
      {
        "num": "05",
        "title": "Fearless saves",
        "desc": "Incremental, atomic saves with autosave and crash recovery."
      },
      {
        "num": "06",
        "title": "Built-in security",
        "desc": "Opens everything from RC4 to AES-256 encryption and honors author permissions."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/pdfcraft/main/docs/images/pdfcraft-organize.png",
        "imgSrc": "/images/apps/pdfcraft/organize.webp",
        "imgAlt": "PdfCraft page organizer with three pages selected and the page tools in the toolbar above",
        "videoSrc": "",
        "poster": "",
        "caption": "Organize pages like cards 02",
        "span2": true
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/pdfcraft/main/docs/images/pdfcraft-palette.png",
        "imgSrc": "/images/apps/pdfcraft/palette.webp",
        "imgAlt": "PdfCraft command palette searching for page and listing the page tools",
        "videoSrc": "",
        "poster": "",
        "caption": "A command palette for every tool 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/pdfcraft/main/docs/images/pdfcraft-twoup.png",
        "imgSrc": "/images/apps/pdfcraft/twoup.webp",
        "imgAlt": "PdfCraft two-up Read mode in the dark theme showing typeset specimen pages",
        "videoSrc": "",
        "poster": "",
        "caption": "Two-up Read mode, dark theme 04",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/pdfcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "pdfcraft-cli-0.23.2-macos-universal.zip",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-cli-0.23.2-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "pdfcraft-0.23.2-windows-x64-portable.zip",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "pdfcraft-0.23.2-windows-arm64.msi",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "pdfcraft-0.23.2-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "pdfcraft-0.23.2-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "pdfcraft-0.23.2-linux-x86_64.deb",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "pdfcraft-0.23.2-linux-x86_64.rpm",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "pdfcraft-0.23.2-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "pdfcraft-0.23.2-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "pdfcraft-0.23.2-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "pdfcraft-0.23.2-linux-aarch64.deb",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "pdfcraft-0.23.2-linux-aarch64.rpm",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "pdfcraft-0.23.2-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "pdfcraft-0.23.2-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "pdfcraft-0.23.2-linux-riscv64.deb",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "pdfcraft-0.23.2-linux-riscv64.rpm",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "pdfcraft-0.23.2-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "pdfcraft-0.23.2-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/pdfcraft/releases/download/v0.23.2/pdfcraft-0.23.2-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "effectcraft",
    "num": "06",
    "name": "EffectCraft",
    "splitParts": [
      {
        "text": "Effect",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-effectcraft",
    "category": "Motion graphics & VFX",
    "status": "In development",
    "shortDesc": "Open-source motion graphics and visual effects, built in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/effectcraft/icon.webp",
    "cardHeroImage": "/images/apps/effectcraft/hero.webp",
    "cardHeroAlt": "EffectCraft's composition panel showing an animated EFFECTCRAFT title, with the project panel, a timeline of text, shape and solid layers, and the properties panel",
    "pageHeroImage": "/images/apps/effectcraft/hero.webp",
    "pageHeroAlt": "EffectCraft's composition panel showing an animated EFFECTCRAFT title, with the project panel, a timeline of text, shape and solid layers, and the properties panel",
    "h1Parts": [
      {
        "text": "Motion graphics and visual ",
        "accent": false
      },
      {
        "text": "effects",
        "accent": true
      },
      {
        "text": ", in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "Compositions, layers, keyframes, 259 effects, expressions, 3D cameras and lights, and a render queue in a native compositor written in pure Rust. Young, moving fast, and already usable.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/effectcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/effectcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=EffectCraft%3A%20Open-source%20motion%20graphics%20and%20visual%20effects%2C%20built%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Feffectcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Feffectcraft&title=EffectCraft%3A%20Open-source%20motion%20graphics%20and%20visual%20effects%2C%20built%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=EffectCraft%3A%20Open-source%20motion%20graphics%20and%20visual%20effects%2C%20built%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Feffectcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Feffectcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Motion graphics & VFX \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "Animate the way you know",
        "desc": "Familiar panels and keyframes: linear, bezier, hold and eased keys, roving keys, and a graph editor with value and speed curves."
      },
      {
        "num": "02",
        "title": "Layers of every kind",
        "desc": "Solids, shapes, text, footage, nested compositions, nulls, adjustment layers, cameras and lights, with parenting, track mattes and 38 blend modes."
      },
      {
        "num": "03",
        "title": "259 effects",
        "desc": "Blur, color correction, distortion, generators, keying, particles and simulation, stylize and time effects, each with sensible defaults."
      },
      {
        "num": "04",
        "title": "Real 3D",
        "desc": "3D layers with cameras, depth of field and lights that cast soft ray-traced shadows, plus orbit, pan and dolly tools."
      },
      {
        "num": "05",
        "title": "Expressions",
        "desc": "JavaScript expressions with wiggle, loops and layer references, edited inline and linked straight to any property."
      },
      {
        "num": "06",
        "title": "Export anywhere",
        "desc": "H.264 and ProRes with alpha, PNG, TIFF and 32-bit EXR sequences, GIF, and Lottie import and export for the web. No FFmpeg inside."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/effectcraft/main/docs/images/effectcraft-graph-editor.png",
        "imgSrc": "/images/apps/effectcraft/graph-editor.webp",
        "imgAlt": "EffectCraft's graph editor showing an eased value curve for a text animator",
        "videoSrc": "",
        "poster": "",
        "caption": "Graph editor with eased keyframes 02",
        "span2": true
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/effectcraft/main/docs/images/effectcraft-effects.png",
        "imgSrc": "/images/apps/effectcraft/effects.webp",
        "imgAlt": "EffectCraft's effect controls for a particle simulation bursting from the center of the composition",
        "videoSrc": "",
        "poster": "",
        "caption": "Particle simulation effects 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/effectcraft/main/docs/images/effectcraft-3d.png",
        "imgSrc": "/images/apps/effectcraft/3d.webp",
        "imgAlt": "EffectCraft's 3D showcase: intersecting cards lit by a spot light with soft shadows on a gridded floor, seen from a custom camera view",
        "videoSrc": "",
        "poster": "",
        "caption": "3D cameras, lights and soft shadows 04",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/effectcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "effectcraft-cli-0.26.0-macos-universal.zip",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-cli-0.26.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "effectcraft-0.26.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "effectcraft-0.26.0-windows-arm64.msi",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "effectcraft-0.26.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "effectcraft-0.26.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "effectcraft-0.26.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "effectcraft-0.26.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "effectcraft-0.26.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "effectcraft-0.26.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "effectcraft-0.26.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "effectcraft-0.26.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "effectcraft-0.26.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "effectcraft-0.26.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "effectcraft-0.26.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "effectcraft-0.26.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "effectcraft-0.26.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "effectcraft-0.26.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "effectcraft-0.26.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/effectcraft/releases/download/v0.26.0/effectcraft-0.26.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "anicraft",
    "num": "07",
    "name": "AniCraft",
    "splitParts": [
      {
        "text": "Ani",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-anicraft",
    "category": "2D vector animation",
    "status": "Early alpha",
    "shortDesc": "Open-source 2D vector animation, built in pure Rust.",
    "badges": [
      "Early alpha",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/anicraft/icon.webp",
    "cardHeroImage": "/images/apps/anicraft/hero.webp",
    "cardHeroAlt": "AniCraft with the sample animation open: the stage shows a ball, a star and a sun over hills at dusk; the timeline below has five layers with violet classic-tween spans, and the Properties panel shows the selected tween's easing curve",
    "pageHeroImage": "/images/apps/anicraft/hero.webp",
    "pageHeroAlt": "AniCraft with the sample animation open: the stage shows a ball, a star and a sun over hills at dusk; the timeline below has five layers with violet classic-tween spans, and the Properties panel shows the selected tween's easing curve",
    "h1Parts": [
      {
        "text": "Vector animation on a ",
        "accent": false
      },
      {
        "text": "timeline",
        "accent": true
      },
      {
        "text": " you know.",
        "accent": false
      }
    ],
    "heroSubtitle": "Draw on the stage, key it on the timeline and tween it with easing, in a native 2D vector animation studio written in pure Rust. Early alpha, open source, and yours.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/anicraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/anicraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=AniCraft%3A%20Open-source%202D%20vector%20animation%2C%20built%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fanicraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fanicraft&title=AniCraft%3A%20Open-source%202D%20vector%20animation%2C%20built%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=AniCraft%3A%20Open-source%202D%20vector%20animation%2C%20built%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fanicraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fanicraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "2D vector animation \u00b7 Early alpha",
    "highlights": [
      {
        "num": "01",
        "title": "Familiar by design",
        "desc": "Stage, tools, timeline, layers, keyframes, Properties and Library sit where animators expect them, with onion skinning for in-betweening."
      },
      {
        "num": "02",
        "title": "Tweens that ease",
        "desc": "Classic tweens with eight easing presets and custom ease curves, plus shape tweens that morph one vector contour into another."
      },
      {
        "num": "03",
        "title": "Symbols and scenes",
        "desc": "Graphic symbols and movie clips with nested timelines and loop modes, mask and guide layers, filters, blend modes and scenes."
      },
      {
        "num": "04",
        "title": "Real vector tools",
        "desc": "Pen, Pencil with curve fitting, shapes, text, Paint Bucket and Ink Bottle, with B\u00e9zier anchors and handles you edit point by point."
      },
      {
        "num": "05",
        "title": "Open formats",
        "desc": "Opens .fla and .xfl documents and imports SVG. Exports PNG sequences, GIF, SVG frames, sprite sheets, Lottie, and WebM or MP4 through your own FFmpeg."
      },
      {
        "num": "06",
        "title": "Agent-ready",
        "desc": "Every action is an engine command, so the CLI, a JSON-lines channel and an MCP server can draw, animate and export the way a person does."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/anicraft/main/docs/images/shot-2-subselection.png",
        "imgSrc": "/images/apps/anicraft/subselection.webp",
        "imgAlt": "AniCraft's Subselection tool showing anchor points and B\u00e9zier handles on a blue shape, next to a wavy line drawn with the Pencil; the Properties panel shows the shape's position, scale, fill and stroke",
        "videoSrc": "",
        "poster": "",
        "caption": "B\u00e9zier anchors, Pen and Pencil 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/anicraft/main/docs/images/shot-3-frames.png",
        "imgSrc": "/images/apps/anicraft/frames.webp",
        "imgAlt": "A block of frames selected across three layers in AniCraft's timeline, with the ball squashed mid-tween on the stage",
        "videoSrc": "",
        "poster": "",
        "caption": "Frame ranges across layers 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/anicraft/main/docs/images/shot-4-transform.png",
        "imgSrc": "/images/apps/anicraft/transform.webp",
        "imgAlt": "AniCraft's Free Transform on the ball with corner and edge handles; the Properties panel shows the symbol instance's position, scale, rotation, alpha and looping",
        "videoSrc": "",
        "poster": "",
        "caption": "Free Transform on a symbol 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/anicraft/main/docs/images/shot-5-palette.png",
        "imgSrc": "/images/apps/anicraft/palette.webp",
        "imgAlt": "AniCraft's command palette open over the stage, searching for key and listing the keyframe commands with their shortcuts",
        "videoSrc": "",
        "poster": "",
        "caption": "Every command, one search away 05",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/anicraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "anicraft-cli-0.3.0-macos-universal.zip",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-cli-0.3.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "anicraft-0.3.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "anicraft-0.3.0-windows-arm64.msi",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "anicraft-0.3.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "anicraft-0.3.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "anicraft-0.3.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "anicraft-0.3.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "anicraft-0.3.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "anicraft-0.3.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "anicraft-0.3.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "anicraft-0.3.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "anicraft-0.3.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "anicraft-0.3.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "anicraft-0.3.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "anicraft-0.3.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "anicraft-0.3.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "anicraft-0.3.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "anicraft-0.3.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/anicraft/releases/download/v0.3.0/anicraft-0.3.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "designcraft",
    "num": "08",
    "name": "DesignCraft",
    "splitParts": [
      {
        "text": "Design",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-designcraft",
    "category": "Page layout & publishing",
    "status": "In development",
    "shortDesc": "Open-source page layout and publishing, rebuilt in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/designcraft/icon.webp",
    "cardHeroImage": "/images/apps/designcraft/hero.webp",
    "cardHeroAlt": "DesignCraft showing a magazine spread: a threaded three-column story with its thread line, a wrapped pull quote, and the Properties panel's text frame options",
    "pageHeroImage": "/images/apps/designcraft/hero.webp",
    "pageHeroAlt": "DesignCraft showing a magazine spread: a threaded three-column story with its thread line, a wrapped pull quote, and the Properties panel's text frame options",
    "h1Parts": [
      {
        "text": "Page layout and ",
        "accent": false
      },
      {
        "text": "publishing",
        "accent": true
      },
      {
        "text": ", rebuilt in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "Spreads and parent pages, threaded stories, styles, swatches and text wrap in a native layout app with a professional paragraph composer. No subscription, no licence server, no telemetry.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/designcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/designcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=DesignCraft%3A%20Open-source%20page%20layout%20and%20publishing%2C%20rebuilt%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdesigncraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdesigncraft&title=DesignCraft%3A%20Open-source%20page%20layout%20and%20publishing%2C%20rebuilt%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=DesignCraft%3A%20Open-source%20page%20layout%20and%20publishing%2C%20rebuilt%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdesigncraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdesigncraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Page layout & publishing \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "The layout tools you know",
        "desc": "Spreads and parent pages, frames and threaded stories, paragraph and character styles, swatches and text wrap, laid out the way you expect."
      },
      {
        "num": "02",
        "title": "Beautiful type",
        "desc": "A Knuth\u2013Plass paragraph composer, dictionary hyphenation, optical margin alignment and baseline grids. Line breaks match on screen and in PDF."
      },
      {
        "num": "03",
        "title": "Print-ready PDF",
        "desc": "Real selectable text with embedded fonts, CMYK and spot colors, bleed, crop marks and archival PDF/A output."
      },
      {
        "num": "04",
        "title": "Fast",
        "desc": "Multithreaded SIMD rendering, copy-on-write documents with instant undo, and cached composition."
      },
      {
        "num": "05",
        "title": "Open formats",
        "desc": "A documented native format, PNG export, and layout interchange import and export for moving work between tools."
      },
      {
        "num": "06",
        "title": "Agent-native",
        "desc": "Every menu item, tool, panel and dialog can be driven over a JSON control channel and an MCP server."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/designcraft/main/docs/images/page-cover.png",
        "imgSrc": "/images/apps/designcraft/cover.webp",
        "imgAlt": "Magazine cover for The Spring Issue: a dusk landscape of layered purple hills under a pale sun, with the serif headline The Quiet Art of Layout",
        "videoSrc": "",
        "poster": "",
        "caption": "Cover 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/designcraft/main/docs/images/page-2.png",
        "imgSrc": "/images/apps/designcraft/feature.webp",
        "imgAlt": "Feature opener titled Notes on the Grid with a kicker rule, italic deck, landscape picture, caption and two columns of justified body text",
        "videoSrc": "",
        "poster": "",
        "caption": "Styles 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/designcraft/main/docs/images/page-3.png",
        "imgSrc": "/images/apps/designcraft/columns.webp",
        "imgAlt": "Three columns of justified, hyphenated body text wrapping around a shaded pull quote",
        "videoSrc": "",
        "poster": "",
        "caption": "Threading and wrap 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/designcraft/main/docs/images/page-4.png",
        "imgSrc": "/images/apps/designcraft/swatches.webp",
        "imgAlt": "Coming Next page titled Color, Ink and Paper on a plum background with four labeled color swatches",
        "videoSrc": "",
        "poster": "",
        "caption": "Swatches 05",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/designcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "designcraft-cli-0.22.0-macos-universal.zip",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-cli-0.22.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "designcraft-0.22.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "designcraft-0.22.0-windows-arm64.msi",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "designcraft-0.22.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "designcraft-0.22.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "designcraft-0.22.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "designcraft-0.22.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "designcraft-0.22.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "designcraft-0.22.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "designcraft-0.22.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "designcraft-0.22.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "designcraft-0.22.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "designcraft-0.22.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "designcraft-0.22.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "designcraft-0.22.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "designcraft-0.22.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "designcraft-0.22.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "designcraft-0.22.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/designcraft/releases/download/v0.22.0/designcraft-0.22.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "figcraft",
    "num": "09",
    "name": "FigCraft",
    "splitParts": [
      {
        "text": "Fig",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-figcraft",
    "category": "Interface design",
    "status": "Early alpha",
    "shortDesc": "Open-source interface design and prototyping, rebuilt in pure Rust.",
    "badges": [
      "Early alpha",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/figcraft/icon.webp",
    "cardHeroImage": "/images/apps/figcraft/hero.webp",
    "cardHeroAlt": "FigCraft editing the Ridgeline hiking app: three phone screens on the canvas, the Featured trail card instance selected, the layers panel showing its auto layout tree, and the Design panel showing Fill and Hug sizing and the Theme variable mode",
    "pageHeroImage": "/images/apps/figcraft/hero.webp",
    "pageHeroAlt": "FigCraft editing the Ridgeline hiking app: three phone screens on the canvas, the Featured trail card instance selected, the layers panel showing its auto layout tree, and the Design panel showing Fill and Hug sizing and the Theme variable mode",
    "h1Parts": [
      {
        "text": "Interface design, ",
        "accent": false
      },
      {
        "text": "rebuilt",
        "accent": true
      },
      {
        "text": " in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "Frames, auto layout, components and variants, vector networks, styles, variables and prototypes in a native app that opens instantly and works offline. No account, no telemetry, no subscription.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/figcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/figcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=FigCraft%3A%20Open-source%20interface%20design%20and%20prototyping%2C%20rebuilt%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffigcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffigcraft&title=FigCraft%3A%20Open-source%20interface%20design%20and%20prototyping%2C%20rebuilt%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=FigCraft%3A%20Open-source%20interface%20design%20and%20prototyping%2C%20rebuilt%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffigcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ffigcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Interface design \u00b7 Early alpha",
    "highlights": [
      {
        "num": "01",
        "title": "Familiar by design",
        "desc": "The toolbar, layers panel, Design panel, menus and shortcuts sit where your hands expect them. Productive on day one, no retraining."
      },
      {
        "num": "02",
        "title": "Layouts that build themselves",
        "desc": "Auto layout in both directions with wrap and grid, padding, gaps and Hug, Fill and Fixed sizing, plus constraints and layout grids for everything else."
      },
      {
        "num": "03",
        "title": "Components that scale",
        "desc": "Instances with overrides that survive edits, component sets with variants and properties, and styles and variables with modes for light and dark."
      },
      {
        "num": "04",
        "title": "Real vector networks",
        "desc": "Pen and pencil, a shape builder, booleans whose operands stay editable, variable-width strokes and smooth corners."
      },
      {
        "num": "05",
        "title": "Prototype and hand off",
        "desc": "Connections, triggers and animated transitions, a presentation view, and Dev Mode with measurements, annotations and generated CSS, HTML, React, SwiftUI and Compose code."
      },
      {
        "num": "06",
        "title": "Agent-ready",
        "desc": "Every menu item, tool and gesture runs one of 400+ commands, so the CLI, a JSON control channel and an MCP server can do anything you can click."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/figcraft/main/docs/images/shot-2-components.png",
        "imgSrc": "/images/apps/figcraft/components.webp",
        "imgAlt": "FigCraft's Assets panel with live component thumbnails beside a Button component set of nine variants, and the Design panel listing its Style and State variant properties",
        "videoSrc": "",
        "poster": "",
        "caption": "Components, variants and the Assets panel 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/figcraft/main/docs/images/shot-3-prototype.png",
        "imgSrc": "/images/apps/figcraft/prototype.webp",
        "imgAlt": "Four onboarding phone screens in FigCraft's Prototype tab joined by connection curves, with the Prototype panel showing an On click, Navigate to interaction",
        "videoSrc": "",
        "poster": "",
        "caption": "Prototype connections and flows 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/figcraft/main/docs/images/shot-4-devmode.png",
        "imgSrc": "/images/apps/figcraft/dev-mode.webp",
        "imgAlt": "FigCraft's Dev Mode on the Ridgeline home screen with a Ready for dev badge, an annotation callout, and the Inspect panel showing generated React code for the selected trail row",
        "videoSrc": "",
        "poster": "",
        "caption": "Dev Mode with annotations and generated code 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/figcraft/main/docs/images/shot-5-vector.png",
        "imgSrc": "/images/apps/figcraft/vector.webp",
        "imgAlt": "FigCraft's vector edit mode on a wave path with a tapered gradient stroke, its anchor points and bezier handles visible, above a boolean-built mountain mark and a knot of excluded rings",
        "videoSrc": "",
        "poster": "",
        "caption": "Vector networks and variable-width strokes 05",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/figcraft/main/docs/images/shot-6-dashboard-light.png",
        "imgSrc": "/images/apps/figcraft/dashboard.webp",
        "imgAlt": "FigCraft in its light theme with a web analytics dashboard of KPI cards, bar, donut and area charts, and the frame's 12-column layout grid showing as tinted columns",
        "videoSrc": "",
        "poster": "",
        "caption": "Layout grids and styles, light theme 06",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/figcraft/main/docs/images/shot-7-collab.png",
        "imgSrc": "/images/apps/figcraft/collab.webp",
        "imgAlt": "A FigCraft live session with three participant avatars, a spotlight banner with a Follow button, two collaborators' cursors and selections on the canvas, and a cursor chat bubble",
        "videoSrc": "",
        "poster": "",
        "caption": "Live session with cursor chat and spotlight 07",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/figcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "figcraft-cli-0.19.0-macos-universal.zip",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-cli-0.19.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "figcraft-0.19.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "figcraft-0.19.0-windows-arm64.msi",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "figcraft-0.19.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "figcraft-0.19.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "figcraft-0.19.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "figcraft-0.19.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "figcraft-0.19.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "figcraft-0.19.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "figcraft-0.19.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "figcraft-0.19.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "figcraft-0.19.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "figcraft-0.19.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "figcraft-0.19.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "figcraft-0.19.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "figcraft-0.19.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "figcraft-0.19.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "figcraft-0.19.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/figcraft/releases/download/v0.19.0/figcraft-0.19.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "texturecraft",
    "num": "10",
    "name": "TextureCraft",
    "splitParts": [
      {
        "text": "Texture",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-texturecraft",
    "category": "3D texture painting",
    "status": "In development",
    "shortDesc": "Open-source 3D texture painting, rebuilt in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/texturecraft/icon.webp",
    "cardHeroImage": "/images/apps/texturecraft/hero.webp",
    "cardHeroAlt": "The TextureCraft workspace: the material library on the left, the 3D viewport and the 2D UV view of a cream 1970s portable TV with orange dials and crayon doodles, and the texture set list, layer stack and fill properties on the right",
    "pageHeroImage": "/images/apps/texturecraft/hero.webp",
    "pageHeroAlt": "The TextureCraft workspace: the material library on the left, the 3D viewport and the 2D UV view of a cream 1970s portable TV with orange dials and crayon doodles, and the texture set list, layer stack and fill properties on the right",
    "h1Parts": [
      {
        "text": "3D texture painting, ",
        "accent": false
      },
      {
        "text": "rebuilt",
        "accent": true
      },
      {
        "text": " in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "Paint PBR materials straight onto your models in layers with masks, bake mesh maps, drive smart materials from them and export textures for any engine. Open source, offline, and yours.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/texturecraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/texturecraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=TextureCraft%3A%20Open-source%203D%20texture%20painting%2C%20rebuilt%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ftexturecraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ftexturecraft&title=TextureCraft%3A%20Open-source%203D%20texture%20painting%2C%20rebuilt%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=TextureCraft%3A%20Open-source%203D%20texture%20painting%2C%20rebuilt%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Ftexturecraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Ftexturecraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "3D texture painting \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "Familiar by design",
        "desc": "Texture sets, a layer stack with per-channel blending, masks and generators, smart materials, the tool shelf and the 3D and 2D views, where texture artists expect them."
      },
      {
        "num": "02",
        "title": "Paint across seams",
        "desc": "Brush stamps live on the 3D surface, so strokes flow across UV seams, and the camera's visibility keeps paint off the back of your model."
      },
      {
        "num": "03",
        "title": "Bake on the GPU",
        "desc": "Ambient occlusion, curvature, thickness and more, ray traced about 12\u00d7 faster than on the CPU, from the model itself or a high-poly mesh."
      },
      {
        "num": "04",
        "title": "Fast at 8K",
        "desc": "A tiled, copy-on-write texel engine on every CPU core and a native viewport on Metal, Vulkan, DirectX 12 and WebGPU keep 8K texture sets responsive."
      },
      {
        "num": "05",
        "title": "Open formats",
        "desc": "glTF, FBX, COLLADA, USD, Alembic, OBJ, PLY and STL in. PNG, JPEG, TGA, TIFF, EXR and more out at 8, 16 or 32 bits, with UDIM tiles and engine presets."
      },
      {
        "num": "06",
        "title": "Agent-ready",
        "desc": "Every menu item and tool is a command, so the CLI, a JSON control channel and an MCP server can paint, bake and export the way a person does."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/texturecraft/main/docs/images/texturecraft-bake.png",
        "imgSrc": "/images/apps/texturecraft/bake.webp",
        "imgAlt": "TextureCraft's Bake mode: the TV's texture sets and the mesh map bakers on the left, the common bake parameters below them, and the Bake selected textures button under the viewport",
        "videoSrc": "",
        "poster": "",
        "caption": "Mesh map baking on the GPU 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/texturecraft/main/docs/images/texturecraft-export.png",
        "imgSrc": "/images/apps/texturecraft/export.webp",
        "imgAlt": "TextureCraft's Export textures dialog over the TV project: texture sets to export, the output directory, an output template, file type, size, padding and normal map format",
        "videoSrc": "",
        "poster": "",
        "caption": "Export presets and output templates 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/texturecraft/main/docs/images/texturecraft-rendering.png",
        "imgSrc": "/images/apps/texturecraft/rendering.webp",
        "imgAlt": "TextureCraft's Rendering mode: the portable TV path traced on the GPU at 256 samples with denoising, and the render settings in a card over the viewport",
        "videoSrc": "",
        "poster": "",
        "caption": "Rendering mode, path traced on the GPU 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/texturecraft/main/docs/images/texturecraft-light.png",
        "imgSrc": "/images/apps/texturecraft/light.webp",
        "imgAlt": "TextureCraft in its light theme with the blue accent: light panels around the dark 3D and UV views of the portable TV",
        "videoSrc": "",
        "poster": "",
        "caption": "Light theme with the blue accent 05",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/texturecraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "texturecraft-cli-0.6.1-macos-universal.zip",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-cli-0.6.1-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "texturecraft-0.6.1-windows-x64-portable.zip",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "texturecraft-0.6.1-windows-arm64.msi",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "texturecraft-0.6.1-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "texturecraft-0.6.1-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "texturecraft-0.6.1-linux-x86_64.deb",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "texturecraft-0.6.1-linux-x86_64.rpm",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "texturecraft-0.6.1-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "texturecraft-0.6.1-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "texturecraft-0.6.1-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "texturecraft-0.6.1-linux-aarch64.deb",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "texturecraft-0.6.1-linux-aarch64.rpm",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "texturecraft-0.6.1-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "texturecraft-0.6.1-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "texturecraft-0.6.1-linux-riscv64.deb",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "texturecraft-0.6.1-linux-riscv64.rpm",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "texturecraft-0.6.1-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "texturecraft-0.6.1-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/texturecraft/releases/download/v0.6.1/texturecraft-0.6.1-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "materialcraft",
    "num": "11",
    "name": "MaterialCraft",
    "splitParts": [
      {
        "text": "Material",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-materialcraft",
    "category": "Procedural materials",
    "status": "In development",
    "shortDesc": "Open-source, node-based procedural materials, built in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/materialcraft/icon.webp",
    "cardHeroImage": "/images/apps/materialcraft/hero.webp",
    "cardHeroAlt": "The MaterialCraft workspace: the explorer and node library on the left, a brick wall material as a node graph with live thumbnails in the middle over a 3D view of a rounded cube in red brick and a 2D view of the base color, and the brick generator's parameters on the right",
    "pageHeroImage": "/images/apps/materialcraft/hero.webp",
    "pageHeroAlt": "The MaterialCraft workspace: the explorer and node library on the left, a brick wall material as a node graph with live thumbnails in the middle over a 3D view of a rounded cube in red brick and a 2D view of the base color, and the brick generator's parameters on the right",
    "h1Parts": [
      {
        "text": "Procedural materials, ",
        "accent": false
      },
      {
        "text": "node",
        "accent": true
      },
      {
        "text": " by node.",
        "accent": false
      }
    ],
    "heroSubtitle": "Build tileable PBR materials from noises, patterns and filters in a node graph, watch them update live in 2D and on a 3D model, and export the maps for any engine. Open source, offline, and yours.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/materialcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/materialcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=MaterialCraft%3A%20Open-source%2C%20node-based%20procedural%20materials%2C%20built%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fmaterialcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fmaterialcraft&title=MaterialCraft%3A%20Open-source%2C%20node-based%20procedural%20materials%2C%20built%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=MaterialCraft%3A%20Open-source%2C%20node-based%20procedural%20materials%2C%20built%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fmaterialcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fmaterialcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Procedural materials \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "Familiar by design",
        "desc": "A package explorer, a node library with previews, the graph with live thumbnails, 3D and 2D views and a properties panel, where material artists expect them."
      },
      {
        "num": "02",
        "title": "Cooks as you drag",
        "desc": "Every node cooks on every CPU core, and a content-addressed cache re-cooks only what lies downstream of an edit. The brick wall sample cooks in about 40 ms."
      },
      {
        "num": "03",
        "title": "Tileable by design",
        "desc": "Noises and patterns live on whole-number lattices, so every material tiles seamlessly at any resolution, from 16 px to 8K."
      },
      {
        "num": "04",
        "title": "Open formats",
        "desc": "Export base color, normal, roughness, metallic, height and ambient occlusion as PNG, JPEG, TGA, TIFF, EXR and more at 8, 16 or 32 bits."
      },
      {
        "num": "05",
        "title": "Works with TextureCraft",
        "desc": "Send a material to TextureCraft as a .mcmat fill layer. Its exposed inputs stay live sliders and colors there, re-cooked for each texture set."
      },
      {
        "num": "06",
        "title": "Agent-ready",
        "desc": "Every menu item is a command, so the CLI, a JSON control channel and an MCP server can build materials the way a person does."
      }
    ],
    "gallery": [
      {
        "href": "/images/apps/materialcraft/materials.webp",
        "imgSrc": "/images/apps/materialcraft/materials.webp",
        "imgAlt": "Eight material spheres made in MaterialCraft: red brick, lava rock with glowing cracks, blue painted metal plates with rivets, wood planks, wicker weave, mossy ground, cracked stone tiles and polished white marble",
        "videoSrc": "",
        "poster": "",
        "caption": "Eight materials, all procedural 02",
        "span2": true
      },
      {
        "href": "/images/apps/materialcraft/lava.webp",
        "imgSrc": "/images/apps/materialcraft/lava.webp",
        "imgAlt": "A lava rock graph in MaterialCraft: Voronoi plates with cracks and glowing seams, shown as dark rock with orange emissive cracks on the rounded cube",
        "videoSrc": "",
        "poster": "",
        "caption": "Lava rock with emissive cracks 03",
        "span2": false
      },
      {
        "href": "/images/apps/materialcraft/wood.webp",
        "imgSrc": "/images/apps/materialcraft/wood.webp",
        "imgAlt": "A wood planks graph in MaterialCraft: anisotropic noise warped by Perlin noise and multiplied over a plank pattern, shown on the rounded cube and in the 2D view",
        "videoSrc": "",
        "poster": "",
        "caption": "Wood grain warped over planks 04",
        "span2": false
      },
      {
        "href": "/images/apps/materialcraft/ground.webp",
        "imgSrc": "/images/apps/materialcraft/ground.webp",
        "imgAlt": "A mossy ground graph in MaterialCraft: stones height-blended with dirt and moss grown in the crevices, on the rounded cube and in the 2D view",
        "videoSrc": "",
        "poster": "",
        "caption": "Mossy ground, height-blended 05",
        "span2": false
      },
      {
        "href": "/images/apps/materialcraft/new-graph.webp",
        "imgSrc": "/images/apps/materialcraft/new-graph.webp",
        "imgAlt": "MaterialCraft's New graph dialog: template spheres for empty, PBR, brick wall, stone tiles, wood planks, painted metal plates, rusty metal, lava rock, polished marble, wicker weave, woven fabric and mossy ground, beside the graph name and size",
        "videoSrc": "",
        "poster": "",
        "caption": "New graph from twelve templates 06",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/materialcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "materialcraft-cli-0.4.1-macos-universal.zip",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-cli-0.4.1-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "materialcraft-0.4.1-windows-x64-portable.zip",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "materialcraft-0.4.1-windows-arm64.msi",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "materialcraft-0.4.1-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "materialcraft-0.4.1-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "materialcraft-0.4.1-linux-x86_64.deb",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "materialcraft-0.4.1-linux-x86_64.rpm",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "materialcraft-0.4.1-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "materialcraft-0.4.1-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "materialcraft-0.4.1-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "materialcraft-0.4.1-linux-aarch64.deb",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "materialcraft-0.4.1-linux-aarch64.rpm",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "materialcraft-0.4.1-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "materialcraft-0.4.1-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "materialcraft-0.4.1-linux-riscv64.deb",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "materialcraft-0.4.1-linux-riscv64.rpm",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "materialcraft-0.4.1-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "materialcraft-0.4.1-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/materialcraft/releases/download/v0.4.1/materialcraft-0.4.1-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "soundcraft",
    "num": "12",
    "name": "SoundCraft",
    "splitParts": [
      {
        "text": "Sound",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-soundcraft",
    "category": "Digital audio workstation",
    "status": "In development",
    "shortDesc": "Professional audio recording, editing and mixing in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/soundcraft/icon.webp",
    "cardHeroImage": "/images/apps/soundcraft/hero.webp",
    "cardHeroAlt": "SoundCraft Edit window showing audio waveforms, MIDI tracks, rulers, markers and transport controls for a multi-track session",
    "pageHeroImage": "/images/apps/soundcraft/hero.webp",
    "pageHeroAlt": "SoundCraft Edit window showing audio waveforms, MIDI tracks, rulers, markers and transport controls for a multi-track session",
    "h1Parts": [
      {
        "text": "Professional audio recording and ",
        "accent": false
      },
      {
        "text": "mixing",
        "accent": true
      },
      {
        "text": ", rebuilt in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "Dedicated Edit and Mix windows, multitrack audio and MIDI, ten inserts and sends per track, surround panning, and offline AudioSuite in a native DAW built from scratch.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/soundcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/soundcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=SoundCraft%3A%20Professional%20audio%20recording%2C%20editing%20and%20mixing%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fsoundcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fsoundcraft&title=SoundCraft%3A%20Professional%20audio%20recording%2C%20editing%20and%20mixing%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=SoundCraft%3A%20Professional%20audio%20recording%2C%20editing%20and%20mixing%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fsoundcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fsoundcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Digital audio workstation \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "The studio workflow",
        "desc": "Dedicated Edit and Mix windows, Shuffle, Slip, Spot and Grid modes, comping playlists, memory locations, and single-key Commands Focus shortcuts."
      },
      {
        "num": "02",
        "title": "Full mixing console",
        "desc": "Ten inserts and ten sends per track, busses, aux inputs, VCAs, routing folders, solo-in-place, and automatic plugin delay compensation."
      },
      {
        "num": "03",
        "title": "Live automation",
        "desc": "Write, Touch, Latch and Trim automation passes recorded live for volume, pan, mutes, sends and every plugin parameter."
      },
      {
        "num": "04",
        "title": "Original plugins & CLAP support",
        "desc": "Built-in EQ, dynamic processors, reverbs, delays, modulation, synthesisers, plus support for loading external CLAP plugins."
      },
      {
        "num": "05",
        "title": "MIDI & notation",
        "desc": "Piano-roll MIDI editor with velocity lane, step input, quantize, transposition, score notation editor, and Audio-to-MIDI pitch detection."
      },
      {
        "num": "06",
        "title": "Surround & video sync",
        "desc": "Surround panning up to 9.1.6, live speaker rendering, and a dedicated picture track with video playback synchronized to the playhead."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/soundcraft/main/docs/images/mix.png",
        "imgSrc": "/images/apps/soundcraft/mix.webp",
        "imgAlt": "SoundCraft Mix window with ten inserts and sends per track, pan knobs, faders, meters and an EQ plugin window",
        "videoSrc": "",
        "poster": "",
        "caption": "Mix console with inserts and sends 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/soundcraft/main/docs/images/midi.png",
        "imgSrc": "/images/apps/soundcraft/midi.webp",
        "imgAlt": "SoundCraft MIDI editor showing note velocity lanes and piano roll editing",
        "videoSrc": "",
        "poster": "",
        "caption": "Piano-roll MIDI editor 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/soundcraft/main/docs/images/automation.png",
        "imgSrc": "/images/apps/soundcraft/automation.webp",
        "imgAlt": "SoundCraft displaying volume automation curves on a track alongside the Memory Locations window",
        "videoSrc": "",
        "poster": "",
        "caption": "Breakpoint automation and memory locations 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/soundcraft/main/docs/images/surround.png",
        "imgSrc": "/images/apps/soundcraft/surround.webp",
        "imgAlt": "SoundCraft Renderer window displaying a 7.1.4 surround speaker layout and spatial panners",
        "videoSrc": "",
        "poster": "",
        "caption": "Immersive surround renderer 05",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/soundcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "soundcraft-cli-0.21.0-macos-universal.zip",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-cli-0.21.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "soundcraft-0.21.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "soundcraft-0.21.0-windows-arm64.msi",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "soundcraft-0.21.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "soundcraft-0.21.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "soundcraft-0.21.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "soundcraft-0.21.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "soundcraft-0.21.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "soundcraft-0.21.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "soundcraft-0.21.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "soundcraft-0.21.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "soundcraft-0.21.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "soundcraft-0.21.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "soundcraft-0.21.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "soundcraft-0.21.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "soundcraft-0.21.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "soundcraft-0.21.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "soundcraft-0.21.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/soundcraft/releases/download/v0.21.0/soundcraft-0.21.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "wordcraft",
    "num": "13",
    "name": "WordCraft",
    "splitParts": [
      {
        "text": "Word",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-wordcraft",
    "category": "Word processing",
    "status": "In development",
    "shortDesc": "Fast, open-source word processing, rebuilt in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/wordcraft/icon.webp",
    "cardHeroImage": "/images/apps/wordcraft/hero.webp",
    "cardHeroAlt": "WordCraft with the Home tab of the ribbon open over a two-page document titled The Open Studio Handbook, the Navigation pane on the left, and the Styles gallery showing live previews",
    "pageHeroImage": "/images/apps/wordcraft/hero.webp",
    "pageHeroAlt": "WordCraft with the Home tab of the ribbon open over a two-page document titled The Open Studio Handbook, the Navigation pane on the left, and the Styles gallery showing live previews",
    "h1Parts": [
      {
        "text": "A fast, open-source ",
        "accent": false
      },
      {
        "text": "word processor",
        "accent": true
      },
      {
        "text": ", rebuilt in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "The ribbon, styles, tables, track changes, references and mail merge in a native word processor that reads and writes .docx. Open source, offline, and fast.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/wordcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/wordcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=WordCraft%3A%20Fast%2C%20open-source%20word%20processing%2C%20rebuilt%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fwordcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fwordcraft&title=WordCraft%3A%20Fast%2C%20open-source%20word%20processing%2C%20rebuilt%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=WordCraft%3A%20Fast%2C%20open-source%20word%20processing%2C%20rebuilt%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fwordcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fwordcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Word processing \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "The ribbon you know",
        "desc": "Tabs, groups, shortcuts and the live Styles gallery. Enter continues a list, Tab demotes it, and formatting works as your hands expect."
      },
      {
        "num": "02",
        "title": "Real document formats",
        "desc": "Opens and saves .docx natively, imports and exports .odt, .rtf, .html, .md and .txt, and exports clean PDF with selectable text."
      },
      {
        "num": "03",
        "title": "Instant layout",
        "desc": "Paragraph layout is cached: typing in a 188-page document re-lays it out in about 1.4 ms, with pages rendered on demand."
      },
      {
        "num": "04",
        "title": "Track changes & review",
        "desc": "Comment balloons in the margin, accept and reject changes, document comparison, plus offline spelling and grammar as you type."
      },
      {
        "num": "05",
        "title": "Academic & business references",
        "desc": "Generate tables of contents, footnotes, citations and bibliographies in APA, MLA, Chicago and IEEE styles, indexes, and captions."
      },
      {
        "num": "06",
        "title": "Agent-ready commands",
        "desc": "389 discrete commands drive the ribbon, keyboard shortcuts, a command-line tool, a JSON control channel and an MCP server."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/wordcraft/main/docs/images/review.png",
        "imgSrc": "/images/apps/wordcraft/review.webp",
        "imgAlt": "WordCraft's Review tab with Track Changes on, inline insertions and deletions, and margin comment balloons",
        "videoSrc": "",
        "poster": "",
        "caption": "Review and track changes 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/wordcraft/main/docs/images/references.png",
        "imgSrc": "/images/apps/wordcraft/references.webp",
        "imgAlt": "WordCraft's References tab showing a table of contents with dot leaders on page one and citations on page two",
        "videoSrc": "",
        "poster": "",
        "caption": "Table of contents and citations 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/wordcraft/main/docs/images/layout.png",
        "imgSrc": "/images/apps/wordcraft/layout.webp",
        "imgAlt": "WordCraft layout tab showing a three-line drop cap, text wrapping around an object, and margin line numbers",
        "videoSrc": "",
        "poster": "",
        "caption": "Drop caps and text wrap 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/wordcraft/main/docs/images/dark.png",
        "imgSrc": "/images/apps/wordcraft/dark.webp",
        "imgAlt": "WordCraft in dark mode with the Insert tab open and formatting marks visible",
        "videoSrc": "",
        "poster": "",
        "caption": "Dark mode with formatting marks 05",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/wordcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "wordcraft-cli-0.20.1-macos-universal.zip",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-cli-0.20.1-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "wordcraft-0.20.1-windows-x64-portable.zip",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "wordcraft-0.20.1-windows-arm64.msi",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "wordcraft-0.20.1-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "wordcraft-0.20.1-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "wordcraft-0.20.1-linux-x86_64.deb",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "wordcraft-0.20.1-linux-x86_64.rpm",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "wordcraft-0.20.1-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "wordcraft-0.20.1-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "wordcraft-0.20.1-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "wordcraft-0.20.1-linux-aarch64.deb",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "wordcraft-0.20.1-linux-aarch64.rpm",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "wordcraft-0.20.1-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "wordcraft-0.20.1-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "wordcraft-0.20.1-linux-riscv64.deb",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "wordcraft-0.20.1-linux-riscv64.rpm",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "wordcraft-0.20.1-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "wordcraft-0.20.1-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/wordcraft/releases/download/v0.20.1/wordcraft-0.20.1-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "deckcraft",
    "num": "14",
    "name": "DeckCraft",
    "splitParts": [
      {
        "text": "Deck",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-deckcraft",
    "category": "Presentations & slide shows",
    "status": "In development",
    "shortDesc": "Build and deliver dynamic slide presentations, in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/deckcraft/icon.webp",
    "cardHeroImage": "/images/apps/deckcraft/hero.webp",
    "cardHeroAlt": "DeckCraft slide editor showing the ribbon, slide thumbnails, notes panel, and a vector process diagram on the canvas",
    "pageHeroImage": "/images/apps/deckcraft/hero.webp",
    "pageHeroAlt": "DeckCraft slide editor showing the ribbon, slide thumbnails, notes panel, and a vector process diagram on the canvas",
    "h1Parts": [
      {
        "text": "Fast, dynamic slide ",
        "accent": false
      },
      {
        "text": "presentations",
        "accent": true
      },
      {
        "text": ", in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "Slide masters, themes, 150+ vector shapes, transitions, animations and presenter view in a native app that opens and saves presentation files. No subscription, no cloud.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/deckcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/deckcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=DeckCraft%3A%20Build%20and%20deliver%20dynamic%20slide%20presentations%2C%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdeckcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdeckcraft&title=DeckCraft%3A%20Build%20and%20deliver%20dynamic%20slide%20presentations%2C%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=DeckCraft%3A%20Build%20and%20deliver%20dynamic%20slide%20presentations%2C%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdeckcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fdeckcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Presentations & slide shows \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "Master slides & themes",
        "desc": "Slide masters and eleven layouts with inheriting placeholders, eight original themes with font and colour schemes, sections, and presenter notes."
      },
      {
        "num": "02",
        "title": "Vector shapes & drawing",
        "desc": "Over 150 preset shapes with adjustment handles, sticky connectors, curve booleans, gradient fills, and outline styling."
      },
      {
        "num": "03",
        "title": "Transitions & animation",
        "desc": "Slide transitions including Morph, entrance, emphasis, exit and motion-path animations, with by-paragraph builds."
      },
      {
        "num": "04",
        "title": "Presenter view",
        "desc": "Full-screen slide show delivery with speaker notes, upcoming slide previews, elapsed timers, rehearsal timings, and pen drawing."
      },
      {
        "num": "05",
        "title": "Format compatibility",
        "desc": "Open and save presentation files (.pptx), export vector PDF slides and handouts, and render slide images."
      },
      {
        "num": "06",
        "title": "Automated with MCP",
        "desc": "Over 200 commands scriptable from the CLI, a JSON control channel, and an MCP server for autonomous agents."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/deckcraft/main/docs/images/shape-format.png",
        "imgSrc": "/images/apps/deckcraft/shape-format.webp",
        "imgAlt": "DeckCraft Shape Format tab with selection handles and alignment tools on an active shape",
        "videoSrc": "",
        "poster": "",
        "caption": "Shape formatting and geometry 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/deckcraft/main/docs/images/format-pane.png",
        "imgSrc": "/images/apps/deckcraft/format-pane.webp",
        "imgAlt": "DeckCraft Format Shape pane configuring gradient fill angles, stops and transparency",
        "videoSrc": "",
        "poster": "",
        "caption": "Format Shape pane and gradient stops 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/deckcraft/main/docs/images/slide-sorter.png",
        "imgSrc": "/images/apps/deckcraft/slide-sorter.webp",
        "imgAlt": "DeckCraft Slide Sorter showing all slides in the deck with assigned transition badges",
        "videoSrc": "",
        "poster": "",
        "caption": "Slide Sorter view with transitions 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/deckcraft/main/docs/images/dark-mode.png",
        "imgSrc": "/images/apps/deckcraft/dark-mode.webp",
        "imgAlt": "DeckCraft dark mode editing a presentation slide featuring a native chart",
        "videoSrc": "",
        "poster": "",
        "caption": "Dark mode with chart slide 05",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/deckcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "deckcraft-cli-0.20.0-macos-universal.zip",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-cli-0.20.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "deckcraft-0.20.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "deckcraft-0.20.0-windows-arm64.msi",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "deckcraft-0.20.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "deckcraft-0.20.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "deckcraft-0.20.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "deckcraft-0.20.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "deckcraft-0.20.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "deckcraft-0.20.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "deckcraft-0.20.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "deckcraft-0.20.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "deckcraft-0.20.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "deckcraft-0.20.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "deckcraft-0.20.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "deckcraft-0.20.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "deckcraft-0.20.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "deckcraft-0.20.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "deckcraft-0.20.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/deckcraft/releases/download/v0.20.0/deckcraft-0.20.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "cadcraft",
    "num": "15",
    "name": "CADCraft",
    "splitParts": [
      {
        "text": "CAD",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-cadcraft",
    "category": "Computer-aided design & drafting",
    "status": "In development",
    "shortDesc": "Fast, open-source computer-aided design and drafting in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/cadcraft/icon.webp",
    "cardHeroImage": "/images/apps/cadcraft/hero.webp",
    "cardHeroAlt": "CADCraft displaying an architectural floor plan with pick-point wall hatching, room schedules, dimensions and the command line",
    "pageHeroImage": "/images/apps/cadcraft/hero.webp",
    "pageHeroAlt": "CADCraft displaying an architectural floor plan with pick-point wall hatching, room schedules, dimensions and the command line",
    "h1Parts": [
      {
        "text": "Computer-aided design and drafting, ",
        "accent": false
      },
      {
        "text": "reimagined",
        "accent": true
      },
      {
        "text": " in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "The command line, object snaps, layers, dimensions, hatches, blocks and drawings you already know. Fast, native, and built for both people and AI agents.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/cadcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/cadcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=CADCraft%3A%20Fast%2C%20open-source%20computer-aided%20design%20and%20drafting%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcadcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcadcraft&title=CADCraft%3A%20Fast%2C%20open-source%20computer-aided%20design%20and%20drafting%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=CADCraft%3A%20Fast%2C%20open-source%20computer-aided%20design%20and%20drafting%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcadcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcadcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Computer-aided design & drafting \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "The drafting workflow",
        "desc": "Type commands, click points, direct distance entry, object snaps, polar tracking, ortho, grips, and right-click-to-repeat."
      },
      {
        "num": "02",
        "title": "Open drawing formats",
        "desc": "Reads and writes DXF (ASCII and binary, R12\u20132018), opens DWG (R13\u20132018), and exports to PDF, SVG, and PNG."
      },
      {
        "num": "03",
        "title": "Paper space & viewports",
        "desc": "Layout sheets with floating viewports, per-viewport layer overrides, page setups, and scale-exact plotting."
      },
      {
        "num": "04",
        "title": "Associative annotations",
        "desc": "Linear, aligned, angular and radial dimensions that follow geometry, multileaders, tables, and custom drafting fonts."
      },
      {
        "num": "05",
        "title": "Hatching & block libraries",
        "desc": "Pick-point boundary hatching with islands, pattern fills, block definitions with attributes, and nested blocks."
      },
      {
        "num": "06",
        "title": "Parametric constraints",
        "desc": "Geometric and dimensional constraints with expression parameters that automatically re-solve as you edit."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/cadcraft/main/docs/images/ui-layout.png",
        "imgSrc": "/images/apps/cadcraft/layout.webp",
        "imgAlt": "CADCraft paper space layout showing a title block sheet with an active scaled model viewport",
        "videoSrc": "",
        "poster": "",
        "caption": "Paper space layout with scaled viewport 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/cadcraft/main/docs/images/ui-bracket.png",
        "imgSrc": "/images/apps/cadcraft/bracket.webp",
        "imgAlt": "CADCraft drafting a mechanical mounting bracket with section lines, dimensions and title block",
        "videoSrc": "",
        "poster": "",
        "caption": "Mechanical part drawing with section hatch 03",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/cadcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "cadcraft-cli-0.21.0-macos-universal.zip",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-cli-0.21.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "cadcraft-0.21.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "cadcraft-0.21.0-windows-arm64.msi",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "cadcraft-0.21.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "cadcraft-0.21.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "cadcraft-0.21.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "cadcraft-0.21.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "cadcraft-0.21.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "cadcraft-0.21.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "cadcraft-0.21.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "cadcraft-0.21.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "cadcraft-0.21.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "cadcraft-0.21.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "cadcraft-0.21.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "cadcraft-0.21.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "cadcraft-0.21.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "cadcraft-0.21.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "cadcraft-0.21.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/cadcraft/releases/download/v0.21.0/cadcraft-0.21.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "gridcraft",
    "num": "16",
    "name": "GridCraft",
    "splitParts": [
      {
        "text": "Grid",
        "accent": false
      },
      {
        "text": "Craft",
        "accent": true
      }
    ],
    "colorClass": "app-gridcraft",
    "category": "Spreadsheets & data analysis",
    "status": "In development",
    "shortDesc": "Fast, open-source spreadsheets and data analysis, rebuilt in pure Rust.",
    "badges": [
      "In development",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/gridcraft/icon.webp",
    "cardHeroImage": "/images/apps/gridcraft/hero.webp",
    "cardHeroAlt": "GridCraft sales dashboard featuring a styled table with conditional formatting, sparklines, and column and pie charts",
    "pageHeroImage": "/images/apps/gridcraft/hero.webp",
    "pageHeroAlt": "GridCraft sales dashboard featuring a styled table with conditional formatting, sparklines, and column and pie charts",
    "h1Parts": [
      {
        "text": "Fast, native spreadsheets, ",
        "accent": false
      },
      {
        "text": "rebuilt",
        "accent": true
      },
      {
        "text": " in pure Rust.",
        "accent": false
      }
    ],
    "heroSubtitle": "Ribbon tabs, formula bar, 500+ calculation functions, dynamic arrays, PivotTables and charts in a native spreadsheet app that reads and writes .xlsx files.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/gridcraft/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/gridcraft",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=GridCraft%3A%20Fast%2C%20open-source%20spreadsheets%20and%20data%20analysis%2C%20rebuilt%20in%20pure%20Rust.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fgridcraft",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fgridcraft&title=GridCraft%3A%20Fast%2C%20open-source%20spreadsheets%20and%20data%20analysis%2C%20rebuilt%20in%20pure%20Rust.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=GridCraft%3A%20Fast%2C%20open-source%20spreadsheets%20and%20data%20analysis%2C%20rebuilt%20in%20pure%20Rust.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fgridcraft",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fgridcraft",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Spreadsheets & data analysis \u00b7 In development",
    "highlights": [
      {
        "num": "01",
        "title": "The spreadsheet workflow",
        "desc": "Formula bar, Name Box, sheet tabs, fill handle, colored cell references, conditional formatting, and familiar shortcuts."
      },
      {
        "num": "02",
        "title": "Native XLSX compatibility",
        "desc": "Styles, themes, formulas, dynamic arrays, tables, validation, comments, sparklines and PivotTables round-trip cleanly."
      },
      {
        "num": "03",
        "title": "500+ calculation functions",
        "desc": "Full dependency-graph calculation engine with dynamic arrays, spilling, LET, LAMBDA, MAP, REDUCE, and table references."
      },
      {
        "num": "04",
        "title": "Charts & PivotTables",
        "desc": "Seventeen chart types with customizable formatting, plus PivotTables with filters, field lists, layouts, and date grouping."
      },
      {
        "num": "05",
        "title": "High-performance engine",
        "desc": "Copy-on-write workbooks with instant undo snapshots, incremental recalculation, and a virtualised grid."
      },
      {
        "num": "06",
        "title": "Agent-native automation",
        "desc": "Every ribbon button, menu item, and formula can be driven by AI agents over an MCP server, CLI, or JSON control channel."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/gridcraft/main/docs/images/budget.png",
        "imgSrc": "/images/apps/gridcraft/budget.webp",
        "imgAlt": "GridCraft budget sheet showing accounting currency formats, color scales, and comparison bar charts",
        "videoSrc": "",
        "poster": "",
        "caption": "Household budget with conditional formatting 02",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/gridcraft/main/docs/images/grades-formulas.png",
        "imgSrc": "/images/apps/gridcraft/grades-formulas.webp",
        "imgAlt": "GridCraft formula bar and Formulas ribbon tab calculating averages and letter grades",
        "videoSrc": "",
        "poster": "",
        "caption": "Formulas and function library 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/gridcraft/main/docs/images/pivot.png",
        "imgSrc": "/images/apps/gridcraft/pivot.webp",
        "imgAlt": "GridCraft PivotTable report summarizing data with the PivotTable Fields pane open on the right",
        "videoSrc": "",
        "poster": "",
        "caption": "PivotTable and field list 04",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/gridcraft/main/docs/images/format-chart.png",
        "imgSrc": "/images/apps/gridcraft/format-chart.webp",
        "imgAlt": "GridCraft configuring a column chart with the Format Chart Area pane and highlighted source range",
        "videoSrc": "",
        "poster": "",
        "caption": "Chart Design and Format Chart Area pane 05",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/gridcraft",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "gridcraft-cli-0.20.0-macos-universal.zip",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-cli-0.20.0-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "gridcraft-0.20.0-windows-x64-portable.zip",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "gridcraft-0.20.0-windows-arm64.msi",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "gridcraft-0.20.0-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "gridcraft-0.20.0-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "gridcraft-0.20.0-linux-x86_64.deb",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "gridcraft-0.20.0-linux-x86_64.rpm",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "gridcraft-0.20.0-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "gridcraft-0.20.0-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "gridcraft-0.20.0-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "gridcraft-0.20.0-linux-aarch64.deb",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "gridcraft-0.20.0-linux-aarch64.rpm",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "gridcraft-0.20.0-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "gridcraft-0.20.0-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "gridcraft-0.20.0-linux-riscv64.deb",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "gridcraft-0.20.0-linux-riscv64.rpm",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "gridcraft-0.20.0-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "gridcraft-0.20.0-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/gridcraft/releases/download/v0.20.0/gridcraft-0.20.0-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  },
  {
    "slug": "craft-anything",
    "num": "17",
    "name": "Craft Anything",
    "splitParts": [
      {
        "text": "Craft",
        "accent": true
      },
      {
        "text": "Anything",
        "accent": false
      }
    ],
    "colorClass": "app-craft-anything",
    "category": "Software exploration & creation",
    "status": "Early alpha",
    "shortDesc": "Explore how software works and build your own version.",
    "badges": [
      "Early alpha",
      "Installers ready",
      "macOS",
      "Windows",
      "Linux",
      "Web"
    ],
    "icon": "/images/apps/craft-anything/icon.webp",
    "cardHeroImage": "/images/apps/craft-anything/project-website.webp",
    "cardHeroAlt": "Craft Anything showing a website project with build checks, an approval request and a plan",
    "pageHeroImage": "/images/apps/craft-anything/project-website.webp",
    "pageHeroAlt": "Craft Anything showing a website project with build checks, an approval request and a plan",
    "h1Parts": [
      {
        "text": "Understand how software works, then ",
        "accent": false
      },
      {
        "text": "craft",
        "accent": true
      },
      {
        "text": " your own.",
        "accent": false
      }
    ],
    "heroSubtitle": "Study websites, apps, games and files with evidence-backed tools, then work with a coding agent to build and check your own project.",
    "heroLinks": [
      {
        "href": "#get-it",
        "label": "Download Launcher"
      },
      {
        "href": "/wiki/apps/craft-anything/overview",
        "label": "Documentation"
      },
      {
        "href": "https://discord.gg/artcraft",
        "label": "Join the Discord"
      },
      {
        "href": "https://github.com/storytold/craft-anything",
        "label": "View on GitHub"
      },
      {
        "href": "https://github.com/storytold/craft-launcher/releases/tag/v0.20.7",
        "label": "All launcher downloads (other architectures)"
      },
      {
        "href": "https://x.com/intent/post?text=Craft%20Anything%3A%20Explore%20how%20software%20works%20and%20build%20your%20own%20version.&url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcraft-anything",
        "label": "X"
      },
      {
        "href": "https://www.reddit.com/submit?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcraft-anything&title=Craft%20Anything%3A%20Explore%20how%20software%20works%20and%20build%20your%20own%20version.",
        "label": "Reddit"
      },
      {
        "href": "https://bsky.app/intent/compose?text=Craft%20Anything%3A%20Explore%20how%20software%20works%20and%20build%20your%20own%20version.%20https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcraft-anything",
        "label": "Bluesky"
      },
      {
        "href": "https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgetartcraft.com%2Fapps%2Fcraft-anything",
        "label": "LinkedIn"
      }
    ],
    "eyebrowRight": "Software exploration & creation \u00b7 Early alpha",
    "highlights": [
      {
        "num": "01",
        "title": "Study software",
        "desc": "Inspect websites, applications, games and files with tools that record the evidence behind their findings."
      },
      {
        "num": "02",
        "title": "Build your own",
        "desc": "Describe what you want and work with a coding agent to build a new project."
      },
      {
        "num": "03",
        "title": "Check and refine",
        "desc": "Compare the result with the original, review the differences and ask for changes."
      },
      {
        "num": "04",
        "title": "Choose your approach",
        "desc": "Use clean-room tools or opt into deeper inspection when you need it."
      },
      {
        "num": "05",
        "title": "Work with agents",
        "desc": "Use the desktop app, command line or MCP server to access the same engine."
      },
      {
        "num": "06",
        "title": "Stay in control",
        "desc": "Review requests for actions outside the rules you set before they run."
      }
    ],
    "gallery": [
      {
        "href": "https://raw.githubusercontent.com/storytold/craft-anything/main/docs/images/make.png",
        "imgSrc": "/images/apps/craft-anything/make.webp",
        "imgAlt": "Craft Anything's Make screen for choosing a target and describing a project",
        "videoSrc": "",
        "poster": "",
        "caption": "Start a project 02",
        "span2": true
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/craft-anything/main/docs/images/project-game.png",
        "imgSrc": "/images/apps/craft-anything/project-game.webp",
        "imgAlt": "Craft Anything showing a finished game project",
        "videoSrc": "",
        "poster": "",
        "caption": "Play a finished project 03",
        "span2": false
      },
      {
        "href": "https://raw.githubusercontent.com/storytold/craft-anything/main/docs/images/workbench.png",
        "imgSrc": "/images/apps/craft-anything/workbench.webp",
        "imgAlt": "Craft Anything's workbench",
        "videoSrc": "",
        "poster": "",
        "caption": "Explore the workbench 04",
        "span2": false
      }
    ],
    "githubRepo": "https://github.com/storytold/craft-anything",
    "platforms": [
      {
        "platform": "macOS",
        "primaryHref": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-macos-universal.dmg",
        "primaryLabel": "Disk image (Universal)",
        "primaryDesc": "Apple silicon and Intel Macs.",
        "otherFiles": [
          {
            "label": "Command-line tool (Universal)",
            "description": "The headless CLI for scripts and agents.",
            "fileName": "craft-anything-cli-0.6.1-macos-universal.zip",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-cli-0.6.1-macos-universal.zip"
          }
        ]
      },
      {
        "platform": "Windows",
        "primaryHref": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-windows-x64.msi",
        "primaryLabel": "Installer (64-bit)",
        "primaryDesc": "Most Windows 10 and 11 PCs.",
        "otherFiles": [
          {
            "label": "Portable (64-bit)",
            "description": "Unzip and run, no install.",
            "fileName": "craft-anything-0.6.1-windows-x64-portable.zip",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-windows-x64-portable.zip"
          },
          {
            "label": "Installer (ARM64)",
            "description": "Windows 11 on ARM laptops.",
            "fileName": "craft-anything-0.6.1-windows-arm64.msi",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-windows-arm64.msi"
          },
          {
            "label": "Portable (ARM64)",
            "description": "Unzip and run on Windows on ARM.",
            "fileName": "craft-anything-0.6.1-windows-arm64-portable.zip",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-windows-arm64-portable.zip"
          }
        ]
      },
      {
        "platform": "Linux",
        "primaryHref": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-x86_64.flatpak",
        "primaryLabel": "Flatpak (x86_64)",
        "primaryDesc": "Sandboxed. Install with flatpak install --user.",
        "otherFiles": [
          {
            "label": "AppImage (x86_64)",
            "description": "Any distro. Mark it executable and run.",
            "fileName": "craft-anything-0.6.1-linux-x86_64.AppImage",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-x86_64.AppImage"
          },
          {
            "label": "Debian package (x86_64)",
            "description": "Debian, Ubuntu and derivatives.",
            "fileName": "craft-anything-0.6.1-linux-x86_64.deb",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-x86_64.deb"
          },
          {
            "label": "RPM package (x86_64)",
            "description": "Fedora, RHEL and openSUSE.",
            "fileName": "craft-anything-0.6.1-linux-x86_64.rpm",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-x86_64.rpm"
          },
          {
            "label": "Tarball (x86_64)",
            "description": "Plain binaries to unpack anywhere.",
            "fileName": "craft-anything-0.6.1-linux-x86_64.tar.gz",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-x86_64.tar.gz"
          },
          {
            "label": "Flatpak (ARM64)",
            "description": "Sandboxed, on 64-bit ARM.",
            "fileName": "craft-anything-0.6.1-linux-aarch64.flatpak",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-aarch64.flatpak"
          },
          {
            "label": "AppImage (ARM64)",
            "description": "Any distro on 64-bit ARM.",
            "fileName": "craft-anything-0.6.1-linux-aarch64.AppImage",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-aarch64.AppImage"
          },
          {
            "label": "Debian package (ARM64)",
            "description": "Debian, Ubuntu and derivatives on ARM.",
            "fileName": "craft-anything-0.6.1-linux-aarch64.deb",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-aarch64.deb"
          },
          {
            "label": "RPM package (ARM64)",
            "description": "Fedora, RHEL and openSUSE on ARM.",
            "fileName": "craft-anything-0.6.1-linux-aarch64.rpm",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-aarch64.rpm"
          },
          {
            "label": "Tarball (ARM64)",
            "description": "Plain binaries for 64-bit ARM.",
            "fileName": "craft-anything-0.6.1-linux-aarch64.tar.gz",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-aarch64.tar.gz"
          },
          {
            "label": "Tarball (RISC-V 64)",
            "description": "Plain binaries for 64-bit RISC-V.",
            "fileName": "craft-anything-0.6.1-linux-riscv64.tar.gz",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-riscv64.tar.gz"
          },
          {
            "label": "Debian package (RISC-V 64)",
            "description": "Debian and derivatives on 64-bit RISC-V.",
            "fileName": "craft-anything-0.6.1-linux-riscv64.deb",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-riscv64.deb"
          },
          {
            "label": "RPM package (RISC-V 64)",
            "description": "RPM-based distributions on 64-bit RISC-V.",
            "fileName": "craft-anything-0.6.1-linux-riscv64.rpm",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-riscv64.rpm"
          },
          {
            "label": "Arch package (x86_64)",
            "description": "Arch Linux, Manjaro, and derivatives.",
            "fileName": "craft-anything-0.6.1-linux-x86_64.pkg.tar.zst",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-x86_64.pkg.tar.zst"
          },
          {
            "label": "Arch package (ARM64)",
            "description": "Arch Linux ARM and derivatives on 64-bit ARM.",
            "fileName": "craft-anything-0.6.1-linux-aarch64.pkg.tar.zst",
            "href": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-linux-aarch64.pkg.tar.zst"
          }
        ]
      },
      {
        "platform": "FreeBSD",
        "primaryHref": "https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-freebsd-x86_64.tar.gz",
        "primaryLabel": "FreeBSD (x86_64)",
        "primaryDesc": "Plain binaries for FreeBSD 15.1.",
        "otherFiles": []
      }
    ]
  }
];
