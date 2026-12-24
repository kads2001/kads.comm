#!/usr/bin/env python3
"""
Comprehensive Brand Asset and Design Token Validator for KADS Digital Solutions.
Tests CSS design tokens, live WCAG contrast compliance across dark & light themes,
SVG vector XML validity & typography/emoji hygiene, 14 required asset deliverables,
HTML viewport/links/JS hygiene, and placeholder integrity.
"""
import glob
import os
import re
import sys
import xml.etree.ElementTree as ET


def hex_to_relative_luminance(hex_code):
    hex_code = hex_code.strip().lstrip('#')
    if len(hex_code) == 3:
        hex_code = ''.join([c * 2 for c in hex_code])
    r, g, b = [int(hex_code[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]

    def adjust(c):
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    return 0.2126 * adjust(r) + 0.7152 * adjust(g) + 0.0722 * adjust(b)


def contrast_ratio(hex1, hex2):
    l1 = hex_to_relative_luminance(hex1)
    l2 = hex_to_relative_luminance(hex2)
    return (max(l1, l2) + 0.05) / (min(l1, l2) + 0.05)


def parse_css_vars(block):
    return dict(re.findall(r'(--[\w-]+)\s*:\s*([^;]+);', block))


def resolve_var(val, *maps):
    val = val.strip()
    for _ in range(5):
        m = re.match(r'^var\((--[\w-]+)\)$', val)
        if not m:
            break
        key = m.group(1)
        found = None
        for mp in maps:
            if key in mp:
                found = mp[key].strip()
                break
        if not found:
            break
        val = found
    return val


def test_tokens():
    css_path = "css/brand-system.css"
    if not os.path.exists(css_path):
        raise FileNotFoundError(f"{css_path} not found")

    with open(css_path, "r", encoding="utf-8") as f:
        content = f.read()

    required_tokens = [
        "--kads-bg-dark",
        "--kads-bg-light",
        "--kads-surface-dark",
        "--kads-surface-light",
        "--kads-cyan",
        "--kads-cyan-accessible-light",
        "--kads-indigo",
        "--kads-indigo-light",
        "--kads-font-display",
        "--kads-font-body",
        "--kads-font-mono",
    ]
    for token in required_tokens:
        if token not in content:
            raise AssertionError(f"Required token {token} missing in {css_path}")

    root_block = re.search(r':root\s*\{([^}]+)\}', content).group(1)
    dark_block = re.search(r':root,\s*\[data-theme="dark"\]\s*\{([^}]+)\}', content).group(1)
    light_block = re.search(r'\[data-theme="light"\]\s*\{([^}]+)\}', content).group(1)

    root_vars = parse_css_vars(root_block)
    dark_vars = parse_css_vars(dark_block)
    light_vars = parse_css_vars(light_block)

    for theme_name, tvars in [("dark", dark_vars), ("light", light_vars)]:
        for bg_tok in ("--color-bg", "--color-surface", "--color-surface-card"):
            bg_hex = resolve_var(tvars[bg_tok], tvars, root_vars)
            for fg_tok in ("--color-text-primary", "--color-text-secondary", "--color-text-muted", "--color-accent-text", "--color-accent-secondary"):
                fg_hex = resolve_var(tvars[fg_tok], tvars, root_vars)
                ratio = contrast_ratio(bg_hex, fg_hex)
                assert ratio >= 4.5, (
                    f"{theme_name} contrast failure: {fg_tok} ({fg_hex}) on {bg_tok} ({bg_hex}) = {ratio:.2f}:1 (< 4.5:1)"
                )

    print("✓ Design tokens & full dark/light WCAG AA contrast validation PASSED")


def test_all_svgs():
    svg_files = sorted(glob.glob("assets/**/*.svg", recursive=True))
    assert len(svg_files) >= 20, f"Expected at least 20 SVGs, found {len(svg_files)}"
    emoji_re = re.compile(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]')
    for path in svg_files:
        try:
            tree = ET.parse(path)
            root = tree.getroot()
            assert "viewBox" in root.attrib, f"{path} missing viewBox"
            assert len(root) > 0, f"{path} has no elements"
        except Exception as e:
            raise AssertionError(f"Invalid XML in {path}: {e}")
        with open(path, "r", encoding="utf-8") as f:
            txt = f.read()
        assert 'font-weight="900"' not in txt, f"{path} uses unsupported font-weight 900"
        assert not emoji_re.search(txt), f"{path} contains raw Unicode emoji instead of vector icons"
    print(f"✓ All {len(svg_files)} SVG vector assets parsed cleanly (valid viewBox, no faux-bold 900, no emojis)")


def test_14_deliverables():
    deliverables = {
        "1. Primary, Compact & Secondary Logos": [
            "assets/logos/kads-logo-primary-dark.svg",
            "assets/logos/kads-logo-primary-light.svg",
            "assets/logos/kads-logo-compact-dark.svg",
            "assets/logos/kads-logo-compact-light.svg",
            "assets/logos/kads-logo-secondary-dark.svg",
            "assets/logos/kads-logo-secondary-light.svg",
        ],
        "2. Brand Symbol & Favicons": [
            "assets/logos/kads-symbol.svg",
            "assets/logos/favicons/favicon-16x16.svg",
            "assets/logos/favicons/favicon-32x32.svg",
            "assets/logos/favicons/favicon-32x32.png",
            "assets/logos/favicons/favicon-64x64.svg",
            "assets/logos/favicons/favicon-512x512.svg",
            "assets/logos/favicons/favicon-512x512.png",
        ],
        "3. Light & Dark Logo Variations": [
            "assets/logos/kads-logo-primary-dark.svg",
            "assets/logos/kads-logo-primary-light.svg",
            "assets/logos/kads-monochrome-black.svg",
            "assets/logos/kads-monochrome-white.svg",
        ],
        "4. Brand Color Palette": ["css/brand-system.css"],
        "5. Typography System": ["css/brand-system.css"],
        "6. Brand Guidelines & Usage Rules": ["docs/brand-guidelines.md"],
        "7. Business Card Design": [
            "assets/stationery/business-card-dark.svg",
            "assets/stationery/business-card-light.svg",
            "assets/stationery/business-cards.html",
        ],
        "8. Letterhead & Document Templates": [
            "assets/stationery/letterhead.svg",
            "assets/stationery/letterhead-template.html",
        ],
        "9. Email Signature": [
            "assets/templates/email-signature.html",
            "assets/logos/kads-avatar-badge.png",
        ],
        "10. Social Media Profile & Covers": [
            "assets/social/linkedin-cover.svg",
            "assets/social/twitter-cover.svg",
            "assets/social/profile-avatar.svg",
            "assets/social/profile-avatar.png",
        ],
        "11. Instagram & LinkedIn Post Templates": ["assets/templates/social-media-cards.html"],
        "12. Company Presentation Template": ["assets/templates/presentation-deck.html"],
        "13. Website Visual Identity Direction": ["index.html"],
        "14. Branded Stationery & Merchandise Mockups": ["assets/merchandise/merchandise-specs.svg"],
    }

    for name, files in deliverables.items():
        for f in files:
            assert os.path.exists(f), f"Deliverable '{name}' missing file: {f}"

    print("✓ All 14 Brand Deliverables (including PNG exports & compact lockups) verified present")


def test_html_and_placeholders():
    html_files = ["index.html"] + sorted(glob.glob("assets/**/*.html", recursive=True))
    forbidden_fabricated = [
        "Alexander Chen",
        "ALEXANDER CHEN",
        "KADS Digital Solutions LLC",
        "Case Study #084",
        "4.8x ROI",
    ]
    emoji_re = re.compile(r'[\U0001F300-\U0001FAFF\u2600-\u27BF]')
    total_links = 0

    for html_path in html_files:
        with open(html_path, "r", encoding="utf-8") as f:
            html = f.read()
        base_dir = os.path.dirname(html_path)

        assert 'name="viewport"' in html, f"{html_path} missing responsive viewport meta tag"
        assert "event.target" not in html, f"{html_path} uses deprecated implicit event.target"
        assert 'href="#"' not in html, f"{html_path} contains dead href='#' placeholder link"
        assert "font-weight: 900" not in html and "wght@600;700;800;900" not in html, (
            f"{html_path} requests unsupported font-weight 900 for Plus Jakarta Sans"
        )
        assert not emoji_re.search(html), f"{html_path} contains raw Unicode emoji instead of vector SVG icons"

        for bad in forbidden_fabricated:
            assert bad not in html, f"{html_path} contains fabricated entity/metric '{bad}' violating PRODUCT.md"

        links = re.findall(r'(?:src|href)=["\']([^"\']+\.(?:svg|png|html|css|md))["\']', html)
        for link in links:
            if link.startswith("http") or link.startswith("#"):
                continue
            clean_path = link.split("?")[0].split("#")[0]
            resolved = os.path.normpath(os.path.join(base_dir, clean_path))
            assert os.path.exists(resolved), f"Broken link in {html_path}: {link} -> {resolved}"
            total_links += 1

    # Also verify non-HTML assets don't contain fabricated identities
    for asset_path in glob.glob("assets/**/*.svg", recursive=True):
        with open(asset_path, "r", encoding="utf-8") as f:
            content = f.read()
        for bad in forbidden_fabricated:
            assert bad not in content, f"{asset_path} contains fabricated entity/metric '{bad}'"

    print(f"✓ All {len(html_files)} HTML pages & {total_links} local links verified (viewport, contrast, placeholders, no emojis)")


if __name__ == "__main__":
    try:
        test_tokens()
        test_all_svgs()
        test_14_deliverables()
        test_html_and_placeholders()
        print("\n==========================================")
        print("ALL BRAND VALIDATION SUITES PASSED (100%)")
        print("==========================================")
    except Exception as e:
        print(f"FAILED: {e}")
        sys.exit(1)
