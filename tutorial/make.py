"""Builds the narrated tutorial videos in docs/ (needs macOS `say`, ffmpeg and Google Chrome)."""
import pathlib, subprocess, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
URL = "roshanrobinroy-eng.github.io/doomsday-spoiler-filter"
VOICE = "Samantha"

def row(text, hot=False, right="›"):
    return f'<div class="row{" hot" if hot else ""}"><span>{text}</span><span class="r">{right}</span></div>'
def toggle(text, hot=False):
    return row(text, hot, '<i class="sw"></i>')
def card(head, *items):
    return f'<div class="card"><div class="head">{head}</div>{"".join(items)}</div>'
def btn(text, hot=True):
    return f'<div class="btn{" hot" if hot else ""}">{text}</div>'
def bar(address):
    return f'<div class="addr">{address}</div>'
def hidden():
    return '<div class="hidden">🛡 Spoiler hidden</div>'
def big(icon, text):
    return f'<div class="big"><div class="icon">{icon}</div><div>{text}</div></div>'

# (heading, picture, caption, narration or None to read the caption)
DESKTOP = [
 ("Doomsday Spoiler Filter", big("🛡", "Desktop setup"), "Hide Avengers: Doomsday spoilers before you see them.",
  "Here is how to set up the Doomsday Spoiler Filter on your computer. It takes about two minutes."),
 ("1. Download", card(URL, btn("Download the extension")), "Open the install page and download the extension.", None),
 ("2. Unzip", card("Downloads", row("🗜 spoiler-shield.zip", right=""), row("📁 spoiler-shield", True, "keep this")),
  "Unzip it, and keep the folder somewhere permanent.", "Unzip the download. Keep that folder, because the browser runs the filter from it."),
 ("3. Open extensions", card("Chrome", bar("chrome://extensions")), "In Chrome, type chrome://extensions. In Brave, brave://extensions.",
  "In Chrome, type chrome, colon, slash slash, extensions in the address bar. In Brave, type brave instead of chrome."),
 ("4. Developer mode", card("Extensions", toggle("Developer mode", True)), "Turn on Developer mode, at the top right.", None),
 ("5. Load the folder", card("Extensions", btn("Load unpacked"), row("📁 spoiler-shield", True, "Select")),
  "Click Load unpacked and choose the folder you unzipped.", None),
 ("6. Reload your tabs", big("🔄", "Reload open pages"), "Reload any tabs that were already open.", None),
 ("It works", card("YouTube", hidden(), row("Sourdough for beginners", right=""), hidden()),
  "Spoilers are covered. Don't click a covered box unless you want to see it.", "Spoilers now show as covered boxes. Don't click one unless you really want to see it."),
 ("Settings", card("🛡 Doomsday Spoiler Filter", toggle("Protection on"), row("Strength", right="Maximum"), toggle("Hide comments"), toggle("Block Shorts and Reels")),
  "Click the extension icon to change strength, comments and Shorts.", None),
 ("Safari on Mac", card("Userscripts app", row("1. Install Userscripts from the App Store", right=""), row("2. Put spoiler-shield.user.js in its folder", True, ""), toggle("3. Safari Settings › Extensions"), row("4. Other Websites", right="Allow")),
  "Using Safari instead? Use the free Userscripts app.",
  "If you use Safari instead, install the free Userscripts app. Download the file called spoiler shield dot user dot J S, and put it directly inside the folder Userscripts is using. Then turn Userscripts on in Safari's extension settings, allow it on other websites, and reload your page."),
 ("Stay safe", big("🤫", "Enjoy the film"), "Pictures and phone apps can still spoil you. Scroll carefully.",
  "One last thing. The filter reads text, so a picture with an innocent title can still get through, and phone apps are not filtered. Scroll carefully, and enjoy the film."),
]

