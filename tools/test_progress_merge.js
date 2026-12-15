// Stub the browser bits the module needs, then load it and test the merge directly.
const store = {};
global.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
global.document = {
  currentScript: { getAttribute: n => (n === "data-st-key" ? "fm-geo" : null) },
  addEventListener: () => {}, hidden: false
};
global.window = global;
global.ST = { cur: "ch1", ch: {} };
// make ready() pass but kid() return null, so start() exits without timers
global.window.fmLv = { getKid: () => null, client: () => null, page: "geo", CID: "geometry" };

require(require("path").join(__dirname, "..", "practice", "fm-progress-sync.js"));
const { mergeStateInto, mergeHist } = global.window.fmProg;

let fails = 0;
const eq = (label, got, want) => {
  const g = JSON.stringify(got), w = JSON.stringify(want);
  const ok = g === w; if (!ok) fails++;
  console.log((ok ? "ok   " : "FAIL ") + label + (ok ? "" : `\n       got  ${g}\n       want ${w}`));
};

/* 1. learned flags union across two devices */
let local = { cur: "ch1", ch: { ch1: { learned: { a: true }, solved: {}, level: {}, rec: null } } };
mergeStateInto(local, { ch: { ch1: { learned: { b: true }, solved: {}, level: {} } } });
eq("learned unions", local.ch.ch1.learned, { a: true, b: true });

/* 2. solved counts take the MAX, never sum, never overwrite */
local = { ch: { ch1: { learned: {}, solved: { "t1": 7 }, level: {}, rec: null } } };
mergeStateInto(local, { ch: { ch1: { solved: { "t1": 3, "t2": 5 } } } });
eq("solved takes max", local.ch.ch1.solved, { t1: 7, t2: 5 });

/* 3. a STALE device must not pull progress backwards */
local = { ch: { ch1: { learned: { a: true }, solved: { t1: 9 }, level: {}, rec: null } } };
mergeStateInto(local, { ch: { ch1: { learned: {}, solved: { t1: 1 } } } });
eq("stale device cannot reduce", local.ch.ch1.solved, { t1: 9 });
eq("stale device cannot unlearn", local.ch.ch1.learned, { a: true });

/* 4. object identity preserved — the page holds `st = ST.ch[id]` */
local = { ch: { ch1: { learned: {}, solved: {}, level: {}, rec: null } } };
const stRef = local.ch.ch1;
mergeStateInto(local, { ch: { ch1: { learned: { x: true }, solved: { q: 2 } } } });
eq("same chapter object kept", local.ch.ch1 === stRef, true);
eq("live ref sees merged data", stRef.learned, { x: true });

/* 5. a chapter only the server knows about gets created */
local = { ch: {} };
mergeStateInto(local, { ch: { ch7: { learned: { z: true }, solved: { s: 4 } } } });
eq("new chapter added", Object.keys(local.ch), ["ch7"]);

/* 6. cur follows the most recently used device */
local = { cur: "ch2", curAt: 100, ch: {} };
mergeStateInto(local, { cur: "ch9", curAt: 200, ch: {} });
eq("newer cur wins", local.cur, "ch9");
local = { cur: "ch2", curAt: 500, ch: {} };
mergeStateInto(local, { cur: "ch9", curAt: 200, ch: {} });
eq("older cur ignored", local.cur, "ch2");

/* 7. history: union, de-duplicated, newest first */
const h = mergeHist(
  [{ ch: "ch1", kind: "test", cp: "test", title: "T", score: 8, total: 10, at: 100 }],
  [{ ch: "ch1", kind: "test", cp: "test", title: "T", score: 8, total: 10, at: 100 },
   { ch: "ch2", kind: "test", cp: "test", title: "U", score: 9, total: 10, at: 300 }]
);
eq("hist de-duplicates", h.length, 2);
eq("hist newest first", h[0].at, 300);

/* 8. both test attempts kept, so bestTest can take the higher one */
const h2 = mergeHist(
  [{ ch: "ch1", kind: "test", cp: "test", title: "T", score: 5, total: 10, at: 100 }],
  [{ ch: "ch1", kind: "test", cp: "test", title: "T", score: 9, total: 10, at: 200 }]
);
eq("both attempts survive", h2.map(r => r.score).sort(), [5, 9]);

/* 9. cap at 300 */
const many = Array.from({ length: 400 }, (_, i) => ({ ch: "c", kind: "q", cp: "", title: "x" + i, at: i }));
eq("hist capped at 300", mergeHist(many, []).length, 300);

console.log(fails ? `\n${fails} FAILURE(S)` : "\nALL MERGE TESTS PASS");
process.exit(fails ? 1 : 0);
