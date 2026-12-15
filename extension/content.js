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