IPHONE = [
 ("Doomsday Spoiler Filter", big("🛡", "iPhone setup"), "Works in Safari. Not in Chrome or the YouTube app.",
  "Here is how to set up the Doomsday Spoiler Filter on your iPhone. It works in Safari only. It does not work in Chrome, or inside the YouTube app."),
 ("1. Get Userscripts", card("App Store", row("&lt;/&gt; Userscripts", right=""), btn("Get")), "Install the free Userscripts app.", None),
 ("2. Choose a folder", card("Userscripts app", btn("Set Userscripts Directory"), row("📁 Userscripts", True, "Open")),
  "Open the app, set its directory, and pick or create a folder.", None),
 ("3. Turn it on", card("Settings › Apps › Safari › Extensions", toggle("Userscripts", True), toggle("Private Browsing"), row("Other Websites", True, "Allow ›")),
  "Turn Userscripts on, and set Other Websites to Allow.",
  "Open Settings, then Apps, Safari, Extensions, and Userscripts. Turn it on, and set Other Websites to Allow. This lets it read pages, so it can hide spoilers."),
 ("4. Open the filter file", card("Safari", bar(URL + "/spoiler-shield.user.js"), '<pre>// ==UserScript==\n// @name  Doomsday Spoiler Filter\n...</pre>'),
  "In Safari, open the file link shown on the install page.",
  "In Safari, open the install page, and tap the file called spoiler shield dot user dot J S. If you see a page full of code, that is expected."),
 ("5. Install it", card("Address bar menu", row("&lt;/&gt; Userscripts", True), btn("Install")),
  "Tap the icon at the left of the address bar, then Userscripts, then install.", "Tap the icon at the left end of the address bar, tap Userscripts, then tap the install prompt and confirm."),
 ("6. Check it", card("youtube.com", bar("youtube.com"), hidden(), row("Sourdough for beginners", right=""), hidden()),
  "Reload YouTube in Safari. Spoilers should be covered.", "Now go to youtube dot com in Safari and reload. Spoilers should be covered. If they are not, check that Userscripts lists the Doomsday Spoiler Filter."),
 ("7. Make Safari default", card("Settings › Apps › Safari", row("Default Browser App", True, "Safari ›")),
  "Until you've seen the film, so links don't open somewhere unfiltered.", "Until you have seen the film, make Safari your default browser, so links don't open somewhere unfiltered."),
 ("Stay safe", big("🤫", "Enjoy the film"), "Delete or lock the YouTube, Instagram and X apps.",
  "Finally, delete or lock the YouTube, Instagram and X apps, and turn off their notifications. Enjoy the film."),
]

TIPS = [
 ("How to Avoid Doomsday Spoilers", big("🤐", "Before you see the film"), "Stay spoiler free until you've watched Avengers: Doomsday.",
  "How to avoid Doomsday spoilers. Here are a few quick habits, and then a free filter for your browser."),
 ("Turn off notifications", card("Your phone", toggle("Do this for YouTube, Instagram and X"), row("Group chats", True, "Mute")),
  "One video title on your lock screen is enough.", "First, turn off notifications for YouTube, Instagram and X, and mute your group chats. One title on your lock screen is enough to spoil you."),
 ("Mute words", card("X and Instagram settings", row("X: Muted words", True), row("Instagram: Hidden Words", True), row("Add: Doomsday, Avengers, Marvel, Doom", right="")),
  "Add the film's words to each app's mute list.", "Next, add words like Doomsday, Avengers, Marvel and Doom to muted words on X, and hidden words on Instagram. These lists will not catch everything."),
 ("Skip the risky places", card("Until you've seen it", row("Comment sections", right="✕"), row("Shorts and Reels", right="✕"), row("Movie and reaction channels", right="✕")),
  "Spoilers hide in comments and short videos.", "Stay out of comment sections, Shorts and Reels, even under videos that have nothing to do with the film."),
 ("Use a spoiler filter", big("🛡", "Free, for your browser"), "Now set up the Doomsday Spoiler Filter.",
  "Finally, set up the free Doomsday Spoiler Filter. It hides spoilers in your browser. Desktop comes first, then iPhone."),
]

