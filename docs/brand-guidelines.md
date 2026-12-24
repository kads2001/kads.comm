# KADS Digital Solutions — Brand Guidelines & Logo Usage Rules

## 1. Brand Identity Overview

**KADS Digital Solutions** bridges engineering rigor with the creative polish of a modern digital studio. The visual identity is engineered for geometric clarity, scalable precision, and dual-mode consistency.

The master logo consists of two integrated components:
1. **The Kinetic Prism Symbol:** A calibrated geometric `K` monogram on a 120&times;120 grid featuring a vertical foundation pillar (`width X = 24`) and 45&deg; forward-converging prism wings separated by precision channels.
2. **The KADS Wordmark:** Outlined `Plus Jakarta Sans` ExtraBold (`800`) wordmark optically flush-aligned with the `Inter` Bold (`700`) `"DIGITAL SOLUTIONS"` descriptor. All master SVG files ship with outlined vector paths so they render identically without external font dependencies.

---

## 2. Clear Space Requirements

To protect the integrity and legibility of the KADS mark, maintain a mandatory exclusion boundary around all sides of the lockup.

- **The Unit `X` Formula:** `X` equals the width of the symbol's vertical foundation stem (25% of the symbol height, or `24` units on the canonical `120×120` grid). The internal horizontal gap between the symbol and wordmark inside primary lockups is calibrated to `1X`.
- No typography, interface controls, photography focal points, or competing graphic elements may encroach within this perimeter.

```
       ┌────────────────────────────────────────────────────────┐
       │                          [X]                           │
       │    ┌──────────────┐                                    │
       │[X] │    SYMBOL    │ [X]     K A D S              [X]   │
       │    │  (Kinetic K) │      DIGITAL SOLUTIONS             │
       │    └──────────────┘                                    │
       │                          [X]                           │
       └────────────────────────────────────────────────────────┘
```

---

## 3. Minimum Sizing & Variant Selection

Select the lockup tier appropriate for the target physical or screen height so text never drops below legible thresholds:

| Media Surface | Primary Lockup (with descriptor) | Compact Lockup (`K` + `KADS`) | Standalone Symbol / Favicon |
| :--- | :--- | :--- | :--- |
| **Digital Screens** | Minimum **36px** height | Minimum **24px** height | Minimum **16&times;16px** (pixel-aligned) |
| **Print Applications** | Minimum **14mm** height | Minimum **10mm** height | Minimum **6mm** height |
| **Favicons / App Icons** | N/A | N/A | **16px, 32px, 64px, 512px** (SVG + PNG) |

---

## 4. Color Applications & Accessibility Rules

### Dark Backgrounds (Primary Digital Ground)
- Apply `kads-logo-primary-dark.svg` or `kads-logo-compact-dark.svg` on Obsidian Navy (`#070B14`), Slate Surface (`#0F172A`), or dark photography.
- The symbol pairs Electric Cyan (`#00F0FF`) and Royal Indigo (`#4F46E5`); the wordmark renders in Crisp Ice White (`#F8FAFC`).
- For dark-mode **text accents**, use Cyber Cyan (`#06B6D4` / `#22D3EE`) or Indigo Luminous (`#818CF8`, `6.60:1` on `#070B14`) rather than `#4F46E5` (`3.13:1`).

### Light Backgrounds (Editorial & Print Ground)
- Apply `kads-logo-primary-light.svg` or `kads-logo-compact-light.svg` on Pure White (`#FFFFFF`) or Ice Gray (`#F8FAFC`).
- Wordmark renders in Deep Slate (`#0F172A`), accented by Accessible Cerulean (`#0369A1`, `5.93:1` WCAG AA contrast on white) and Royal Indigo (`#4F46E5`).

### Monochrome & Email Client Application
- Laser engraving, single-color silk screening, thermal printing, and embroidery must use `kads-monochrome-black.svg` or `kads-monochrome-white.svg`.
- **HTML Email Clients:** Major email providers (Gmail, Outlook, Yahoo) strip inline `<svg>` markup. Always reference the hosted raster PNG badge (`assets/logos/kads-avatar-badge.png`) in production email signatures.

---

## 5. Incorrect Usage ("Do's & Don'ts")

To maintain visual authority, avoid these 6 prohibited treatments:

1. **DO NOT Distort or Stretch:** Never scale non-proportionally or shear the symbol or wordmark.
2. **DO NOT Substitute Unapproved Colors:** Do not apply arbitrary neon gradients, pastel fills, or unapproved hues.
3. **DO NOT Add Drop Shadows or Outer Halos:** The identity relies on crisp vector geometry, never raster glows or drop shadows.
4. **DO NOT Re-Arrange Lockup Hierarchy:** Use only official Horizontal, Compact, or Stacked exports.
5. **DO NOT Place on Low-Contrast Backgrounds:** Never place marks on mid-tone grays or busy imagery without contrast separation.
6. **DO NOT Rotate the Mark:** The symbol's 45&deg; and 90&deg; axes must remain strictly upright.

---

## 6. Co-Branding & Partnership Lockups

When KADS appears alongside clients or technology partners:

- Separate the marks using a 1px neutral divider bar (`#CBD5E1` light / `#334155` dark) equal in height to the KADS symbol.
- Maintain `1.5X` clear space between each logo and the center divider bar.
- Balance partner marks visually in optical height and weight with KADS.

```
┌──────────────┐          │          ┌───────────────────┐
│     KADS     │  1.5X    │   1.5X   │   PARTNER LOGO    │
│  SOLUTIONS   │          │          │                   │
└──────────────┘          │          └───────────────────┘
```
