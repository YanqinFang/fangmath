/* cal-sync.js — make calendar progress follow the student, and notice work
 * they have already done online.
 *
 * Two jobs:
 *
 *   1. SYNC. calendar.js keeps its ticked days in localStorage, so they vanish on a
 *      new device or a cleared cache. When a student is signed in we mirror them to
 *      the account using the progress RPCs that already exist — no new table, no new
 *      policy, nothing for anyone to run. The calendar rides along as its own
 *      "course" key, cal-<calendar id>.
 *
 *   2. AUTO. A day that points at a lesson section is already finished if the student
 *      has worked every topic for that section in the online practice. We read the
 *      levels page's own saved state and report it, so the child is not asked to tick
 *      a box for work the site can already see.
 *
 * Both are best-effort: signed out, offline, or RPC failure all degrade to exactly
 * the behaviour calendar.js had before this file existed.
 */
(function () {
  "use strict";

  var PUSH_DELAY = 2000;
  var ST_KEYS = { geometry: "fm-geo" };   // where each levels page keeps its state
  var timers = {}, lastPushed = {};

  function readJSON(k, dflt) {
    try { return JSON.parse(localStorage.getItem(k) || "null") || dflt; } catch (e) { return dflt; }
  }
  function auth() { return window.FM_AUTH || null; }
  function token() { var A = auth(); return A && A.kidToken ? A.kidToken() : null; }

  /* ---- 2. has the online practice for this section been finished? ---------- */

  function autoDone(course, sec) {
    if (!course || !sec) return false;
    var map = (window.FM_SEC_TOPICS || {})[course];
    var entry = map && map[sec];
    if (!entry || !entry.t || !entry.t.length) return false;

    var ST = readJSON(ST_KEYS[course] || "", null);
    var ch = ST && ST.ch && ST.ch[entry.ch];
    var learned = ch && ch.learned;
    if (!learned) return false;

    for (var i = 0; i < entry.t.length; i++) {
      if (!learned[entry.t[i]]) return false;
    }
    return true;
  }

  /* ---- 1. mirror the ticked days to the account --------------------------- */

  // fm_state_merge keeps {ch:{<key>:{learned:{...}}}} and lets the incoming side win
  // per key, so a day can be un-ticked as well as ticked.
  function toState(doneArray) {
    var learned = {};
    (doneArray || []).forEach(function (i) { learned["d" + i] = 1; });
    return { ch: { days: { learned: learned, solved: {}, level: {}, rec: null } } };
  }
  function fromState(state) {
    var learned = state && state.ch && state.ch.days && state.ch.days.learned;
    if (!learned) return null;
    var out = [];
    Object.keys(learned).forEach(function (k) {
      if (learned[k] && /^d\d+$/.test(k)) out.push(parseInt(k.slice(1), 10));
    });
    return out;
  }

  function courseKey(calId) { return ("cal-" + calId).slice(0, 40); }

  function pull(calId) {
    var A = auth(), tk = token();
    if (!A || !A.rpc || !tk) return Promise.resolve(null);
    return A.rpc("fm_kid_progress_get", { p_token: tk, p_course: courseKey(calId) })
      .then(function (r) {
        if (!r || r.error || !r.data || !r.data.length) return null;
        return fromState(r.data[0].state);
      })
      .catch(function () { return null; });
  }

  function push(calId, doneArray) {
    var tk = token();
    if (!tk) return;
    var payload = JSON.stringify(doneArray.slice().sort(function (a, b) { return a - b; }));
    if (lastPushed[calId] === payload) return;

    clearTimeout(timers[calId]);
    timers[calId] = setTimeout(function () {
      var A = auth();
      if (!A || !A.rpc) return;
      // Un-ticked days must be sent as an explicit 0, or the merge would never drop them.
      var state = toState(doneArray);
      var prev = lastPushed[calId] ? JSON.parse(lastPushed[calId]) : [];
      prev.forEach(function (i) {
        if (doneArray.indexOf(i) === -1) state.ch.days.learned["d" + i] = 0;
      });
      A.rpc("fm_kid_progress_put", {
        p_token: token(), p_course: courseKey(calId), p_state: state, p_hist: []
      }).then(function (r) {
        if (r && !r.error) lastPushed[calId] = payload;
      }).catch(function () {});
    }, PUSH_DELAY);
  }

  window.FM_CAL = { autoDone: autoDone, pull: pull, push: push, signedIn: function () { return !!token(); } };
})();