CSS = CSS = """*{box-sizing:border-box}body{margin:0;width:100vw;height:100vh;overflow:hidden;background:#14161c;color:#eef;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:28px}
h1{margin:0;font-size:36px;text-align:center}.cap{font-size:23px;line-height:1.35;text-align:center;max-width:820px;margin:0}
.card{width:min(620px,100%);background:#1f222b;border:1px solid #3a3e4b;border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:9px}
.head{color:#9a9eab;font-size:16px;word-break:break-all}.row{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#2a2e39;border-radius:10px;padding:11px 14px;font-size:20px;border:3px solid transparent}
.r{color:#9a9eab;white-space:nowrap}.hot{border-color:#ff4d5e!important;box-shadow:0 0 0 6px #ff4d5e33}.sw{display:inline-block;vertical-align:middle;width:48px;height:28px;border-radius:20px;background:#34c759;position:relative;flex:none}.sw:after{content:"";position:absolute;right:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff}
.btn{align-self:center;background:#c82837;border-radius:10px;padding:12px 26px;font-size:21px;font-weight:600;border:3px solid transparent}
.addr{background:#0e0f13;border:3px solid #ff4d5e;border-radius:30px;padding:12px 18px;font-size:19px;word-break:break-all;text-align:center}
.hidden{background:#0e0f13;border-radius:10px;padding:19px;text-align:center;font-weight:600;font-size:19px}pre{margin:0;color:#9a9eab;font-size:14px;white-space:pre-wrap}
.big{text-align:center;font-size:30px;font-weight:600}.icon{font-size:130px}"""

def run(*cmd):
    subprocess.run([str(c) for c in cmd], check=True, capture_output=True, timeout=120)

def build(name, slides, width, height):
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        parts = []
        for i, (head, picture, caption, speech) in enumerate(slides):
            page, png, audio, part = (tmp / f"{i:02}.{e}" for e in ("html", "png", "aiff", "mp4"))
            page.write_text(f'<meta charset="utf-8"><style>{CSS}</style><h1>{head}</h1>{picture}<p class="cap">{caption}</p>')
            run(CHROME, "--headless=new", f"--user-data-dir={tmp}/chrome", "--no-first-run", "--hide-scrollbars",
                "--force-device-scale-factor=2", f"--window-size={width},{height}", f"--screenshot={png}", page.as_uri())
            run("say", "-v", VOICE, "-r", "170", "-o", audio, speech or caption)
            run("ffmpeg", "-y", "-loop", "1", "-framerate", "30", "-i", png, "-i", audio, "-af", "apad=pad_dur=0.8",
                "-c:v", "libx264", "-tune", "stillimage", "-pix_fmt", "yuv420p", "-c:a", "aac", "-ar", "44100", "-b:a", "128k", "-shortest", part)
            parts.append(part)
        listing = tmp / "list.txt"
        listing.write_text("".join(f"file '{p}'\n" for p in parts))
        out = ROOT / "docs" / name
        run("ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", listing, "-c", "copy", "-movflags", "+faststart", out)
        sheet = ROOT / "tutorial" / name.replace(".mp4", "-preview.png")
        run("ffmpeg", "-y", "-pattern_type", "glob", "-i", tmp / "*.png", "-vf",
            f"scale={width // 3}:-1,tile=4x3:padding=8:color=white", "-frames:v", "1", sheet)

build("tutorial-desktop.mp4", DESKTOP, 960, 540)
build("tutorial-iphone.mp4", IPHONE, 540, 960)

# The main video (also the YouTube upload): tips, then both setups, widescreen.
for name, slides in (("tips.mp4", TIPS), ("iphone-wide.mp4", IPHONE)):
    build(name, slides, 960, 540)
    (ROOT / "docs" / name).replace(ROOT / "tutorial" / name)
    (ROOT / "tutorial" / name.replace(".mp4", "-preview.png")).unlink()
inputs = [ROOT / "tutorial/tips.mp4", ROOT / "docs/tutorial-desktop.mp4", ROOT / "tutorial/iphone-wide.mp4"]
fit = "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:-1:-1:color=0x14161c,setsar=1,fps=30"
graph = "".join(f"[{i}:v]{fit}[v{i}];" for i in range(3)) + "".join(f"[v{i}][{i}:a]" for i in range(3)) + "concat=n=3:v=1:a=1[v][a]"
run("ffmpeg", "-y", *[x for f in inputs for x in ("-i", f)], "-filter_complex", graph, "-map", "[v]", "-map", "[a]",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart",
    ROOT / "docs/how-to-avoid-doomsday-spoilers.mp4")

start = 0.0
for label, f in zip(("Tips", "Desktop setup", "iPhone setup"), inputs):
    print(f"{int(start // 60)}:{int(start % 60):02} {label}")
    start += float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)],
                                  check=True, capture_output=True, text=True).stdout)
print("total seconds", round(start))
