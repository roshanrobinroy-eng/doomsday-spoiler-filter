const test = require("node:test");
const assert = require("node:assert");
require("../extension/terms.js");
require("../extension/matcher.js");
const make = (o) => SS_createMatcher({ ...SS_DEFAULTS, ...o });

test("blocks obvious and disguised spoilers", () => {
  const m = make();
  for (const s of ["Avengers: Doomsday ENDING explained", "AVENGERSDOOMSDAY", "#AvengersDoomsdaySpoilers",
    "@MarvelStudios", "youtube.com/@NewRockstars", "Spider-Man", "spiderman", "Dr. Doom unmasked", "d00msday",
    "M​arvel news", "Ávengers", "Loki returns?!", "Robert Downey Jr. interview", "that post-credit scene",
    "Marvel's next move", "X-Men cameo"]) assert.ok(m(s), s);
});

test("leaves ordinary content alone", () => {
  const m = make();
  for (const s of ["A marvelous day for gardening", "#marvelous sunset", "Storm warning for the coast",
    "The vision for our company", "How to bake bread", "Thorough review of this laptop", "Wondering about taxes",
    "My baseball cap collection"]) assert.ok(!m(s), s);
});

test("balanced mode needs evidence for short names", () => {
  const m = make({ mode: "balanced" });
  assert.ok(!m("My dog Loki loves the park"));
  assert.ok(m("Loki trailer breakdown"));
  assert.ok(m("Thor and Hulk"));
});

test("custom words, ignored phrases and cast toggle", () => {
  assert.ok(make({ custom: ["herbie"] })("HERBIE is back"));
  assert.ok(!make({ allow: ["doomsday clock"] })("The Doomsday Clock moved"));
  assert.ok(!make({ cast: false })("Pedro Pascal cooks dinner"));
});
