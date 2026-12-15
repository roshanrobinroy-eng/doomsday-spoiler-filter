// ==UserScript==
// @name         Doomsday Spoiler Filter
// @version      1.0.2
// @updateURL    https://roshanrobinroy-eng.github.io/doomsday-spoiler-filter/spoiler-shield.user.js
// @downloadURL  https://roshanrobinroy-eng.github.io/doomsday-spoiler-filter/spoiler-shield.user.js
// @match        *://*/*
// @description  Hides Marvel and Doomsday spoilers.
// @run-at       document-start
// @inject-into  content
// ==/UserScript==
globalThis.SS_USERSCRIPT = true;
// Edit these lists freely. All lowercase; spaces also match "-", "_" or nothing.
globalThis.SS_TERMS = {
  // Always blocked.
  strong: [
    "marvel", "marvel studios", "mcu", "avengers", "avenger", "avengers doomsday", "doomsday", "secret wars",
    "doctor doom", "dr doom", "dr. doom", "victor von doom", "latveria", "battleworld", "multiverse saga",
    "russo brothers", "kevin feige", "spider man", "brand new day", "x men", "fantastic four", "thunderbolts",
    "new avengers", "iron man", "captain america", "black panther", "doctor strange", "ant man", "shang chi",
    "deadpool", "wolverine", "scarlet witch", "black widow", "winter soldier", "professor x", "magneto",
    "reed richards", "sue storm", "invisible woman", "johnny storm", "human torch", "ben grimm", "franklin richards",
    "peggy carter", "steve rogers", "tony stark", "peter parker", "sam wilson", "bucky barnes", "bruce banner",
    "wakanda", "shuri", "namor", "talokan", "quantumania", "wandavision", "daredevil", "punisher", "galactus",
    "vengadores", "vingadores", "infinity stone", "infinity war", "endgame", "thanos", "wong", "mbaku", "m'baku"
  ],
  // Other scripts. Matched anywhere, because many of these languages do not put spaces between words.
  other: [
    // Chinese (traditional and simplified)
    "漫威", "復仇者", "复仇者", "末日崛起", "末日博士", "蜘蛛人", "蜘蛛俠", "蜘蛛侠", "鋼鐵人", "钢铁侠", "美國隊長", "美国队长",
    "雷神索爾", "雷神索尔", "X戰警", "X战警", "驚奇4超人", "神奇四侠", "神奇4侠", "秘密戰爭", "秘密战争", "小勞勃道尼", "小罗伯特·唐尼",
    // Japanese
    "マーベル", "アベンジャーズ", "ドゥームズデイ", "ドクター・ドゥーム", "スパイダーマン",
    // Korean
    "어벤져스", "둠스데이", "마블 스튜디오", "마블 영화", "닥터 둠", "스파이더맨",
    // Hindi and Marathi
    "मार्वल", "अवेंजर्स", "एवेंजर्स", "डूम्सडे", "डॉक्टर डूम", "स्पाइडर मैन",
    // Tamil, Telugu, Malayalam, Kannada, Bengali
    "மார்வெல்", "அவெஞ்சர்ஸ்", "டூம்ஸ்டே", "మార్వెల్", "అవెంజర్స్", "డూమ్స్‌డే",
    "മാർവൽ", "മാര്‍വല്‍", "അവഞ്ചേഴ്സ്", "അവെഞ്ചേഴ്സ്", "ഡൂംസ്ഡേ", "ಮಾರ್ವೆಲ್", "ಅವೆಂಜರ್ಸ್", "মার্ভেল", "অ্যাভেঞ্জার্স",
    // Russian, Arabic, Thai
    "марвел", "мстител", "доктор дум", "مارفل", "المنتقمون", "المنتقمين", "มาร์เวล", "อเวนเจอร์",
    // Ukrainian, Serbian, Bulgarian, Greek, Hebrew
    "месники", "осветници", "отмъстителите", "μάρβελ", "εκδικητές", "מארוול", "מארוול", "הנוקמים",
    // Persian, Urdu
    "مارول", "مارْوِل", "انتقام‌جویان", "ایونجرز", "اونجرز",
    // Punjabi, Gujarati, Odia, Sinhala
    "ਮਾਰਵਲ", "ਅਵੈਂਜਰਸ", "માર્વેલ", "એવેન્જર્સ", "ମାର୍ଭେଲ", "ආවෙන්ජර්ස්", "ඇවෙන්ජර්ස්",
    // Georgian, Armenian, Amharic
    "მარველ", "შურისმაძიებლები", "Մարվել", "ማርቭል",
    // Hungarian, Turkish, Vietnamese, Lithuanian, Latvian, Icelandic
    "bosszúállók", "yenilmezler", "biệt đội báo thù", "keršytojai", "atriebēji"
  ],
  // Short or shared names: blocked in Maximum mode; Balanced mode wants supporting evidence.
  names: [
    "thor", "loki", "hulk", "wanda", "gambit", "cyclops", "mystique", "nightcrawler", "yelena",
    "bucky", "sentry", "mjolnir", "asgard", "tva", "nick fury", "ghost", "red guardian", "us agent"
  ],
  // Everyday words: only blocked next to other evidence, in both modes.
  common: ["doom", "storm", "rogue", "beast", "vision", "the thing", "cap", "falcon", "multiverse", "incursion"],
  // Cast and crew (toggle in settings).
  cast: [
    "robert downey", "rdj", "chris evans", "chris hemsworth", "vanessa kirby", "anthony mackie", "sebastian stan",
    "letitia wright", "paul rudd", "wyatt russell", "tenoch huerta", "ebon moss bachrach", "simu liu",
    "florence pugh", "kelsey grammer", "lewis pullman", "danny ramirez", "joseph quinn", "david harbour",
    "winston duke", "hannah john kamen", "tom hiddleston", "patrick stewart", "ian mckellen", "alan cumming",
    "rebecca romijn", "james marsden", "channing tatum", "pedro pascal", "hayley atwell", "tom holland",
    "ryan reynolds", "hugh jackman", "russo bros"
  ],
  // Words that turn a "names" or "common" hit into a block.
  context: ["spoiler", "spoilers", "post credit", "post credits", "end credit", "end credits", "mid credits",
    "cameo", "cameos", "leak", "leaks", "leaked", "trailer", "box office", "ending explained", "movie review"],
  // Blocked in Maximum mode even with no other match.
  maxOnly: ["post credit", "post credits", "post credit scene", "end credit scene", "mid credit scene"],
  // Matched inside hashtags, handles and URL slugs (e.g. #avengersdoomsdayspoilers).
  roots: ["marvel", "avengers", "doomsday", "spiderman", "doctordoom", "drdoom", "secretwars", "xmen",
    "deadpool", "wolverine", "fantasticfour", "ironman", "captainamerica", "thunderbolts", "newrockstars"]
};

