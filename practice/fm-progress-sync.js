/* FangMath — make lesson progress follow the student's account, not the browser.
 *
 * Pairs with tools/supabase_progress.sql.
 *
 * Without this file, a child's progress lives only in localStorage ("fm-geo" and
 * "fm-qt-hist-*"), so it vanishes on a new device, a new browser or a cleared cache.
 *
 * Load it AFTER fm-levels-bridge.js, and tell it which ST key this page uses:
 *     <script src="fm-progress-sync.js" data-st-key="fm-geo"></script>
 *
 * Behaviour:
 *   - not signed in            -> does nothing at all; the page works exactly as before
 *   - signed in, online        -> pulls on load, pushes a few seconds after any change
 *   - signed in, offline       -> keeps working locally and pushes when the network returns
 *
 * Merging is monotonic in both directions: learned flags are unioned, counts take the
 * max, history is appended. Progress can go up but never backwards, so a stale device
 * coming back online can never wipe out work done somewhere else.
 */
(function () {
  "use strict";

  var TAG    = document.currentScript;
  var ST_KEY = (TAG && TAG.getAttribute("data-st-key")) || "";
  if (!ST_KEY) { console.warn("fm-progress-sync: no data-st-key on the script tag; sync disabled"); return; }

  var PUSH_DELAY = 4000;    // quiet period before a push
  var POLL       = 3000;    // how often we look for local changes
  var lastPushed = null;    // JSON we last sent, to avoid pointless traffic
  var timer      = null;
  var pulled     = false;

  function histKey() {
    var L = window.fmLv || {};
    return L.page ? "fm-qt-hist-" + L.page : null;
  }
  function course() {
    var L = window.fmLv || {};
    return L.CID || ST_KEY;           // CID is the course id the bridge already uses
  }
  function readJSON(k, dflt) {
    try { return JSON.parse(localStorage.getItem(k) || JSON.stringify(dflt)); } catch (e) { return dflt; }
  }
  function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------------- merge (mirrors fm_state_merge / fm_hist_merge in SQL) -------- */

  function numMaxInto(target, src) {
    if (!src) return;
    Object.keys(src).forEach(function (k) {
      var a = +target[k] || 0, b = +src[k] || 0;
      if (b > a) target[k] = b;
      else if (!(k in target)) target[k] = a;
    });
  }

  /* Merges `src` INTO `dst` without replacing any object that already exists.
     This matters: the page keeps live references such as `st = ST.ch[CH.id]`, so
     reassigning ST.ch or a chapter object would leave those pointing at stale data
     and later writes would silently go nowhere. */
  function mergeStateInto(dst, src) {
    if (!src) return dst;
    dst.ch = dst.ch || {};
    var sch = src.ch || {};
    Object.keys(sch).forEach(function (cid) {
      var s = sch[cid] || {};
      var d = dst.ch[cid] || (dst.ch[cid] = { rec: null, level: {}, solved: {}, learned: {} });
      d.learned = d.learned || {}; d.solved = d.solved || {}; d.level = d.level || {};
      Object.keys(s.learned || {}).forEach(function (t) { if (s.learned[t]) d.learned[t] = true; });
      numMaxInto(d.solved, s.solved);
      numMaxInto(d.level,  s.level);
      if (d.rec == null && s.rec != null) d.rec = s.rec;
    });
    var dAt = +dst.curAt || 0, sAt = +src.curAt || 0;
    if (sAt >= dAt && src.cur) { dst.cur = src.cur; dst.curAt = sAt; }
    else if (!dst.cur && src.cur) dst.cur = src.cur;
    return dst;
  }

  function mergeHist(a, b) {
    var out = [], seen = {};
    (a || []).concat(b || []).forEach(function (r) {
      if (!r || r.at == null) return;
      var k = [r.ch, r.kind, r.cp, r.title, r.at].join("|");
      if (seen[k]) return;
      seen[k] = 1; out.push(r);
    });
    out.sort(function (x, y) { return (+y.at || 0) - (+x.at || 0); });
    return out.slice(0, 300);
  }

  /* ---------------------------------------------------------------- plumbing ---- */

  function ready() {
    return window.fmLv && typeof window.fmLv.getKid === "function" &&
           window.fmLv.client && typeof ST !== "undefined";
  }
  function kid() { try { return window.fmLv.getKid(); } catch (e) { return null; } }

  function persist(state) {
    writeJSON(ST_KEY, state);
    try { if (window.fmLv && typeof window.fmLv.progRefresh === "function") window.fmLv.progRefresh(true); } catch (e) {}
  }

  function localState() {
    // ST is the live object the page is editing; localStorage is only its mirror.
    return (typeof ST !== "undefined" && ST) ? ST : readJSON(ST_KEY, { cur: "ch1", ch: {} });
  }

  async function pull() {
    var k = kid(); if (!k || !k.token) return;
    var c = window.fmLv.client(); if (!c) return;
    try {
      var r = await c.rpc("fm_kid_progress_get", { p_token: k.token, p_course: course() });
      if (r.error) { console.warn("fm-progress-sync pull", r.error.message); return; }
      var row = (r.data && r.data[0]) || null;
      if (row) {
        mergeStateInto(localState(), row.state || {});
        var hk = histKey();
        if (hk) writeJSON(hk, mergeHist(readJSON(hk, []), row.hist || []));
        persist(localState());
      }
      pulled = true;
      push(true);           // send anything this device had that the server lacks
    } catch (e) { /* offline: keep working locally */ }
  }

  async function push(force) {
    var k = kid(); if (!k || !k.token) return;
    var c = window.fmLv.client(); if (!c) return;
    var hk = histKey();
    var payload = { state: localState(), hist: hk ? readJSON(hk, []) : [] };
    var sig = JSON.stringify(payload);
    if (!force && sig === lastPushed) return;
    try {
      var r = await c.rpc("fm_kid_progress_put", {
        p_token: k.token, p_course: course(), p_state: payload.state, p_hist: payload.hist
      });
      if (r.error) {
        if (/sign in again/i.test(r.error.message)) { try { localStorage.removeItem("fm-kid"); } catch (e) {} }
        else console.warn("fm-progress-sync push", r.error.message);
        return;                       // keep lastPushed unset so we retry
      }
      lastPushed = sig;
      var row = (r.data && r.data[0]) || null;
      if (row) {                      // adopt the server's merged copy (only ever adds)
        mergeStateInto(localState(), row.state || {});
        if (hk) writeJSON(hk, mergeHist(readJSON(hk, []), row.hist || []));
        persist(localState());
      }
    } catch (e) { /* offline: try again on the next change or next load */ }
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () { push(false); }, PUSH_DELAY);
  }

  function watch() {
    var last = JSON.stringify(localState()) + "|" + (histKey() ? localStorage.getItem(histKey()) : "");
    var lastCur = localState().cur;
    setInterval(function () {
      if (!pulled) return;
      // The page sets ST.cur when a chapter is opened but has no notion of "when",
      // so stamp it here; without this, every pull would overwrite the local position.
      var s = localState();
      if (s.cur !== lastCur) { lastCur = s.cur; s.curAt = Date.now(); writeJSON(ST_KEY, s); }
      var now = JSON.stringify(s) + "|" + (histKey() ? localStorage.getItem(histKey()) : "");
      if (now !== last) { last = now; schedule(); }
    }, POLL);

    // don't lose the last few seconds of work when the tab goes away
    document.addEventListener("visibilitychange", function () { if (document.hidden) push(false); });
    window.addEventListener("pagehide", function () { push(false); });
    window.addEventListener("online", function () { push(true); });
  }

  function start() {
    if (!ready()) return setTimeout(start, 150);
    if (!kid()) return;               // signed out: stay purely local, exactly as before
    pull();
    watch();
  }

  window.fmProg = { pull: pull, push: push, mergeStateInto: mergeStateInto, mergeHist: mergeHist };
  start();
})();
