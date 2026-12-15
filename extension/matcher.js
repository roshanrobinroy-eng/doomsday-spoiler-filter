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