globalThis.SS_DEFAULTS = {
  enabled: true, mode: "max", style: "cover", cast: true, hideComments: true,
  blankFeeds: true, blurImages: false, custom: [], allow: [], allowSites: []
};

globalThis.SS_createMatcher = function (settings) {
  const T = globalThis.SS_TERMS;
  const norm = (s) => String(s || "").normalize("NFKD")
    .replace(/(\p{Script=Latin})\p{M}+/gu, "$1").replace(/[­​-‏⁠﻿]/g, "")
    .replace(/[‘’]/g, "'").toLowerCase();
  const source = (term) => norm(term).trim().split(/\s+/)
    .map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("[\\s\\-_.:]*");
  const compile = (list) => {
    const parts = list.filter((t) => t && t.trim()).map(source);
    return parts.length
      ? new RegExp(`(?<![\\p{L}\\p{N}])(?:${parts.join("|")})(?:'?s)?(?![\\p{L}\\p{N}])`, "gu")
      : null;
  };

  const max = settings.mode !== "balanced";
  const latin = (t) => /\p{Script=Latin}|^[\d\s]+$/u.test(t);
  const custom = (settings.custom || []).filter((t) => t && t.trim());
  const strong = compile([...T.strong, ...(settings.cast ? T.cast : []), ...(max ? T.maxOnly : []), ...custom.filter(latin)]);
  const names = compile(T.names);
  const common = compile(T.common);
  const context = compile(T.context);
  const allow = compile(settings.allow || []);
  const roots = new RegExp(T.roots.join("|").replace("marvel|", "marvel(?!l?ous)|"));
  const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const other = new RegExp([...T.other, ...custom.filter((t) => !latin(t))].map((t) => escape(norm(t).trim())).join("|"), "u");
  // Regional channels: MarvelTW, Marvel India, MarvelJP...
  const channel = /(?<![\p{L}\p{N}])marvel(?:tw|hk|in|india|uk|jp|japan|kr|korea|es|la|latam|br|brasil|fr|de|it|anz|ph|sg|my|id|th|me|studios|entertainment)(?!\p{L})/u;
  const hits = (re, s) => new Set(s.match(re) || []).size;

  function check(text) {
    if (strong && hits(strong, text)) return true;
    if (other.test(text) || channel.test(text)) return true;
    for (const tag of text.match(/[#@/][\p{L}\p{N}_\-]+/gu) || []) {
      if (roots.test(tag.replace(/[-_]/g, ""))) return true;
    }
    const n = hits(names, text), c = hits(common, text);
    if (max && n) return true;
    return n + c >= 2 || (n + c === 1 && hits(context, text) > 0);
  }

  return function matches(raw) {
    let text = norm(raw);
    if (!text) return false;
    if (allow) text = text.replace(allow, " ");
    if (check(text)) return true;
    // d00msday, m4rvel
    const plain = text.replace(/(?<=\p{L})[0134]|[0134](?=\p{L})/gu, (d) => ({ 0: "o", 1: "i", 3: "e", 4: "a" })[d]);
    return plain !== text && check(plain);
  };
};

(() => {
  if (globalThis.SS_RUNNING) return;
  globalThis.SS_RUNNING = true;

  const host = (globalThis.SS_TEST_HOST || location.hostname).replace(/^(www|m|mobile)\./, "");
  // The userscript build has no storage of its own, so it runs on the defaults.
  const api = globalThis.SS_USERSCRIPT ? null : globalThis.browser?.storage ? globalThis.browser : globalThis.chrome;

  // items: one post/video/comment each. nested: comments that contain replies.
  const SITES = {
    "youtube.com": {
      items: ["ytd-rich-item-renderer", "ytd-video-renderer", "ytd-compact-video-renderer", "ytd-grid-video-renderer",
        "ytd-playlist-video-renderer", "ytd-playlist-renderer", "ytd-channel-renderer", "yt-lockup-view-model",
        "ytd-comment-thread-renderer", "ytd-reel-item-renderer", "ytm-shorts-lockup-view-model",
        "ytd-notification-renderer", "ytd-post-renderer", "ytd-backstage-post-thread-renderer",
        "ytm-video-with-context-renderer", "ytm-rich-item-renderer", "ytm-compact-video-renderer",
        "ytm-comment-thread-renderer",
        "ytm-backstage-post-thread-renderer", "ytm-backstage-post-renderer", "ytm-post-renderer", ".ytSuggestionComponentSuggestion", ".ytp-ce-element", ".ytp-videowall-still",
        ".ytp-modern-videowall-still"],
      comments: "ytd-comments, ytm-comment-section-renderer, ytm-comments-entry-point-header-renderer",
      feeds: /^\/shorts/, shelves: "ytd-reel-shelf-renderer, ytd-rich-shelf-renderer[is-shorts], ytm-reel-shelf-renderer",
      always: "ytd-video-preview"
    },
    "x.com": { items: ['[data-testid="cellInnerDiv"]', '[data-testid="trend"]', '[data-testid="UserCell"]', '[role="listbox"] [role="option"]'],
      feeds: /^\/explore/, shelves: '[data-testid="sidebarColumn"] [aria-label*="Trending"]' },
    "instagram.com": { items: ["article", 'a[href*="/p/"]', 'a[href*="/reel/"]'], feeds: /^\/(explore|reels?)(\/|$)/ },
    "tiktok.com": { items: ['[data-e2e="recommend-list-item-container"]', '[data-e2e="search_top-item"]', '[data-e2e="comment-level-1"]'],
      feeds: /^\// },
    "reddit.com": { items: ["shreddit-post", "shreddit-comment", "search-telemetry-tracker", "article", ".thing"],
      nested: "shreddit-comment, .thing", comments: "shreddit-comment-tree, .commentarea" },
    "facebook.com": { items: ['[role="article"]', "[data-pagelet^='FeedUnit']"], feeds: /^\/(reel|watch)/ },
    "threads.com": { items: ['[data-pressable-container="true"]'] }
  };
  SITES["twitter.com"] = SITES["x.com"];
  SITES["threads.net"] = SITES["threads.com"];
  const siteKey = Object.keys(SITES).find((k) => host === k || host.endsWith("." + k));
  const site = SITES[siteKey] || null;
  const items = site ? site.items.join(",") : "article";

  const GENERIC = "article, li, figure, tr, h1, h2, h3, h4, h5, h6, p, blockquote, dd, a, yt-formatted-string";
  const SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TEXTAREA)$/;
  const ATTRS = ["aria-label", "title", "alt", "href", "post-title", "subreddit-prefixed-name", "placeholder"];

  let settings = { ...SS_DEFAULTS };
  let matches = null;
  let count = 0;
  let observer = null;
  let pageAllowed = "";

  const css = () => {
    const i = `:is(${items})`;
    let out = `
      [data-ss="blocked"] { position: relative !important; min-height: 44px; min-width: 120px; cursor: pointer !important; }
      a[data-ss="blocked"], span[data-ss="blocked"] { display: inline-block !important; }
      [data-ss="blocked"] > * { opacity: 0 !important; pointer-events: none !important; }
      [data-ss="blocked"] { color: transparent !important; text-shadow: none !important; background-image: none !important; }
      [data-ss="blocked"]::after { content: "🛡 Spoiler hidden"; position: absolute; inset: 0; z-index: 999;
        display: flex; align-items: center; justify-content: center; border-radius: 10px; background: #1b1d24;
        color: #c9ccd6; font: 600 13px system-ui, sans-serif; text-shadow: none; }
      [data-ss="blocked"][data-ss-armed]::after { content: "Click again to reveal"; background: #5b1f27; color: #fff; }
      #ss-cover { position: fixed; inset: 0; z-index: 2147483647; background: #111318; color: #eee; display: flex;
        flex-direction: column; gap: 16px; align-items: center; justify-content: center; text-align: center;
        font: 16px system-ui, sans-serif; padding: 24px; }
      #ss-cover button { font: inherit; padding: 10px 20px; border-radius: 8px; border: 1px solid #555;
        background: #262a35; color: #eee; cursor: pointer; }`;
    if (site) out += `html.ss-guard ${i}:not([data-ss]):not([data-ss] *) { visibility: hidden !important; }`;
    if (settings.style === "remove" && site) out += `[data-ss="blocked"] { display: none !important; }`;
    if (site?.always) out += `${site.always} { display: none !important; }`;
    if (settings.hideComments && site?.comments) out += `${site.comments} { display: none !important; }`;
    if (settings.blankFeeds && site?.shelves) out += `${site.shelves} { display: none !important; }`;
    if (settings.blurImages && site) out += `${i} :is(img, video) { filter: blur(22px) !important; } ${i} :is(img, video):hover { filter: none !important; }`;
    return out;
  };

  const style = document.createElement("style");
  const applyStyle = () => {
    style.textContent = css();
    if (!style.isConnected) document.documentElement.appendChild(style);
  };

  // All visible text plus labels and link addresses, space separated.
  function collect(root) {
    const out = [];
    const ownNested = site?.nested && root.matches(site.nested);
    const visit = (node) => {
      if (node.nodeType === 3) { out.push(node.nodeValue); return; }
      if (node.nodeType === 1) {
        if (SKIP.test(node.tagName) || (ownNested && node !== root && node.matches(site.nested))) return;
        for (const a of ATTRS) {
          const v = node.getAttribute(a);
          if (v) out.push(a === "href" ? safeDecode(v) : v);
        }
        if (node.shadowRoot) visit(node.shadowRoot);
      }
      for (let c = node.firstChild; c; c = c.nextSibling) visit(c);
    };
    visit(root);
    return out.join(" ");
  }
  function safeDecode(s) { try { return decodeURIComponent(s); } catch { return s; } }

  // The container to hide for a node: outermost item, except replies which hide alone.
  function containerOf(el) {
    let found = el.closest(items);
    if (!found || (site?.nested && found.matches(site.nested))) return found;
    for (let up = found.parentElement?.closest(items); up; up = up.parentElement?.closest(items)) found = up;
    return found;
  }

  function judge(el) {
    const text = collect(el);
    if (el.__ssText === text && el.hasAttribute("data-ss")) return;
    el.__ssText = text;
    const bad = matches(text);
    if (bad && el.__ssShown === text) { el.setAttribute("data-ss", "shown"); return; }
    if (bad && el.getAttribute("data-ss") !== "blocked") count++;
    el.setAttribute("data-ss", bad ? "blocked" : "ok");
    if (!bad) el.removeAttribute("data-ss-armed");
  }

  // Safety net for anything outside a known container (new layouts, other sites).
  function sweep(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = root.nodeType === 3 ? root : walker.nextNode(); n; n = walker.nextNode()) {
      const parent = n.parentElement;
      if (parent && n.nodeValue.trim().length > 1 && !SKIP.test(parent.tagName) && !containerOf(parent)
          && !parent.closest('#ss-cover, [contenteditable="true"], title, [data-ss="blocked"], [data-ss="shown"]')
          && matches(n.nodeValue)) {
        const target = parent.closest(GENERIC) || parent;
        if (target !== document.body && target !== document.documentElement) {
          target.setAttribute("data-ss", "blocked");
          count++;
        }
      }
      if (n === root) break;
    }
    const el = root.nodeType === 1 ? root : null;
    if (!el) return;
    for (const node of [el, ...el.querySelectorAll("img[alt], [aria-label], [title]")]) {
      if (node === document.body || node === document.documentElement || containerOf(node)) continue;
      const label = node.getAttribute("alt") || node.getAttribute("aria-label") || node.getAttribute("title");
      if (label && !node.closest('[data-ss="shown"]') && matches(label)) {
        const target = node.closest("figure, a") || node;
        target.setAttribute("data-ss", "blocked");
        // images cannot hold an overlay
        if (target.tagName === "IMG") target.style.setProperty("visibility", "hidden", "important");
      }
    }
  }

  function scan(nodes) {
    const containers = new Set();
    const loose = [];
    for (const node of nodes) {
      const el = node.nodeType === 1 ? node : node.parentElement;
      if (!el || !el.isConnected || el === style || el.closest("#ss-cover, head")) continue;
      const c = containerOf(el);
      if (c) containers.add(c);
      if (el.firstElementChild) {
        for (const inner of el.querySelectorAll(items)) containers.add(containerOf(inner));
      }
      if (!c) loose.push(node);
    }
    containers.forEach(judge);
    loose.forEach(sweep);
  }

  // Whole-page check: title, address and, on video pages, the headline and channel.
  function checkPage() {
    if (!matches || !document.documentElement) return;
    const url = location.href;
    const heading = siteKey === "youtube.com" && location.pathname === "/watch"
      ? [...document.querySelectorAll("ytd-watch-metadata h1, ytd-watch-metadata #channel-name")].map((e) => e.textContent).join(" ")
      : "";
    const feed = settings.blankFeeds && site?.feeds?.test(location.pathname);
    const bad = pageAllowed !== url
      && (feed || matches(`${document.title} ${heading} ${safeDecode(location.pathname + location.search)}`));
    let cover = document.getElementById("ss-cover");
    if (!bad) { cover?.remove(); return; }
    document.querySelectorAll("video, audio").forEach((m) => { m.pause(); });
    if (cover) return;
    cover = document.createElement("div");
    cover.id = "ss-cover";
    const msg = document.createElement("div");
    msg.textContent = feed ? "🛡 This picture feed is off while Doomsday Spoiler Filter is on." : "🛡 Doomsday Spoiler Filter blocked this page.";
    const back = document.createElement("button");
    back.textContent = "Go back";
    back.onclick = () => (history.length > 1 ? history.back() : location.assign("about:blank"));
    const show = document.createElement("button");
    show.textContent = "Show anyway";
    show.onclick = () => {
      if (show.dataset.armed) { pageAllowed = location.href; cover.remove(); }
      else { show.dataset.armed = "1"; show.textContent = "Sure? Click again"; }
    };
    cover.append(msg, back, show);
    document.documentElement.appendChild(cover);
  }

  function onClick(e) {
    const el = e.target.closest?.('[data-ss="blocked"]');
    if (!el) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type !== "click") return;
    if (el.hasAttribute("data-ss-armed")) {
      el.__ssShown = el.__ssText;
      el.setAttribute("data-ss", "shown");
      el.removeAttribute("data-ss-armed");
    } else {
      el.setAttribute("data-ss-armed", "");
      setTimeout(() => el.removeAttribute("data-ss-armed"), 4000);
    }
  }

  function stop() {
    observer?.disconnect();
    document.documentElement.classList.remove("ss-guard");
    document.querySelectorAll("[data-ss]").forEach((el) => {
      el.removeAttribute("data-ss");
      if (el.tagName === "IMG") el.style.removeProperty("visibility");
      delete el.__ssText;
    });
    document.getElementById("ss-cover")?.remove();
    style.remove();
    matches = null;
    count = 0;
  }

  function start() {
    stop();
    if (!settings.enabled || settings.allowSites.includes(host)) return;
    matches = SS_createMatcher(settings);
    applyStyle();
    if (site) document.documentElement.classList.add("ss-guard");
    observer = new MutationObserver((muts) => {
      const nodes = new Set();
      for (const m of muts) {
        if (m.type === "childList") {
          m.addedNodes.forEach((n) => nodes.add(n));
          if (m.removedNodes.length) nodes.add(m.target);
        } else nodes.add(m.target);
      }
      // removals only matter inside a container
      scan([...nodes].filter((n) => n !== document.body && n !== document.documentElement));
      if (site && !document.documentElement.classList.contains("ss-guard")) document.documentElement.classList.add("ss-guard");
    });
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS
    });
    if (document.body) scan([...document.body.children]);
    checkPage();
  }

  for (const type of ["click", "auxclick", "mousedown", "pointerdown"]) window.addEventListener(type, onClick, true);
  document.addEventListener("play", () => { if (document.getElementById("ss-cover")) checkPage(); }, true);
  document.addEventListener("DOMContentLoaded", () => { if (matches) { scan([...document.body.children]); checkPage(); } });
  setInterval(checkPage, 400);

  api?.runtime?.onMessage.addListener((msg, _sender, reply) => {
    if (msg === "ss-status" && window === window.top) reply({ host, count });
  });

  if (api?.storage) {
    // hide feed items at once, before the settings have loaded
    applyStyle();
    if (site) document.documentElement.classList.add("ss-guard");
    api.storage.local.get(SS_DEFAULTS, (saved) => { settings = { ...SS_DEFAULTS, ...saved }; start(); });
    api.storage.onChanged.addListener(() => {
      api.storage.local.get(SS_DEFAULTS, (saved) => { settings = { ...SS_DEFAULTS, ...saved }; start(); });
    });
  } else {
    start();
  }
})();
