/* =====================================================================
   PROF. FANG MATH — Graph Discovery pages ⇄ the student's record
   (alg1-graph, alg2-graph, trig-graph)
   Each page calls  fmGraph.result({ topic, topicName, level, levelName, ok })
   once per problem (ok = solved on the first try). Results are grouped into
   runs (one topic + level) and saved to the signed-in student's record
   after 10 problems, when the topic/level changes, or when the page closes.
   Runs wait in this browser if the student is offline and are saved later.
   ===================================================================== */
(function () {
  const SUPABASE_URL = "https://zelwkxoefgywnktauyuq.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_7qJFwmQ-6RXRllYG-wXx9Q_GU6YSYWd";
  const PAGES = {
    "alg1-graph": ["alg1", "Algebra 1"],
    "alg2-graph": ["alg2", "Algebra 2"],
    "trig-graph": ["precalc", "Precalculus"],
  };
  const page = (location.pathname.match(/([\w-]+)\.html$/) || [])[1] || "";
  const [CID, CTITLE] = PAGES[page] || [page, page];
  const QKEY = "fm-gr-pending";          // runs waiting to be saved
  /* An assignment link adds ?n=<problems>&a=<assignment id>, e.g. alg2-graph.html?n=10&a=…#poly-2.
     Then one run = the whole assignment: it is not cut short when the tab is hidden or reloaded. */
  const QS = new URLSearchParams(location.search);
  const ASSIGN = /^[0-9a-f-]{36}$/i.test(QS.get("a") || "") ? QS.get("a") : null;
  const PER = Math.min(50, Math.max(5, parseInt(QS.get("n"), 10) || 10));   // save after this many problems
  const OKEY = "fm-gr-open";             // an assignment run in progress (survives a reload)

  const getKid = () => { try { return JSON.parse(localStorage.getItem("fm-kid") || "null"); } catch (e) { return null; } };
  const loadQ = () => { try { return JSON.parse(localStorage.getItem(QKEY) || "[]"); } catch (e) { return []; } };
  const saveQ = q => { try { localStorage.setItem(QKEY, JSON.stringify(q.slice(-50))); } catch (e) {} };

  /* ---------- Supabase client (the library loads only when it is needed) ---------- */
  let sb = null, loading = false;
  function client() {
    if (sb) return sb;
    if (window.supabase) { sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); return sb; }
    if (!loading) {
      loading = true;
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      s.onload = () => flush();
      document.head.appendChild(s);
    }
    return null;
  }

  /* ---------- status line under the progress card ---------- */
  let note = null;
  const SIGNIN = '💾 <a href="../index.html#/login">Sign in as a student</a> to save your scores to your teacher\'s dashboard.';
  function status(html) {
    if (!note) {
      const st = document.getElementById("stats"); if (!st) return;
      note = document.createElement("div");
      note.style.cssText = "font-size:13.5px;color:#5b6475;margin:10px 0 0;line-height:1.5";
      st.parentNode.insertBefore(note, st.nextSibling);
    }
    note.innerHTML = html;
  }

  /* ---------- saving runs ---------- */
  let flushing = false;
  async function flush() {
    const k = getKid();
    if (!k || flushing) return;
    const q = loadQ().filter(s => s.kid === k.token);
    if (!q.length) return;
    const c = client(); if (!c) return;      // flush() runs again once the library has loaded
    flushing = true;
    try {
      for (const s of q) {
        const detail = { firstTry: s.right, missed: s.missed, level: s.level, app: "graph" };
        if (s.assignment) detail.assignment = s.assignment;
        const { error } = await c.rpc("fm_kid_record", { p_token: k.token, p_kind: "practice", p_item: s.item, p_title: s.title,
          p_score: s.right, p_total: s.n, p_detail: detail, p_seconds: s.sec });
        if (error) {
          if (/sign in again/i.test(error.message)) {
            try { localStorage.removeItem("fm-kid"); } catch (e) {}
            status('Please <a href="../index.html#/login">sign in again</a> to save your scores.');
          }
          break;
        }
        saveQ(loadQ().filter(x => x.id !== s.id));
        status(`✓ Saved to ${k.avatar || ""} ${k.nickname}'s record: ${s.right} / ${s.n} correct on the first try · ${s.label}`);
      }
    } catch (e) { /* offline: the run stays in the queue and is saved next time */ }
    flushing = false;
  }

  let ses = null;
  const keepOpen = () => { try { if (ASSIGN && ses && ses.n < PER) localStorage.setItem(OKEY, JSON.stringify(ses)); } catch (e) {} };
  function close() {
    try { localStorage.removeItem(OKEY); } catch (e) {}
    if (!ses || !ses.n) { ses = null; return; }
    const k = getKid();
    if (k) { const q = loadQ(); q.push(Object.assign({ kid: k.token, sec: Math.round((Date.now() - ses.t0) / 1000) }, ses)); saveQ(q); }
    ses = null;
    flush();
  }

  /* ---------- one finished problem ---------- */
  function result(r) {
    const lvName = String(r.levelName || "").replace(/^\+\s*/, "");
    const label = `Graph Discovery · ${r.topicName} (Level ${r.level}${lvName ? " · " + lvName : ""})`;
    const item = `${CID}:graph:${r.topic}:L${r.level}`;
    if (ses && ses.item !== item) close();
    if (!ses) ses = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), item, label, level: r.level,
      title: `${CTITLE} · ${label}`, n: 0, right: 0, missed: [], t0: Date.now(), assignment: ASSIGN || undefined };
    ses.n++;
    if (r.ok) ses.right++; else ses.missed.push(ses.n);
    const k = getKid();
    const run = `This run: ${ses.right} / ${ses.n} correct on the first try`;
    status(!k ? `${run}. ${SIGNIN}` : ASSIGN ? `📋 Assignment: problem ${ses.n} of ${PER} · ${ses.right} correct on the first try so far. It saves to ${k.avatar || ""} ${k.nickname}'s record after problem ${PER}.`
      : `${run} — saves to ${k.avatar || ""} ${k.nickname}'s record after ${PER} problems or when you change topic or level.`);
    if (ses.n >= PER) close(); else keepOpen();
  }

  window.fmGraph = { result, flush };

  const leave = () => { if (ASSIGN) keepOpen(); else close(); };
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") leave(); });
  window.addEventListener("pagehide", leave);
  function start() {
    const k = getKid();
    if (ASSIGN) { try { const o = JSON.parse(localStorage.getItem(OKEY) || "null");
      if (o && k && o.assignment === ASSIGN && Date.now() - o.t0 < 6 * 3600e3) ses = o; else localStorage.removeItem(OKEY); } catch (e) {} }
    if (k && ASSIGN) { status(ses ? `📋 Assignment: welcome back! You are on problem ${ses.n + 1} of ${PER} (${ses.right} correct so far).`
      : `📋 Assignment: ${PER} problems. Signed in as ${k.avatar || ""} ${k.nickname} — your score goes to your teacher when you finish.`); flush(); }
    else if (k) { status(`Signed in as ${k.avatar || ""} ${k.nickname} — your runs save to your record.`); flush(); }
    else status(SIGNIN);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
