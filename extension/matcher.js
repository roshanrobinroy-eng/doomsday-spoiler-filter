globalThis.SS_DEFAULTS = {
  enabled: true, mode: "max", style: "cover", cast: true, hideComments: true,
  blankFeeds: true, blurImages: false, custom: [], allow: [], allowSites: []
};

globalThis.SS_createMatcher = function (settings) {
  const T = globalThis.SS_TERMS;
  const norm = (s) => String(s || "").normalize("NFKD")
    .replace(/[\p{M}­​-‏⁠﻿]/gu, "")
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
  const strong = compile([...T.strong, ...(settings.cast ? T.cast : []), ...(max ? T.maxOnly : []), ...(settings.custom || [])]);
  const names = compile(T.names);
  const common = compile(T.common);
  const context = compile(T.context);
  const allow = compile(settings.allow || []);
  const roots = new RegExp(T.roots.join("|").replace("marvel|", "marvel(?!l?ous)|"));
  const hits = (re, s) => new Set(s.match(re) || []).size;

  function check(text) {
    if (strong && hits(strong, text)) return true;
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
