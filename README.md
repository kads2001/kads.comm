# KADS Digital Solutions — Brand Identity & Design System

> **A complete, modern, and production-ready brand identity system for KADS Digital Solutions.**
> Combining engineering rigor with the creative polish of a modern digital studio.

---

## Brand Positioning & Story

**KADS** helps individuals, startups, and established enterprises turn ideas into practical digital solutions.

- **Core Services:** Software & mobile app development, website platforms, custom business software & automation, UI/UX & graphic design, branding & creative services, and digital marketing & SEO.
- **Core Belief:** Technology should solve real problems and drive measurable business growth.
- **Brand Personality:** Modern, innovative, trustworthy, creative, approachable, technology-driven, clean, and sophisticated.
- **Visual Direction:** The **Blended Kinetic Nexus**—combining structural engineering geometry, dynamic forward momentum (electric cyan/royal indigo), and timeless typographic refinement.

---

## Interactive Brand Portal

This repository includes a zero-dependency, self-contained **Interactive Brand Guidelines & Showcase Portal** (`index.html`) featuring:
- Live Dark / Light mode toggle with WCAG AA+ verified token parity and responsive mobile navigation
- Side-by-side comparison of 4 distinct exploratory vector logo concepts (`concept-a` through `concept-d`) plus the complete master lockup & favicon suite
- Color Token Inspector with keyboard-accessible one-click HEX copy and toast feedback
- Typography specimen viewer (`Plus Jakarta Sans` 600–800, `Inter`, `JetBrains Mono`)
- Visual logo usage guidelines (Clear space perimeter, sizing thresholds, visual Don'ts gallery)
- Website visual identity simulation with vector iconography and 6 service capability cards
- Direct interactive previews and downloads for business cards, A4/Letter letterhead, email signature, social banners/cards, presentation deck, and merchandise specs

### Quick Start
Open `index.html` directly or serve via HTTP:
```bash
# Option 1: Open directly in your browser
xdg-open index.html   # On Linux
# or open index.html  # On macOS

# Option 2: Serve via a lightweight local HTTP server
python3 -m http.server 8080
# Visit http://localhost:8080 in your browser
```

---

## 14 Brand Deliverables Inventory

| # | Deliverable | Production Files | Description |
|---|---|---|---|
| **1** | **Primary, Compact & Secondary Logos** | `assets/logos/kads-logo-primary-dark.svg`<br>`assets/logos/kads-logo-primary-light.svg`<br>`assets/logos/kads-logo-compact-dark.svg`<br>`assets/logos/kads-logo-compact-light.svg`<br>`assets/logos/kads-logo-secondary-dark.svg`<br>`assets/logos/kads-logo-secondary-light.svg` | Font-independent outlined vector lockups (horizontal primary, compact header, and centered stacked). |
| **2** | **Brand Symbol & Favicons** | `assets/logos/kads-symbol.svg`<br>`assets/logos/favicons/favicon-16x16.svg`<br>`assets/logos/favicons/favicon-32x32.svg` (`.png`)<br>`assets/logos/favicons/favicon-64x64.svg`<br>`assets/logos/favicons/favicon-512x512.svg` (`.png`) | Canonical Kinetic Prism mark and pixel-aligned icon suite across web & PWA sizes. |
| **3** | **Light, Dark & Monochrome Variations** | `assets/logos/kads-logo-primary-dark.svg`<br>`assets/logos/kads-logo-primary-light.svg`<br>`assets/logos/kads-monochrome-black.svg`<br>`assets/logos/kads-monochrome-white.svg` | High-contrast dark, light, and pure single-color black/white vectors for engraving/print. |
| **4** | **Brand Colour Palette** | `css/brand-system.css` | Complete CSS custom properties for Obsidian Navy, Cyan, Accessible Cerulean, Indigo, and Slate neutrals. |
| **5** | **Typography System** | `css/brand-system.css`<br>`index.html` | Display (`Plus Jakarta Sans` up to 800), body (`Inter`), and monospace (`JetBrains Mono`). |
| **6** | **Brand Guidelines & Usage Rules** | `docs/brand-guidelines.md`<br>`index.html#guidelines` | Unit X clear space, 3-tier minimum sizing (36px/24px/16px digital; 14mm/10mm/6mm print), and 6 visual Don'ts. |
| **7** | **Business Card Design** | `assets/stationery/business-card-dark.svg`<br>`assets/stationery/business-card-light.svg`<br>`assets/stationery/business-cards.html` | ISO 7810 85&times;55mm (3.35"&times;2.17") double-sided vectors with vector icons and QR placeholder. |
| **8** | **Letterhead & Document Templates** | `assets/stationery/letterhead.svg`<br>`assets/stationery/letterhead-template.html` | Printable A4 (210&times;297mm) & US Letter (8.5"&times;11") proposal template with paper-size toggle. |
| **9** | **Email Signature** | `assets/templates/email-signature.html`<br>`assets/logos/kads-avatar-badge.png` | Responsive email-client table signature with raster PNG badge and one-click HTML copy. |
| **10** | **Social Media Profile & Covers** | `assets/social/linkedin-cover.svg` (1584&times;396)<br>`assets/social/twitter-cover.svg` (1500&times;500)<br>`assets/social/profile-avatar.svg` (`.png`, 400&times;400) | Avatar-safe multi-platform banners and full-bleed circle/square-safe profile avatar. |
| **11** | **Instagram & LinkedIn Post Templates** | `assets/templates/social-media-cards.html` | Interactive 1:1 Square (1080&times;1080) & 4:5 Portrait (1080&times;1350) cards with Dark/Light toggles. |
| **12** | **Company Presentation Template** | `assets/templates/presentation-deck.html` | Responsive 16:9 6-slide deck with accessible keyboard controls and print-to-PDF layout. |
| **13** | **Website Visual Identity Direction** | `index.html#web-identity` | Digital presence direction: adaptive navbar, hero, uniform vector service cards, and capability strip. |
| **14** | **Branded Stationery & Merchandise** | `assets/merchandise/merchandise-specs.svg`<br>`index.html#merchandise` | Vector mockups & fabrication specs for Hoodie, Hardcover Journal, Ceramic Mug, Lanyard/Badge, and Tote. |

---

## Brand Color Palette Tokens

| Swatch Name | HEX Code | Semantic Role | Verified WCAG Contrast |
|---|---|---|---|
| **Obsidian Navy** | `#070B14` | Primary Dark Ground / Canvas | Base Canvas (Dark) |
| **Slate Surface** | `#0F172A` | Elevated Surface (Dark) / Text (Light) | `17.85:1` on `#FFFFFF` |
| **Electric Cyan** | `#00F0FF` | Symbol Highlight / Dark Highlight | `13.97:1` on `#070B14` |
| **Cyber Cyan** | `#06B6D4` | Dark Interactive Accent | `8.11:1` on `#070B14` |
| **Accessible Cerulean** | `#0369A1` | Light Mode Text & Link Accent | `5.93:1` on `#FFFFFF` (WCAG AA) |
| **Royal Indigo** | `#4F46E5` | Symbol Anchor / Light Accent | `6.29:1` white-on-indigo |
| **Indigo Luminous** | `#818CF8` | Dark Mode Indigo Text Accent | `6.60:1` on `#070B14` (WCAG AA) |
| **Crisp Ice White** | `#F8FAFC` | Dark Primary Ink / Light Surface | `18.81:1` on `#070B14` (WCAG AAA) |
| **Slate Secondary (Dark)** | `#94A3B8` | Dark Muted Metadata | `6.96:1` on `#0F172A` (WCAG AA+) |
| **Slate Text (Light)** | `#475569` | Light Muted Metadata / Captions | `7.58:1` on `#FFFFFF` (WCAG AAA) |

---

## Directory Layout

```
KADS/
├── index.html                                # Interactive Brand Guidelines & Showcase Portal
├── PRODUCT.md                                # Product truth & durable principles
├── README.md                                 # Master repository documentation
├── css/
│   └── brand-system.css                      # Master CSS custom properties & design tokens
├── docs/
│   ├── brand-guidelines.md                   # Formal brand guidelines & logo usage manual
│   └── superpowers/specs/                    # System design specifications & planning docs
├── assets/
│   ├── logos/
│   │   ├── concept-a-kinetic-prism.svg       # Concept A (The Kinetic Prism)
│   │   ├── concept-b-engineered-monolith.svg # Concept B (The Engineered Monolith)
│   │   ├── concept-c-dual-node-catalyst.svg  # Concept C (The Dual-Node Catalyst)
│   │   ├── concept-d-minimalist-vertex.svg   # Concept D (The Minimalist Vector Vertex)
│   │   ├── kads-symbol.svg                   # Master Standalone Geometric Mark
│   │   ├── kads-avatar-badge.png             # 152px Raster PNG Badge for Email Signatures
│   │   ├── kads-logo-primary-dark.svg        # Primary Horizontal Lockup (Dark Ground)
│   │   ├── kads-logo-primary-light.svg       # Primary Horizontal Lockup (Light Ground)
│   │   ├── kads-logo-compact-dark.svg        # Compact Horizontal Lockup (<=36px Dark)
│   │   ├── kads-logo-compact-light.svg       # Compact Horizontal Lockup (<=36px Light)
│   │   ├── kads-logo-secondary-dark.svg      # Secondary Stacked Lockup (Dark Ground)
│   │   ├── kads-logo-secondary-light.svg     # Secondary Stacked Lockup (Light Ground)
│   │   ├── kads-monochrome-black.svg         # Pure Black Vector
│   │   ├── kads-monochrome-white.svg         # Pure White Vector
│   │   └── favicons/
│   │       ├── favicon-16x16.svg             # 16px Browser Favicon
│   │       ├── favicon-32x32.svg / .png      # 32px Standard Favicon
│   │       ├── favicon-64x64.svg             # 64px Retina Favicon
│   │       └── favicon-512x512.svg / .png    # 512px PWA & Touch Icon
│   ├── stationery/
│   │   ├── business-card-dark.svg            # 85x55mm Executive Dark Business Card
│   │   ├── business-card-light.svg           # 85x55mm Clean Light Business Card
│   │   ├── business-cards.html               # Interactive Business Card Previewer
│   │   ├── letterhead.svg                    # A4 Print-Ready Letterhead Vector
│   │   └── letterhead-template.html          # Printable A4 & US Letter Corporate Letterhead
│   ├── templates/
│   │   ├── email-signature.html              # Cross-Client Responsive HTML Signature
│   │   ├── presentation-deck.html            # Responsive 16:9 6-Slide Company Deck
│   │   └── social-media-cards.html           # 1080x1080 & 1080x1350 Post Templates
│   ├── social/
│   │   ├── linkedin-cover.svg                # 1584x396 LinkedIn Company Banner
│   │   ├── twitter-cover.svg                 # 1500x500 Twitter/X Cover Banner
│   │   └── profile-avatar.svg / .png         # 400x400 Full-Bleed Multi-Platform Avatar
│   └── merchandise/
│       └── merchandise-specs.svg             # Vector Hoodie, Journal, Mug, Lanyard & Tote Specs
└── tests/
    └── validate_brand_assets.py              # Automated XML, WCAG, HTML & placeholder validator
```

---

## Validation & Verification

Run the automated test suite to verify CSS token WCAG contrast, SVG XML/font hygiene, all 14 deliverables, HTML viewport/links, and placeholder integrity:
```bash
python3 tests/validate_brand_assets.py
```
