#!/usr/bin/env python3
"""Bundle Magic Forest Animal Party into a zero-dependency standalone HTML file."""

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
OUT_FILE = ROOT / "magic-forest-party-standalone.html"

CSS_FILES = ["styles.css", "print.css"]
JS_FILES = [
    "js/i18n-data.js",
    "js/svgs.js",
    "js/audio.js",
    "js/state.js",
    "js/games.js",
    "js/stickers.js",
    "js/print-kit.js",
    "js/parent-ui.js",
    "js/app.js",
]


def main() -> int:
    html = (ROOT / "index.html").read_text(encoding="utf-8")

    # Inline CSS files
    css_chunks = []
    for rel in CSS_FILES:
        css_text = (ROOT / rel).read_text(encoding="utf-8")
        css_chunks.append(f"/* --- {rel} --- */\n{css_text}")
    inline_style = "<style>\n" + "\n\n".join(css_chunks) + "\n</style>"

    html = re.sub(
        r'\s*<link rel="stylesheet" href="styles\.css(?:\?[^"]*)?"\s*/>\s*<link rel="stylesheet" href="print\.css(?:\?[^"]*)?"\s*/>',
        "\n  " + inline_style,
        html,
        count=1,
    )

    # Inline JS files (escape </script safely)
    js_chunks = []
    for rel in JS_FILES:
        js_text = (ROOT / rel).read_text(encoding="utf-8").replace("</script>", "<\\/script>")
        js_chunks.append(f"// --- {rel} ---\n{js_text}")
    inline_script = "<script>\n" + "\n\n".join(js_chunks) + "\n</script>"

    script_block_pattern = re.compile(
        r'\s*<!-- Scripts.*?-->\s*(?:<script src="js/[^"]+"></script>\s*)+',
        re.DOTALL,
    )
    html, count = script_block_pattern.subn("\n  " + inline_script + "\n", html, count=1)
    if count != 1:
        print("ERROR: Failed to replace script block in index.html", file=sys.stderr)
        return 1

    # Verify zero external CDN URLs or unresolved local links remain
    if 'href="styles.css' in html or 'src="js/' in html:
        print("ERROR: Unresolved local asset references remain", file=sys.stderr)
        return 1
    if re.search(r'https?://(?!www\.w3\.org/2000/svg)', html):
        print("ERROR: Unexpected external HTTP/HTTPS URL found in standalone bundle", file=sys.stderr)
        return 1

    OUT_FILE.write_text(html, encoding="utf-8")
    print(f"Built standalone bundle: {OUT_FILE} ({OUT_FILE.stat().st_size:,} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
