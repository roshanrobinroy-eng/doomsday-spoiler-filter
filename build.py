"""Builds docs/ downloads (GitHub Pages) and safari/: the extension zip and the userscript."""
import pathlib, zipfile
root = pathlib.Path(__file__).parent
ext, dist = root / "extension", root / "docs"
dist.mkdir(exist_ok=True)
header = """// ==UserScript==
// @name         Spoiler Shield: Marvel & Doomsday
// @version      1.0.0
// @match        *://*/*
// @description  Hides Marvel and Doomsday spoilers.
// @run-at       document-start
// @inject-into  content
// ==/UserScript==
globalThis.SS_USERSCRIPT = true;
"""
body = "\n".join((ext / f).read_text() for f in ("terms.js", "matcher.js", "content.js"))
(dist / "spoiler-shield.user.js").write_text(header + body)
safari = root / "safari"
safari.mkdir(exist_ok=True)
(safari / "spoiler-shield.user.js").write_text(header + body)
with zipfile.ZipFile(dist / "spoiler-shield.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(ext.iterdir()):
        z.write(f, f.name)
