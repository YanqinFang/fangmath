/* =====================================================================
   PROF. FANG MATH — MISTAKE LOG  (#/mistakes)
   Students log mistakes from the online calendar (or they are collected
   automatically from practice quizzes). Each mistake is re-done after
   1, 3, 7 and 14 days; 4 correct reviews in a row = mastered. A wrong
   review sends it back to the start. Saved in this browser, per student.
   ===================================================================== */
(function () {
  const STEPS = [1, 3, 7, 14];
  const CAUSES = {
    careless: { label: "Careless slip", icon: "⚡", tip: "Slow down on the last step. Before moving on, check the answer a second way: estimate, or plug it back in." },
    concept: { label: "Didn't understand the idea", icon: "💡", tip: "Re-read that week's Core idea and redo its Try problem. Then do 2 similar problems without help." },
    reading: { label: "Misread the question", icon: "🔍", tip: "Underline exactly what is asked, and the units. Say the question in your own words before you start." },
    stuck: { label: "Didn't know how to start", icon: "🧭", tip: "Try a simpler case, draw a picture, or make a table. Look at a worked example, then redo it on your own." },
    unsure: { label: "Not sure yet", icon: "❔", tip: "When you review, decide what really went wrong. Knowing the cause tells you how to fix it." },
  };
  const CAUSE_KEYS = ["careless", "concept", "reading", "stuck", "unsure"];

  /* ---------- dates ---------- */
  const pad = n => String(n).padStart(2, "0");
  const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const today = () => iso(new Date());
  const plus = (s, n) => { const [y, m, d] = s.split("-").map(Number); return iso(new Date(y, m - 1, d + n)); };
  const nice = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); };
  const daysUntil = s => { const [y, m, d] = s.split("-").map(Number); const t = new Date(); return Math.round((new Date(y, m - 1, d) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); };

  /* ---------- storage (one log per signed-in student, or "me") ---------- */
  function who() { try { return (typeof kid !== "undefined" && kid) ? kid.code + "/" + kid.nickname : "me"; } catch (e) { return "me"; } }
  const KEY = () => "fm-mistakes:" + who();
  function load() { try { return JSON.parse(localStorage.getItem(KEY()) || "[]"); } catch (e) { return []; } }
  function save(list) { try { localStorage.setItem(KEY(), JSON.stringify(list)); return true; } catch (e) { return false; } }
  const strip = s => { const d = document.createElement("div"); d.innerHTML = s || ""; d.querySelectorAll(".m").forEach(m => { m.textContent = "$" + m.textContent + "$"; }); return d.textContent.trim(); };

  /* ---------- the API other pages use ---------- */
  function add(m) {
    const list = load(), t = today();
    const sig = (m.course || m.courseTitle || "") + "|" + strip(m.q && m.q.v);
    const old = list.find(x => !x.mastered && x.sig === sig && sig.split("|")[1]);
    if (old) {   // missed the same problem again: start its reviews over
      old.stage = 0; old.due = plus(t, 1); old.again = (old.again || 0) + 1; old.log.push({ d: t, ok: false, src: "missed again" });
      if (m.cause && m.cause !== "unsure") old.cause = m.cause;
      save(list); return old;
    }
    const item = Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), created: t, stage: 0, due: plus(t, 1), mastered: false, cause: "unsure", log: [], sig }, m);
    list.unshift(item); save(list); return item;
  }
  function review(id, ok) {
    const list = load(), x = list.find(i => i.id === id); if (!x) return null;
    const t = today();
    x.log.push({ d: t, ok });
    if (ok) {
      x.stage++;
      if (x.stage >= STEPS.length) { x.mastered = true; x.masteredOn = t; x.due = null; }
      else x.due = plus(t, STEPS[x.stage]);
    } else { x.stage = 0; x.due = plus(t, 1); x.again = (x.again || 0) + 1; }
    save(list); return x;
  }
  function update(id, fields) { const list = load(), x = list.find(i => i.id === id); if (x) { Object.assign(x, fields); save(list); } }
  function remove(id) { save(load().filter(i => i.id !== id)); }
  window.fmMistakes = { add, load, review, CAUSES };

  /* ---------- rendering helpers ---------- */
  function typeset(root) {
    if (!window.katex) { setTimeout(() => typeset(root), 200); return; }
    root.querySelectorAll(".m:not([data-k])").forEach(el => { el.setAttribute("data-k", "1"); try { katex.render(el.textContent, el, { throwOnError: false }); } catch (e) {} });
    if (typeof renderMath === "function") renderMath(root);
  }
  function show(tag, val, attrs) {   // val = { type: "html" | "tex" | "text", v }
    if (!val || !val.v) return null;
    if (val.type === "html") return h(tag, Object.assign({ html: val.v }, attrs || {}));
    if (val.type === "tex") return mathEl(tag, val.v, attrs);
    return h(tag, attrs || {}, val.v);
  }
  const dots = x => h("span", { class: "mk-dots", title: (x.mastered ? STEPS.length : x.stage) + " of " + STEPS.length + " reviews passed" },
    STEPS.map((s, i) => h("i", { class: i < (x.mastered ? STEPS.length : x.stage) ? "on" : "" })));

  /* ---------- "log a mistake" form (used by the calendar) ---------- */
  window.fmMistakeForm = function (ctx) {
    // ctx: { course, courseTitle, week, topic, where, link, tryQ: {type,v}, tryAns: {type,v} }
    let useTry = !!ctx.tryQ;
    const qBox = h("textarea", { class: "cal-in", rows: "3", placeholder: "Copy the problem you missed" });
    const mine = h("input", { class: "cal-in", placeholder: "What I answered (optional)" });
    const ans = h("input", { class: "cal-in", placeholder: "The correct answer (optional)" });
    let cause = "unsure";
    const causeRow = h("div", { class: "mk-causes" }, CAUSE_KEYS.map(k => {
      const b = h("button", { type: "button", class: "cal-chip", "aria-pressed": k === cause ? "true" : "false", onclick: () => { cause = k; causeRow.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false")); } }, CAUSES[k].icon + " " + CAUSES[k].label);
      return b;
    }));
    const tryView = ctx.tryQ ? h("div", { class: "cal-try" }, h("span", { class: "cal-trylbl" }, "TRY"), show("span", ctx.tryQ)) : null;
    const which = h("div", { class: "mk-which" });
    const ansField = h("label", { class: "cal-field" }, h("span", {}, "Correct answer"), ans);
    const custom = h("div", {}, h("label", { class: "cal-field" }, h("span", {}, "The problem"), qBox));
    const drawWhich = () => {
      if (!ctx.tryQ) { which.replaceChildren(custom); return; }
      which.replaceChildren(
        h("div", { class: "cal-days", style: "margin-bottom:10px" },
          h("button", { type: "button", class: "cal-chip", "aria-pressed": useTry ? "true" : "false", onclick: () => { useTry = true; drawWhich(); } }, "The Try problem"),
          h("button", { type: "button", class: "cal-chip", "aria-pressed": useTry ? "false" : "true", onclick: () => { useTry = false; drawWhich(); } }, "Another problem from today")),
        useTry ? tryView : custom);
      ansField.hidden = useTry;
      typeset(which);
    };
    const msg = h("p", { class: "bad", style: "margin:6px 0 0" });
    const m = modal([
      h("h2", { style: "font-size:24px;margin:0 0 4px" }, "📒 Log a mistake"),
      h("p", { class: "muted", style: "margin:0 0 14px;font-size:14px", html: (ctx.courseTitle ? ctx.courseTitle + " · " : "") + (ctx.where || "") + (ctx.topic ? " · " + ctx.topic : "") }),
      which,
      h("div", { class: "mk-grid" }, h("label", { class: "cal-field" }, h("span", {}, "My answer"), mine), ansField),
      h("div", { class: "cal-field", style: "margin-top:12px" }, h("span", {}, "Why did I miss it?"), causeRow),
      msg,
      h("div", { class: "cal-actions" },
        h("button", { type: "button", class: "btn sm teal", onclick: () => {
          const q = useTry ? ctx.tryQ : { type: "text", v: qBox.value.trim() };
          if (!q.v) { msg.textContent = "Please copy the problem first."; return; }
          const a = useTry ? ctx.tryAns : (ans.value.trim() ? { type: "text", v: ans.value.trim() } : null);
          add({ src: "calendar", course: ctx.course, courseTitle: ctx.courseTitle, week: ctx.week, topic: ctx.topic, where: ctx.where, link: ctx.link, q, mine: mine.value.trim(), ans: a, cause });
          m.querySelector(".card").replaceChildren(
            h("h2", { style: "font-size:24px;margin:0 0 6px" }, "✓ Saved to your Mistake Log"),
            h("p", {}, "Redo it on " + nice(plus(today(), 1)) + ". Get it right 4 reviews in a row (after 1, 3, 7 and 14 days) to master it."),
            h("div", { class: "cal-actions" }, h("a", { class: "btn sm teal", href: "#/mistakes", onclick: () => m.remove() }, "Open my Mistake Log"), h("button", { type: "button", class: "btn sm ghost", onclick: () => m.remove() }, "Close")));
        } }, "Save mistake"),
        h("button", { type: "button", class: "btn sm ghost", onclick: () => m.remove() }, "Cancel")),
    ]);
    drawWhich();
  };

  /* ---------- the Mistake Log page ---------- */
  window.pageMistakes = function (v) {
    const wrap = h("div", { class: "wrap" });
    v.append(wrap);
    const session = { passed: [], again: [], mastered: [] };
    let tab = "active";
    draw();

    function draw() {
      const list = load(), t = today();
      const active = list.filter(x => !x.mastered), mastered = list.filter(x => x.mastered);
      const due = active.filter(x => x.due <= t).sort((a, b) => a.due < b.due ? -1 : 1);
      const weekAgo = plus(t, -7);
      const wk = list.flatMap(x => x.log.filter(l => l.d > weekAgo && !l.src).map(l => ({ x, ok: l.ok })));
      const wkPassed = wk.filter(e => e.ok).length, wkAgain = wk.filter(e => !e.ok).length;
      const wkMastered = mastered.filter(x => x.masteredOn > weekAgo).length;
      const next = active.filter(x => x.due > t).sort((a, b) => a.due < b.due ? -1 : 1)[0];
      const who0 = (() => { try { return (typeof kid !== "undefined" && kid) ? kid.avatar + " " + kid.nickname + "'s" : "My"; } catch (e) { return "My"; } })();

      const kids = [
        h("div", { class: "page-head" }, h("h1", {}, who0 + " Mistake Log"),
          h("p", {}, "Every mistake is a chance to learn. Log it, redo it on schedule, and watch it turn into something you have mastered.")),
        h("div", { class: "card mk-rule" },
          h("b", {}, "🏁 How a mistake gets mastered"),
          h("p", {}, "Redo each mistake ", h("b", {}, "1, 3, 7 and 14 days"), " after you log it. Get it right ", h("b", {}, "4 reviews in a row"), " and it is ", h("b", {}, "mastered ✅"), ". A wrong answer at any review sends it back to the start (redo tomorrow)."),
          h("div", { class: "mk-steps" }, STEPS.map((s, i) => h("span", { class: "tag" }, "Review " + (i + 1) + ": day +" + s)), h("span", { class: "tag mk-gold" }, "Mastered ✅"))),
        h("div", { class: "cal-stats" },
          stat("Due today", String(due.length), due.length ? "Do these first (about 2 min each)" : next ? "Next review " + nice(next.due) : "Nothing to review"),
          stat("Practicing", String(active.length), "Mistakes still being reviewed"),
          stat("Mastered", String(mastered.length), "Right 4 reviews in a row"),
          stat("This week", wkPassed + " passed · " + wkAgain + " again", wkMastered + " newly mastered")),
      ];

      /* session feedback */
      if (session.passed.length || session.again.length || session.mastered.length) {
        kids.push(h("div", { class: "card mk-feedback" }, h("h2", {}, "Today's feedback"),
          session.mastered.length ? fbGroup("✅ Mastered!", "mk-ok", session.mastered, x => "Right 4 reviews in a row. Great work!") : null,
          session.passed.length ? fbGroup("👍 Passed this review", "mk-ok", session.passed, x => "Next review " + nice(x.due) + " (" + x.stage + " of 4 done)") : null,
          session.again.length ? fbGroup("🔁 Needs practice again", "mk-bad", session.again, x => "Back to the start: redo it " + nice(x.due) + ". " + CAUSES[x.cause].tip) : null));
      }

      /* today's review */
      const rev = h("div", { class: "mk-queue" });
      if (!list.length) rev.append(h("div", { class: "card" }, h("p", { style: "margin:0" }, "Your log is empty. When you miss a problem, press ", h("b", {}, "📒 Log a mistake"), " in the ", h("a", { href: "#/calendar" }, "Practice Calendar"), ". Missed questions in lesson quizzes are added for you automatically.")));
      else if (!due.length) rev.append(h("div", { class: "card" }, h("p", { style: "margin:0" }, "🎉 Nothing due today. " + (next ? "Your next review is " + nice(next.due) + "." : "Every mistake is mastered!"))));
      else due.forEach(x => rev.append(reviewCard(x)));
      kids.push(h("h2", { class: "cal-h2" }, "Today's review" + (due.length ? " (" + due.length + ")" : "")), rev);

      /* advice */
      if (active.length) kids.push(h("h2", { class: "cal-h2" }, "What to review next"), advice(active));

      /* all mistakes */
      const shown = tab === "active" ? active : tab === "mastered" ? mastered : list;
      kids.push(h("h2", { class: "cal-h2" }, "All mistakes"),
        h("div", { class: "cal-days", style: "margin-bottom:12px" }, [["active", "Practicing (" + active.length + ")"], ["mastered", "Mastered (" + mastered.length + ")"], ["all", "All (" + list.length + ")"]]
          .map(([k, l]) => h("button", { type: "button", class: "cal-chip", "aria-pressed": tab === k ? "true" : "false", onclick: () => { tab = k; draw(); } }, l))),
        shown.length ? h("div", { class: "mk-list" }, shown.map(rowCard)) : h("p", { class: "muted" }, "Nothing here yet."),
        h("p", { class: "muted", style: "font-size:13px;margin-top:18px" }, "Your Mistake Log is saved in this browser" + (who() === "me" ? "" : " for this student") + "."));
      wrap.replaceChildren(...kids.filter(Boolean));
      typeset(wrap);
    }

    function stat(label, big, small) { return h("div", { class: "card cal-stat" }, h("small", {}, label), h("b", {}, big), h("span", {}, small)); }
    function title(x) { return h("div", { class: "mk-where", html: [x.courseTitle, x.where, x.topic].filter(Boolean).join(" · ") }); }
    function fbGroup(head, cls, items, line) {
      return h("div", { class: "mk-fbg " + cls }, h("b", {}, head + " (" + items.length + ")"),
        h("ul", {}, items.map(x => h("li", {}, show("span", x.q, { class: "mk-q1" }), h("small", {}, line(x))))));
    }

    function reviewCard(x) {
      const ansBox = h("div", { class: "cal-ans", hidden: true }, h("b", {}, "Answer: "), x.ans ? show("span", x.ans) : h("span", {}, "(not saved; check with your book, notes or teacher)"));
      const late = daysUntil(x.due) < 0 ? h("span", { class: "tag mk-late" }, "Overdue since " + nice(x.due)) : null;
      const mark = ok => {
        const r = review(x.id, ok);
        if (!ok) session.again.push(r); else if (r.mastered) session.mastered.push(r); else session.passed.push(r);
        draw(); window.scrollTo({ top: 0, behavior: "smooth" });
      };
      const btns = h("div", { class: "cal-actions" });
      const reveal = h("button", { type: "button", class: "btn sm ghost", onclick: () => {
        ansBox.hidden = false; reveal.remove();
        btns.append(h("button", { type: "button", class: "btn sm teal", onclick: () => mark(true) }, "✓ I got it right"),
                    h("button", { type: "button", class: "btn sm", style: "background:var(--red)", onclick: () => mark(false) }, "✗ Not yet"));
        typeset(ansBox);
      } }, "I solved it: check my answer");
      btns.append(reveal);
      return h("div", { class: "card mk-card" },
        h("div", { class: "mk-top" }, title(x), h("span", { style: "display:flex;gap:8px;align-items:center" }, late, dots(x))),
        show("div", x.q, { class: "mk-q" }),
        x.mine ? h("p", { class: "muted", style: "margin:6px 0 0;font-size:14px" }, "Last time I answered: " + x.mine) : null,
        h("p", { class: "mk-tip" }, CAUSES[x.cause].icon + " ", h("b", {}, CAUSES[x.cause].label + ": "), CAUSES[x.cause].tip),
        h("p", { class: "muted", style: "font-size:14px;margin:8px 0 0" }, "Solve it on paper without looking, then check."),
        btns, ansBox);
    }

    function advice(active) {
      const groups = {};
      active.forEach(x => {
        const k = (x.course || x.courseTitle || "") + "|" + (x.week || x.topic || "");
        (groups[k] = groups[k] || { items: [], x }).items.push(x);
      });
      const top = Object.values(groups).sort((a, b) => b.items.length - a.items.length || (b.items.reduce((s, i) => s + (i.again || 0), 0) - a.items.reduce((s, i) => s + (i.again || 0), 0))).slice(0, 3);
      const causeCount = {}; active.forEach(x => { causeCount[x.cause] = (causeCount[x.cause] || 0) + 1; });
      const topCause = CAUSE_KEYS.filter(k => k !== "unsure").sort((a, b) => (causeCount[b] || 0) - (causeCount[a] || 0))[0];
      const unsure = causeCount.unsure || 0;
      return h("div", { class: "mk-advice" },
        h("div", { class: "card" }, h("b", {}, "📌 Weakest topics"),
          h("ol", { class: "mk-ol" }, top.map(g => {
            const x = g.x, n = g.items.length;
            const link = x.course && x.week ? "#/calendar/" + x.course + "/" + x.week : x.link;
            return h("li", {}, h("span", { html: [x.courseTitle, x.week ? "Week " + x.week : "", x.topic].filter(Boolean).join(" · ") }),
              h("small", {}, n + " mistake" + (n === 1 ? "" : "s") + " still practicing" + (g.items.some(i => i.again) ? ", some missed more than once" : "") + ". "),
              link ? h("a", { href: link }, x.week ? "Review this week →" : "Review this lesson →") : null);
          })),
          h("p", { class: "muted", style: "font-size:14px;margin:6px 0 0" }, "Tip: re-read the Core idea for these topics and redo their Try problems before your next quiz.")),
        h("div", { class: "card" }, h("b", {}, "🧩 Why the mistakes happen"),
          h("div", { class: "mk-bars" }, CAUSE_KEYS.filter(k => causeCount[k]).map(k => h("div", { class: "mk-bar" },
            h("span", {}, CAUSES[k].icon + " " + CAUSES[k].label), h("i", { style: "width:" + Math.round(100 * causeCount[k] / active.length) + "%" }), h("b", {}, String(causeCount[k]))))),
          causeCount[topCause] ? h("p", { class: "mk-tip" }, h("b", {}, "Your most common cause is “" + CAUSES[topCause].label + ".” "), CAUSES[topCause].tip) : null,
          unsure ? h("p", { class: "muted", style: "font-size:14px;margin:6px 0 0" }, unsure + " mistake" + (unsure === 1 ? " has" : "s have") + " no cause yet. Pick one in the list below so the advice can help more.") : null));
    }

    function rowCard(x) {
      const cause = h("select", { class: "cal-in mk-sel", "aria-label": "Why I missed it", onchange: e => { update(x.id, { cause: e.target.value }); draw(); } },
        CAUSE_KEYS.map(k => h("option", { value: k, selected: x.cause === k ? true : null }, CAUSES[k].icon + " " + CAUSES[k].label)));
      let armed = false;
      const del = h("button", { type: "button", class: "cal-link", onclick: () => {
        if (!armed) { armed = true; del.textContent = "Click again to delete"; setTimeout(() => { armed = false; del.textContent = "Delete"; }, 4000); return; }
        remove(x.id); draw();
      } }, "Delete");
      const status = x.mastered ? h("span", { class: "tag mk-gold" }, "Mastered " + nice(x.masteredOn))
        : h("span", { class: "tag" }, (x.due <= today() ? "Due now" : "Next: " + nice(x.due)) + " · " + x.stage + "/4");
      return h("div", { class: "card mk-row" },
        h("div", { class: "mk-top" }, title(x), h("span", { style: "display:flex;gap:8px;align-items:center" }, status, dots(x))),
        show("div", x.q, { class: "mk-q" }),
        h("div", { class: "mk-meta" }, h("span", { class: "muted" }, "Logged " + nice(x.created) + (x.again ? " · missed again " + x.again + "×" : "")), cause, del));
    }
  };
})();

/* =====================================================================
   BACKGROUND & BUDDY PICKER — the 🎨 button lets a student choose a page
   background and an animal buddy that keeps them company and cheers on
   practice answers. Saved in this browser (localStorage "fm-bg", "fm-buddy").
   ===================================================================== */
(function () {
  if (window.__fmBg) return; window.__fmBg = 1;
  const svg = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${body}</svg>`)}")`;
  const star = (x, y, r, c) => { let p = ""; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)} `; } return `<polygon points='${p}' fill='${c}'/>`; };
  const THEMES = [
    { id: "classic", name: "Classic", bg: "#FBF8F3", img: "" },
    { id: "sky", name: "Sky", bg: "#EAF4FD", img: svg(220, 140, `<g fill='#fff' opacity='.95'><ellipse cx='50' cy='40' rx='34' ry='13'/><ellipse cx='68' cy='31' rx='20' ry='14'/><ellipse cx='165' cy='105' rx='30' ry='11'/><ellipse cx='180' cy='97' rx='17' ry='12'/></g>`) },
    { id: "stars", name: "Stars", bg: "#F1EEFC", img: svg(160, 160, star(30, 30, 9, "#D6CCF7") + star(115, 70, 6, "#E7C9F0") + star(60, 120, 7, "#CFE0F7") + `<circle cx='140' cy='140' r='2.5' fill='#D6CCF7'/><circle cx='90' cy='20' r='2' fill='#E7C9F0'/>`) },
    { id: "ocean", name: "Ocean", bg: "#E6F6F6", img: svg(180, 120, `<g fill='none' stroke='#B9E3E3' stroke-width='2'><circle cx='30' cy='30' r='10'/><circle cx='52' cy='14' r='5'/><circle cx='130' cy='80' r='13'/><circle cx='155' cy='60' r='6'/></g><path d='M0 110 q22 -12 45 0 t45 0 t45 0 t45 0' fill='none' stroke='#C8EAEA' stroke-width='3'/>`) },
    { id: "forest", name: "Forest", bg: "#EDF7EE", img: svg(150, 150, `<g fill='#CDEBD2'><path d='M30 50 q-18 -22 0 -36 q18 14 0 36z'/><path d='M110 120 q-16 -20 0 -32 q16 12 0 32z'/></g><g stroke='#BFE3C6' stroke-width='2'><line x1='30' y1='50' x2='30' y2='60'/><line x1='110' y1='120' x2='110' y2='129'/></g><circle cx='115' cy='35' r='4' fill='#F6D6DE'/><circle cx='40' cy='118' r='3' fill='#F9E7B5'/>`) },
    { id: "candy", name: "Candy", bg: "#FDF0F4", img: svg(80, 80, `<circle cx='20' cy='20' r='7' fill='#F8D3E0'/><circle cx='60' cy='60' r='7' fill='#FBE3C8'/><circle cx='60' cy='20' r='3' fill='#E3D7F7'/><circle cx='20' cy='60' r='3' fill='#D3ECF8'/>`) },
    { id: "sunny", name: "Sunny", bg: "#FFF8E1", img: svg(200, 200, `<g fill='none' stroke='#F6E3A6' stroke-width='3'><circle cx='50' cy='50' r='16'/><path d='M50 22v-8M50 78v8M22 50h-8M78 50h8M30 30l-6-6M70 70l6 6M70 30l6-6M30 70l-6 6'/></g><circle cx='150' cy='150' r='5' fill='#F9E4AE'/>`) },
    { id: "rainbow", name: "Rainbow", bg: "#FDF7F2", img: "linear-gradient(160deg,#FDE2E4 0%,#FFF1D6 22%,#FBF8D8 40%,#DFF5E3 58%,#DCEEFB 78%,#ECE3FB 100%)" },
    { id: "grid", name: "Graph paper", bg: "#FBFCFE", img: svg(24, 24, `<path d='M24 0H0V24' fill='none' stroke='#DCE6F2' stroke-width='1'/>`) },
    { id: "space", name: "Moon & planets", bg: "#EEF0F8", img: svg(240, 200, `<circle cx='50' cy='50' r='18' fill='#E1E4F2'/><circle cx='44' cy='45' r='4' fill='#D3D7EA'/><circle cx='58' cy='58' r='3' fill='#D3D7EA'/><circle cx='180' cy='140' r='13' fill='#F4DCCF'/><ellipse cx='180' cy='140' rx='26' ry='6' fill='none' stroke='#EBCBB9' stroke-width='2'/>` + star(150, 40, 5, "#E3E0F3") + star(60, 160, 4, "#E3E0F3")) },
    { id: "paper", name: "Warm paper", bg: "#F5EEDC", img: "", fx: "sepia(.25) brightness(.96)", sw: "#EFE3C4" },
    { id: "lightblue", name: "Light blue", bg: "#DDEBFA", img: "" },
    { id: "softgray", name: "Soft gray", bg: "#E8E7E3", img: "", fx: "brightness(.86)", sw: "#C8C7C3" },
    { id: "duskblue", name: "Dusk blue", bg: "#D9E4F2", img: "", fx: "brightness(.82)", sw: "#B2BBC7" },
    { id: "softdark", name: "Soft dark", bg: "#FBF8F3", img: "", fx: "invert(.78) hue-rotate(180deg)", sw: "#3E3D3B" },
    { id: "softdarkblue", name: "Soft dark blue", bg: "#E4ECFF", img: "", fx: "invert(.78) hue-rotate(180deg)", sw: "#383E4C" },
    { id: "night", name: "Night (dark)", bg: "#FBF8F3", img: "", fx: "invert(.9) hue-rotate(180deg)", sw: "#1E2024" },
    { id: "midnight", name: "Midnight blue", bg: "#E4ECFF", img: "", fx: "invert(.9) hue-rotate(180deg)", sw: "#141C33" },
    { id: "starry", name: "Starry night", bg: "#F1EEFC", img: svg(160, 160, star(30, 30, 9, "#D6CCF7") + star(115, 70, 6, "#E7C9F0") + star(60, 120, 7, "#CFE0F7") + `<circle cx='140' cy='140' r='2.5' fill='#D6CCF7'/><circle cx='90' cy='20' r='2' fill='#E7C9F0'/>`), fx: "invert(.9) hue-rotate(180deg)", sw: "#1B1830" },
    { id: "forestnight", name: "Forest night", bg: "#E6F4E8", img: "", fx: "invert(.9) hue-rotate(180deg)", sw: "#13241A" }
  ];

  /* ---------- buddies: simple original animal faces, viewBox 0 0 100 100 ---------- */
  const K = "#2B2B2B";
  const eye = (x, y, r = 5.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><circle cx="${x + r * .33}" cy="${y - r * .33}" r="${r * .33}" fill="#fff"/>`;
  const eyes = (y = 52, dx = 12, r) => eye(50 - dx, y, r) + eye(50 + dx, y, r);
  const cheeks = (y = 64, dx = 21, c = "#FF8FA3") => `<ellipse cx="${50 - dx}" cy="${y}" rx="6" ry="4" fill="${c}" opacity=".55"/><ellipse cx="${50 + dx}" cy="${y}" rx="6" ry="4" fill="${c}" opacity=".55"/>`;
  const smile = (y = 67, w = 6) => `<path d="M${50 - w} ${y} q${w} ${w} ${2 * w} 0" stroke="${K}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const wmouth = (y = 66) => `<path d="M44 ${y} q3 4 6 0 q3 4 6 0" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  const BUDDIES = [
    { id: "none", name: "No buddy", svg: "" },
    { id: "bird", name: "Bird", svg: `<ellipse cx="44" cy="17" rx="5" ry="10" fill="#4FA9D6" transform="rotate(-20 44 17)"/><ellipse cx="54" cy="15" rx="5" ry="11" fill="#4FA9D6" transform="rotate(15 54 15)"/><ellipse cx="14" cy="62" rx="10" ry="16" fill="#4FA9D6" transform="rotate(25 14 62)"/><ellipse cx="86" cy="62" rx="10" ry="16" fill="#4FA9D6" transform="rotate(-25 86 62)"/><circle cx="50" cy="56" r="34" fill="#6EC1E4"/><ellipse cx="50" cy="72" rx="20" ry="15" fill="#D8F0FA"/>` + eyes(50) + cheeks(62, 22) + `<polygon points="43,59 57,59 50,69" fill="#F5A623"/>` },
    { id: "elephant", name: "Elephant", svg: `<ellipse cx="17" cy="52" rx="19" ry="25" fill="#8796A8"/><ellipse cx="19" cy="53" rx="11" ry="16" fill="#F4C6CF"/><ellipse cx="83" cy="52" rx="19" ry="25" fill="#8796A8"/><ellipse cx="81" cy="53" rx="11" ry="16" fill="#F4C6CF"/><circle cx="50" cy="50" r="31" fill="#9AA9B9"/><path d="M43 58 q-2 24 9 31 q8 3 8 -4 q-9 -5 -8 -27z" fill="#9AA9B9"/>` + eyes(46, 13) + cheeks(58, 22) },
    { id: "lion", name: "Lion", svg: [...Array(14)].map((_, i) => { const a = i * Math.PI * 2 / 14; return `<circle cx="${(50 + 36 * Math.cos(a)).toFixed(1)}" cy="${(54 + 36 * Math.sin(a)).toFixed(1)}" r="13" fill="#C8742B"/>`; }).join("") + `<circle cx="50" cy="54" r="38" fill="#D88A3D"/><circle cx="29" cy="30" r="8" fill="#F2C14E"/><circle cx="71" cy="30" r="8" fill="#F2C14E"/><circle cx="50" cy="55" r="29" fill="#F2C14E"/><ellipse cx="50" cy="67" rx="13" ry="9" fill="#FBE3A6"/>` + eyes(50, 11) + cheeks(62, 20) + `<path d="M45 61 h10 l-5 5z" fill="#7A4A2A"/>` + wmouth(68) },
    { id: "dog", name: "Puppy", svg: `<circle cx="50" cy="54" r="33" fill="#E0B07A"/><ellipse cx="20" cy="52" rx="11" ry="23" fill="#8A5A3B" transform="rotate(18 20 52)"/><ellipse cx="80" cy="52" rx="11" ry="23" fill="#8A5A3B" transform="rotate(-18 80 52)"/><ellipse cx="62" cy="45" rx="9" ry="8" fill="#C98F55"/><ellipse cx="50" cy="68" rx="15" ry="11" fill="#F6E7D3"/>` + eyes(50, 12) + cheeks(64, 22) + `<ellipse cx="50" cy="62" rx="5.5" ry="4" fill="${K}"/><path d="M50 66 v4" stroke="${K}" stroke-width="2.4"/><path d="M45 71 q5 4 10 0" stroke="${K}" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="75" rx="3.5" ry="4" fill="#FF7A8A"/>` },
    { id: "cat", name: "Kitty", svg: `<polygon points="17,44 22,8 46,28" fill="#F4A259"/><polygon points="83,44 78,8 54,28" fill="#F4A259"/><polygon points="23,36 25,17 38,28" fill="#FFC2CC"/><polygon points="77,36 75,17 62,28" fill="#FFC2CC"/><circle cx="50" cy="56" r="34" fill="#F4A259"/><path d="M50 24 v10 M42 26 l2 8 M58 26 l-2 8" stroke="#D9803A" stroke-width="3" stroke-linecap="round"/>` + eyes(52, 13) + cheeks(65, 22) + `<path d="M46 60 h8 l-4 4z" fill="#FF7A8A"/>` + wmouth(65) + `<g stroke="${K}" stroke-width="1.5" stroke-linecap="round"><path d="M30 63 l-14 -2 M30 67 l-14 3 M70 63 l14 -2 M70 67 l14 3"/></g>` },
    { id: "kangaroo", name: "Kangaroo", svg: `<ellipse cx="33" cy="20" rx="8" ry="20" fill="#C98B5B" transform="rotate(-18 33 20)"/><ellipse cx="33" cy="21" rx="4" ry="13" fill="#F3C9A7" transform="rotate(-18 33 21)"/><ellipse cx="67" cy="20" rx="8" ry="20" fill="#C98B5B" transform="rotate(18 67 20)"/><ellipse cx="67" cy="21" rx="4" ry="13" fill="#F3C9A7" transform="rotate(18 67 21)"/><ellipse cx="50" cy="57" rx="29" ry="32" fill="#C98B5B"/><ellipse cx="50" cy="73" rx="16" ry="13" fill="#EBC29C"/>` + eyes(52, 12) + cheeks(64, 21) + `<ellipse cx="50" cy="67" rx="5" ry="3.5" fill="${K}"/>` + smile(73, 5) },
    { id: "rabbit", name: "Bunny", svg: `<ellipse cx="38" cy="20" rx="9" ry="22" fill="#F7F4F2" stroke="#DDD3CC" stroke-width="2"/><ellipse cx="38" cy="21" rx="4.5" ry="15" fill="#FFC2CC"/><ellipse cx="62" cy="20" rx="9" ry="22" fill="#F7F4F2" stroke="#DDD3CC" stroke-width="2"/><ellipse cx="62" cy="21" rx="4.5" ry="15" fill="#FFC2CC"/><circle cx="50" cy="60" r="31" fill="#F7F4F2" stroke="#DDD3CC" stroke-width="2"/>` + eyes(56, 12) + cheeks(68, 20) + `<ellipse cx="50" cy="65" rx="4" ry="3" fill="#FF7A8A"/>` + wmouth(69) + `<rect x="46.5" y="71" width="7" height="6" rx="1.5" fill="#fff" stroke="#DDD3CC"/>` },
    { id: "panda", name: "Panda", svg: `<circle cx="24" cy="26" r="12" fill="${K}"/><circle cx="76" cy="26" r="12" fill="${K}"/><circle cx="50" cy="55" r="34" fill="#fff" stroke="#E2E2E2" stroke-width="2"/><ellipse cx="37" cy="52" rx="9" ry="11" fill="${K}" transform="rotate(25 37 52)"/><ellipse cx="63" cy="52" rx="9" ry="11" fill="${K}" transform="rotate(-25 63 52)"/><circle cx="38" cy="51" r="3.5" fill="#fff"/><circle cx="62" cy="51" r="3.5" fill="#fff"/>` + cheeks(66, 22) + `<ellipse cx="50" cy="64" rx="5" ry="3.5" fill="${K}"/>` + wmouth(68) },
    { id: "bear", name: "Bear", svg: `<circle cx="24" cy="28" r="12" fill="#A0683E"/><circle cx="24" cy="28" r="6" fill="#E2B48C"/><circle cx="76" cy="28" r="12" fill="#A0683E"/><circle cx="76" cy="28" r="6" fill="#E2B48C"/><circle cx="50" cy="56" r="33" fill="#A0683E"/><ellipse cx="50" cy="68" rx="15" ry="12" fill="#E2B48C"/>` + eyes(50, 12) + cheeks(62, 22) + `<ellipse cx="50" cy="63" rx="6" ry="4" fill="${K}"/>` + smile(70, 5) },
    { id: "fox", name: "Fox", svg: `<polygon points="16,42 20,6 44,28" fill="#E8763A"/><polygon points="84,42 80,6 56,28" fill="#E8763A"/><polygon points="22,34 23,16 36,27" fill="#FFF3E6"/><polygon points="78,34 77,16 64,27" fill="#FFF3E6"/><path d="M50 88 L14 52 Q16 24 50 22 Q84 24 86 52 Z" fill="#E8763A"/><path d="M50 88 L16 56 Q32 60 42 70 Q50 64 58 70 Q68 60 84 56 Z" fill="#FFF3E6"/>` + eyes(50, 14) + `<ellipse cx="50" cy="82" rx="5" ry="4" fill="${K}"/>` },
    { id: "penguin", name: "Penguin", svg: `<ellipse cx="12" cy="66" rx="8" ry="16" fill="#2E3A4F" transform="rotate(25 12 66)"/><ellipse cx="88" cy="66" rx="8" ry="16" fill="#2E3A4F" transform="rotate(-25 88 66)"/><circle cx="50" cy="54" r="36" fill="#2E3A4F"/><path d="M50 40 C40 26 18 34 22 56 C24 78 40 86 50 86 C60 86 76 78 78 56 C82 34 60 26 50 40Z" fill="#fff"/>` + eyes(54, 12) + cheeks(65, 21) + `<path d="M43 60 h14 l-7 8z" fill="#F5A623"/>` },
    { id: "owl", name: "Owl", svg: `<polygon points="18,30 22,6 40,24" fill="#7E5F44"/><polygon points="82,30 78,6 60,24" fill="#7E5F44"/><circle cx="50" cy="56" r="36" fill="#9C7A5B"/><ellipse cx="50" cy="74" rx="20" ry="14" fill="#D9C2A5"/><circle cx="35" cy="48" r="14" fill="#fff"/><circle cx="65" cy="48" r="14" fill="#fff"/>` + eye(35, 48, 7) + eye(65, 48, 7) + `<polygon points="45,58 55,58 50,68" fill="#F5A623"/><path d="M40 76 q4 4 8 0 M52 76 q4 4 8 0" stroke="#B99B7A" stroke-width="2" fill="none"/>` },
    { id: "monkey", name: "Monkey", svg: `<circle cx="16" cy="52" r="12" fill="#8B5E3C"/><circle cx="16" cy="52" r="6.5" fill="#F3D2B3"/><circle cx="84" cy="52" r="12" fill="#8B5E3C"/><circle cx="84" cy="52" r="6.5" fill="#F3D2B3"/><circle cx="50" cy="54" r="33" fill="#8B5E3C"/><circle cx="40" cy="48" r="12" fill="#F3D2B3"/><circle cx="60" cy="48" r="12" fill="#F3D2B3"/><ellipse cx="50" cy="68" rx="20" ry="15" fill="#F3D2B3"/>` + eyes(48, 10, 5) + `<circle cx="46" cy="62" r="1.8" fill="${K}"/><circle cx="54" cy="62" r="1.8" fill="${K}"/>` + smile(69, 8) },
    { id: "frog", name: "Frog", svg: `<circle cx="31" cy="30" r="14" fill="#7BC86C"/><circle cx="69" cy="30" r="14" fill="#7BC86C"/><circle cx="31" cy="30" r="9" fill="#fff"/><circle cx="69" cy="30" r="9" fill="#fff"/>` + `<ellipse cx="50" cy="60" rx="40" ry="30" fill="#7BC86C"/><circle cx="31" cy="30" r="9" fill="#fff"/><circle cx="69" cy="30" r="9" fill="#fff"/>` + eye(31, 31, 5) + eye(69, 31, 5) + cheeks(64, 26) + `<path d="M32 62 q18 16 36 0" stroke="${K}" stroke-width="2.8" fill="none" stroke-linecap="round"/><circle cx="45" cy="52" r="1.6" fill="#3E7A33"/><circle cx="55" cy="52" r="1.6" fill="#3E7A33"/>` },
    { id: "tiger", name: "Tiger", svg: `<circle cx="24" cy="28" r="11" fill="#F29B38"/><circle cx="24" cy="28" r="5.5" fill="#FFF3E6"/><circle cx="76" cy="28" r="11" fill="#F29B38"/><circle cx="76" cy="28" r="5.5" fill="#FFF3E6"/><circle cx="50" cy="56" r="34" fill="#F29B38"/><path d="M50 22 v9 M40 24 l3 8 M60 24 l-3 8 M16 50 h10 M17 60 h9 M84 50 h-10 M83 60 h-9" stroke="${K}" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="70" rx="17" ry="13" fill="#FFF3E6"/>` + eyes(50, 12) + cheeks(62, 22) + `<path d="M45 63 h10 l-5 5z" fill="${K}"/>` + wmouth(70) },
    { id: "giraffe", name: "Giraffe", svg: `<line x1="38" y1="24" x2="34" y2="8" stroke="#E0A93B" stroke-width="4"/><circle cx="34" cy="7" r="5" fill="#9C6B2F"/><line x1="62" y1="24" x2="66" y2="8" stroke="#E0A93B" stroke-width="4"/><circle cx="66" cy="7" r="5" fill="#9C6B2F"/><ellipse cx="18" cy="38" rx="11" ry="6" fill="#F2C14E" transform="rotate(-25 18 38)"/><ellipse cx="82" cy="38" rx="11" ry="6" fill="#F2C14E" transform="rotate(25 82 38)"/><ellipse cx="50" cy="52" rx="29" ry="31" fill="#F2C14E"/><circle cx="32" cy="34" r="5" fill="#D58E2C"/><circle cx="68" cy="30" r="4" fill="#D58E2C"/><circle cx="72" cy="56" r="4" fill="#D58E2C"/><ellipse cx="50" cy="74" rx="18" ry="13" fill="#F8DFA0"/>` + eyes(50, 12) + `<circle cx="44" cy="72" r="2" fill="#9C6B2F"/><circle cx="56" cy="72" r="2" fill="#9C6B2F"/>` + smile(77, 6) }
  ];
  const art = (b, size) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b.svg}</svg>`;

  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const KEY = "fm-bg", BKEY = "fm-buddy"; let cur = get(KEY, "classic"), bud = get(BKEY, "none");
  const st = document.createElement("style"); st.id = "fm-bg-style"; document.head.appendChild(st);
  const apply = id => { const t = THEMES.find(x => x.id === id) || THEMES[0]; cur = t.id;
    const inv = !!(t.fx && t.fx.includes("invert"));
    st.textContent = t.id === "classic" ? "" : `:root{--bg:${t.bg} !important}html,body{background-color:${t.bg} !important;background-image:${t.img || "none"} !important;background-attachment:fixed !important}` +
      (t.fx ? `html{filter:${t.fx}}@media print{html{filter:none!important}}` : "") +
      (inv ? `img,video,iframe,canvas,picture,.fm-buddy svg,.fm-bgpanel,.fm-say{filter:invert(1) hue-rotate(180deg)}@media print{img,video,iframe,canvas,picture{filter:none!important}}` : ""); };
  apply(cur);
  const css = document.createElement("style");
  css.textContent = `.fm-bgbtn{position:fixed;right:14px;bottom:14px;z-index:55;width:46px;height:46px;border-radius:50%;border:1px solid rgba(22,35,59,.15);background:#fff;box-shadow:0 6px 18px rgba(22,35,59,.15);font-size:22px;cursor:pointer;display:grid;place-items:center;padding:0}
.fm-bgbtn:hover{transform:scale(1.07)}
.fm-bgpanel{position:fixed;right:14px;bottom:70px;z-index:57;width:min(360px,calc(100vw - 28px));max-height:calc(100vh - 100px);overflow-y:auto;background:#fff;border-radius:16px;box-shadow:0 14px 40px rgba(22,35,59,.22);padding:14px;font:14px/1.4 Inter,system-ui,sans-serif;color:#16233B}
.fm-bgpanel h4{margin:4px 0 10px;font-size:15px}
.fm-bgpanel h4+.fm-bggrid{margin-bottom:14px}
.fm-bggrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px}
.fm-bgsw{border:2px solid #E8E2D8;border-radius:12px;padding:0;cursor:pointer;background:#fff;overflow:hidden;text-align:center;font:600 12px Inter,system-ui,sans-serif;color:#16233B}
.fm-bgsw span{display:grid;place-items:center;height:46px}
.fm-bgsw.bd span{height:58px;background:#F7F5F1}
.fm-bgsw b{display:block;padding:4px 2px;font-weight:600}
.fm-bgsw.on{border-color:#0F7C7C;box-shadow:0 0 0 2px #DDF0EE}
.fm-buddy{position:fixed;right:68px;bottom:8px;z-index:54;width:84px;height:84px;cursor:pointer;background:none;border:0;padding:0;animation:fmBob 3s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(22,35,59,.18))}
.fm-buddy svg{width:100%;height:100%;display:block}
.fm-buddy.hop{animation:fmHop .7s ease-out}
.fm-buddy.sad{animation:fmTilt .9s ease-in-out}
.fm-say{position:fixed;right:70px;bottom:98px;z-index:56;max-width:210px;background:#fff;color:#16233B;border:2px solid #E8E2D8;border-radius:14px;padding:8px 12px;font:600 14px/1.35 Inter,system-ui,sans-serif;box-shadow:0 8px 20px rgba(22,35,59,.14);opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;pointer-events:none}
.fm-say:after{content:"";position:absolute;right:30px;bottom:-9px;width:14px;height:14px;background:#fff;border-right:2px solid #E8E2D8;border-bottom:2px solid #E8E2D8;transform:rotate(45deg)}
.fm-say.on{opacity:1;transform:none}
@keyframes fmBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes fmHop{0%{transform:translateY(0) scale(1)}30%{transform:translateY(-26px) scale(1.08) rotate(-6deg)}60%{transform:translateY(0) scale(.96)}80%{transform:translateY(-8px)}100%{transform:translateY(0)}}
@keyframes fmTilt{0%,100%{transform:rotate(0)}30%{transform:rotate(-10deg)}60%{transform:rotate(8deg)}}
@media (max-width:600px){.fm-buddy{width:64px;height:64px;right:64px}.fm-say{bottom:78px}}
@media (prefers-reduced-motion:reduce){.fm-buddy,.fm-buddy.hop,.fm-buddy.sad{animation:none}}
@media print{.fm-bgbtn,.fm-bgpanel,.fm-buddy,.fm-say{display:none!important}html,body{background:#fff!important}}`;
  document.head.appendChild(css);

  const pick = a => a[Math.floor(Math.random() * a.length)];
  const CHEER = ["Great job! ⭐", "You got it! 🎉", "Awesome! Keep going!", "Yes! That's right! 🌟", "Super smart! 💡", "Wow, nice work!"];
  const STREAK = n => [`${n} in a row! 🔥`, `${n} right in a row — amazing!`, `You're on fire! ${n} in a row! 🔥`];
  const OOPS = ["Nice try! Let's look at it again. 💪", "Oops! Mistakes help us learn.", "Almost! Check each step.", "That's OK — try the next one! 🙂"];
  const TAP = ["You can do it! 💪", "Math is fun!", "I believe in you!", "Let's try one more problem!", "Take your time. Think it through.", "Hi friend! 👋"];
  let el = null, say = null, sayT = 0, streak = 0;
  const speak = (msg, mood) => { if (!el) return; say.textContent = msg; say.classList.add("on"); clearTimeout(sayT); sayT = setTimeout(() => say.classList.remove("on"), 3200);
    el.classList.remove("hop", "sad"); void el.offsetWidth; if (mood) el.classList.add(mood); };
  const showBuddy = id => { const b = BUDDIES.find(x => x.id === id) || BUDDIES[0]; bud = b.id;
    if (b.id === "none") { if (el) { el.remove(); say.remove(); el = say = null; } return; }
    if (!el) { el = document.createElement("button"); el.type = "button"; el.className = "fm-buddy"; el.onclick = e => { e.stopPropagation(); speak(pick(TAP), "hop"); };
      el.addEventListener("animationend", () => el && el.classList.remove("hop", "sad"));
      say = document.createElement("div"); say.className = "fm-say"; say.setAttribute("role", "status"); document.body.append(el, say); }
    el.innerHTML = art(b, 84); el.title = el.ariaLabel = `Your buddy: ${b.name}`; };
  window.fmBuddy = { cheer: ok => { if (!el) return; if (ok) { streak++; speak(streak >= 3 && streak % 3 === 0 ? pick(STREAK(streak)) : pick(CHEER), "hop"); } else { streak = 0; speak(pick(OOPS), "sad"); } } };
  const hook = (tries = 0) => { if (typeof window.finish === "function") { if (window.finish.__fmBuddy) return; const orig = window.finish;
      const w = function (correct) { try { window.fmBuddy.cheer(!!correct); } catch (e) {} return orig.apply(this, arguments); }; w.__fmBuddy = 1; window.finish = w; }
    else if (tries < 100) setTimeout(() => hook(tries + 1), 150); };

  const mount = () => {
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "fm-bgbtn"; btn.title = "Background & buddy"; btn.setAttribute("aria-label", "Choose a background and a buddy"); btn.textContent = "🎨";
    let panel = null;
    const close = () => { if (panel) { panel.remove(); panel = null; } };
    const grid = (items, isOn, swatch, onPick, cls) => { const g = document.createElement("div"); g.className = "fm-bggrid";
      items.forEach(t => { const b = document.createElement("button"); b.type = "button"; b.className = "fm-bgsw " + cls + (isOn(t) ? " on" : "");
        const sw = document.createElement("span"); swatch(sw, t); const n = document.createElement("b"); n.textContent = t.name; b.append(sw, n);
        b.onclick = () => { onPick(t); g.querySelectorAll(".fm-bgsw").forEach(x => x.classList.toggle("on", x === b)); }; g.appendChild(b); }); return g; };
    btn.onclick = e => { e.stopPropagation(); if (panel) return close();
      panel = document.createElement("div"); panel.className = "fm-bgpanel";
      const h1 = document.createElement("h4"); h1.textContent = "🐾 Pick your buddy";
      const g1 = grid(BUDDIES, t => t.id === bud, (sw, t) => { sw.innerHTML = t.svg ? art(t, 52) : '<span style="font-size:22px;height:auto;background:none">🚫</span>'; },
        t => { put(BKEY, t.id); showBuddy(t.id); if (t.id !== "none") speak(`Hi! I'm your ${t.name.toLowerCase()} buddy! 👋`, "hop"); }, "bd");
      const h2 = document.createElement("h4"); h2.textContent = "🎨 Pick your background";
      const g2 = grid(THEMES, t => t.id === cur, (sw, t) => { sw.style.background = t.sw || t.bg; if (t.img && !t.sw) { sw.style.backgroundImage = t.img; if (t.id === "rainbow") sw.style.backgroundSize = "cover"; } if (t.fx && t.fx.includes("invert")) sw.textContent = "🌙"; },
        t => { apply(t.id); put(KEY, t.id); }, "");
      panel.append(h1, g1, h2, g2); panel.onclick = e => e.stopPropagation(); document.body.appendChild(panel); };
    document.addEventListener("click", close); document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    window.addEventListener("storage", e => { if (e.key === KEY) apply(e.newValue || "classic"); if (e.key === BKEY) showBuddy(e.newValue || "none"); });
    document.body.appendChild(btn); showBuddy(bud); hook();
  };
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();

/* =====================================================================
   TRY EASIER / TRY HARDER — on the practice pages (*-levels.html), two
   buttons under each problem move one level down or up. After 2 misses
   in a row "Try easier" glows; after 3 right in a row "Try harder" glows.
   ===================================================================== */
(function () {
  if (window.__fmTry) return; window.__fmTry = 1;
  const css = document.createElement("style");
  css.textContent = `.fm-tryrow{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 4px}
.fm-try{border:1.5px solid #E8E2D8;background:#fff;color:#16233B;border-radius:999px;padding:6px 14px;font:600 13px/1.2 Inter,system-ui,sans-serif;cursor:pointer}
.fm-try:hover:not(:disabled){border-color:var(--c,#0F7C7C);color:var(--c,#0F7C7C)}
.fm-try:disabled{opacity:.4;cursor:default}
.fm-try small{font-weight:500;opacity:.75}
.fm-try.glow{border-color:var(--c,#0F7C7C);box-shadow:0 0 0 4px color-mix(in srgb,var(--c,#0F7C7C) 18%,transparent);animation:fmGlow 1.4s ease-in-out 3}
@keyframes fmGlow{50%{transform:scale(1.06)}}
@media print{.fm-tryrow{display:none!important}}`;
  document.head.appendChild(css);
  let miss = 0, hit = 0, row = null, dn = null, up = null;
  const pills = () => [...document.querySelectorAll("#pLevels .pill")];
  const cur = () => pills().findIndex(p => p.classList.contains("on"));
  const name = p => p ? p.textContent.replace(/✓\d+/, "").replace(/^\d+\s*/, "").trim() : "";
  const refresh = () => { if (!row) return; const P = pills(), i = cur();
    [[dn, i - 1, "⬇ Try easier"], [up, i + 1, "Try harder ⬆"]].forEach(([b, j, lab]) => { const p = P[j]; b.disabled = i < 0 || !p;
      const h = p ? `${lab} <small>· ${name(p)}</small>` : lab, c = (p && getComputedStyle(p).getPropertyValue("--c").trim()) || "#0F7C7C";
      if (b.innerHTML !== h) b.innerHTML = h; if (b.style.getPropertyValue("--c") !== c) b.style.setProperty("--c", c); }); };
  const go = d => { const P = pills(), i = cur(), p = P[i + d]; if (!p) return; miss = hit = 0; dn.classList.remove("glow"); up.classList.remove("glow"); p.click(); };
  const mount = () => { const q = document.getElementById("pQ"), lv = document.getElementById("pLevels"); if (!q || !lv) return false;
    row = document.createElement("div"); row.className = "fm-tryrow";
    dn = document.createElement("button"); dn.type = "button"; dn.className = "fm-try"; dn.onclick = () => go(-1);
    up = document.createElement("button"); up.type = "button"; up.className = "fm-try"; up.onclick = () => go(1);
    row.append(dn, up); q.after(row);
    new MutationObserver(refresh).observe(document.getElementById("practice") || q.parentNode, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    refresh(); return true; };
  const wait = (n = 0) => { if (!mount() && n < 60) setTimeout(() => wait(n + 1), 250); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => wait()); else wait();
  const hookCheer = (n = 0) => { const B = window.fmBuddy; if (!B) return n < 40 && setTimeout(() => hookCheer(n + 1), 150); if (B.__try) return; const orig = B.cheer;
    B.cheer = ok => { try { if (row) { if (ok) { hit++; miss = 0; } else { miss++; hit = 0; } dn.classList.toggle("glow", miss >= 2 && !dn.disabled); up.classList.toggle("glow", hit >= 3 && !up.disabled); } } catch (e) {} return orig(ok); }; B.__try = 1; };
  hookCheer();
})();

/* =====================================================================
   FOCUS PRACTICE — on the practice pages, starting practice opens the
   problem card as its own clean full-screen page (problem, answer, levels,
   buddy). "← back" or the browser Back button returns to the lesson page.
   ===================================================================== */
(function () {
  if (window.__fmFocus) return; window.__fmFocus = 1;
  const css = document.createElement("style");
  css.textContent = `body.fm-focus{overflow:hidden}
body.fm-focus #practice>*{flex-shrink:0}
body.fm-focus #practice:not([hidden]){position:fixed;inset:0;z-index:50;margin:0;border:0;border-radius:0;box-shadow:none;max-width:none;width:auto;overflow-y:auto;
  background-color:var(--bg,#FBF8F3);background-attachment:fixed;padding:clamp(14px,3vw,36px) max(16px,calc((100vw - 840px)/2)) 130px;gap:16px;scroll-margin-top:0}
body.fm-focus #practice .phead{flex-direction:row-reverse;justify-content:flex-end;gap:14px;padding-bottom:12px;border-bottom:1px solid #E8E2D8}
body.fm-focus #practice .phead h2{font-size:clamp(18px,2.4vw,22px);margin:0}
body.fm-focus #closeP{font-size:15px}
body.fm-focus #practice .problem{background:#fff;border:1px solid #E8E2D8;box-shadow:0 8px 26px rgba(22,35,59,.07);font-size:clamp(21px,3vw,28px);padding:clamp(18px,3vw,28px);border-radius:18px}
body.fm-focus #practice #pAns{font-size:20px;min-height:52px}
body.fm-focus #practice .row .btn{min-height:52px;font-size:17px}
body.fm-focus #practice #pFb,body.fm-focus #practice #pSuggest,body.fm-focus #practice .howto,body.fm-focus #practice .streak{font-size:16px}
@media print{body.fm-focus #practice{position:static!important;padding:0!important}}`;
  document.head.appendChild(css);
  let on = false;
  const set = v => { const p = document.getElementById("practice"); if (!p || v === on) return; on = v; document.body.classList.toggle("fm-focus", v);
    if (v) { const bi = getComputedStyle(document.body).backgroundImage; p.style.backgroundImage = bi && bi !== "none" ? bi : ""; p.scrollTop = 0;
      try { history.pushState(Object.assign({}, history.state, { fmFocus: 1 }), ""); } catch (e) {} setTimeout(() => { const a = document.getElementById("pAns"); if (a && !a.disabled && matchMedia("(pointer:fine)").matches) a.focus({ preventScroll: true }); }, 60); }
    else { p.style.backgroundImage = ""; if (history.state && history.state.fmFocus) try { history.back(); } catch (e) {} } };
  addEventListener("popstate", e => { if (on && !(e.state && e.state.fmFocus)) { on = false; document.body.classList.remove("fm-focus"); const c = document.getElementById("closeP"); const p = document.getElementById("practice"); if (p && !p.hidden) { if (c) c.click(); else p.hidden = true; } } });
  const mount = () => { const p = document.getElementById("practice"); if (!p || !document.getElementById("pQ")) return false;
    new MutationObserver(() => set(!p.hidden)).observe(p, { attributes: true, attributeFilter: ["hidden"] }); if (!p.hidden) set(true);
    new MutationObserver(() => { if (on) { const bi = getComputedStyle(document.body).backgroundImage; p.style.backgroundImage = bi && bi !== "none" ? bi : ""; } }).observe(document.head, { childList: true, subtree: true, characterData: true });
    return true; };
  const wait = (n = 0) => { if (!mount() && n < 60) setTimeout(() => wait(n + 1), 250); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => wait()); else wait();
})();

/* =====================================================================
   FOCUS QUIZZES & TESTS — while a quiz or test is running (#quizView),
   it fills the screen on its own clean page. "← Back" (or the browser
   Back button) returns to the lesson page; test answers stay saved.
   ===================================================================== */
(function () {
  if (window.__fmFocusQ) return; window.__fmFocusQ = 1;
  const css = document.createElement("style");
  css.textContent = `body.fm-focus-q{overflow:hidden}
body.fm-focus-q #quizView:not([hidden]){position:fixed;inset:0;z-index:50;margin:0;overflow-y:auto;background-color:var(--bg,#FBF8F3);background-attachment:fixed;
  padding:clamp(12px,2.5vw,28px) max(16px,calc((100vw - 860px)/2)) 130px}
body.fm-focus-q #quizView .qt-bar{top:0}
.fm-qback{display:inline-flex;width:max-content;justify-self:start;align-self:flex-start;align-items:center;gap:6px;margin:0 0 12px;border:1px solid #E8E2D8;background:#fff;color:#16233B;border-radius:999px;padding:7px 14px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
.fm-qback:hover{border-color:#0F7C7C;color:#0F7C7C}
@media print{body.fm-focus-q #quizView{position:static!important;padding:0!important}.fm-qback{display:none!important}}`;
  document.head.appendChild(css);
  let on = false, v = null;
  const running = () => v && !v.hidden && !!v.querySelector(".qt-bar,#qtC,#qtSubmit,#qtQuit");
  const leave = () => { const q = document.getElementById("qtQuit"); if (q) { q.click(); return; } if (typeof window.setTab === "function") window.setTab("learn"); else v.hidden = true; };
  const addBack = () => { if (!on || v.querySelector(".fm-qback")) return; const b = document.createElement("button"); b.type = "button"; b.className = "fm-qback";
    b.textContent = v.querySelector("#qtSubmit") ? "← Back to the lesson (answers are kept)" : "← Back to the lesson"; b.onclick = () => { if (history.state && history.state.fmFocusQ) history.back(); else leave(); }; v.prepend(b); };
  const set = x => { if (x === on) { if (on) addBack(); return; } on = x; document.body.classList.toggle("fm-focus-q", x);
    if (x) { const bi = getComputedStyle(document.body).backgroundImage; v.style.backgroundImage = bi && bi !== "none" ? bi : ""; v.scrollTop = 0; addBack();
      try { history.pushState(Object.assign({}, history.state, { fmFocusQ: 1 }), ""); } catch (e) {} }
    else { v.style.backgroundImage = ""; if (history.state && history.state.fmFocusQ) try { history.back(); } catch (e) {} } };
  addEventListener("popstate", e => { if (on && !(e.state && e.state.fmFocusQ)) { on = false; document.body.classList.remove("fm-focus-q"); v.style.backgroundImage = ""; if (running()) { leave(); if (running()) set(true); } } });
  const mount = () => { v = document.getElementById("quizView"); if (!v) return false;
    new MutationObserver(() => set(running())).observe(v, { attributes: true, attributeFilter: ["hidden"], childList: true });
    set(running()); return true; };
  const wait = (n = 0) => { if (!mount() && n < 80) setTimeout(() => wait(n + 1), 250); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => wait()); else wait();
})();

/* =====================================================================
   COMPACT CHAPTER HEADER — on the practice pages only the chapter title
   shows; the subject label, intro sentence, "This chapter" note and
   progress card are tucked behind a small "Progress" button (remembered).
   ===================================================================== */
(function () {
  if (window.__fmCompact) return; window.__fmCompact = 1;
  const KEY = "fm-chdetails";
  const css = document.createElement("style");
  css.textContent = `body.fm-compact .intro>p,body.fm-compact .intro>.label{display:none}
body.fm-compact .intro{position:relative;padding-right:130px}
body.fm-compact .intro h1{font-size:clamp(26px,3.4vw,36px);margin-bottom:4px}
body.fm-compact:not(.fm-chdetails) #chroute,body.fm-compact:not(.fm-chdetails) #fmProg{display:none!important}
.fm-chbar{position:absolute;right:0;bottom:8px;display:flex;align-items:center;margin:0;font:14px/1.4 Inter,system-ui,sans-serif;color:var(--muted,#5B6474)}
.fm-chbar .fm-goal{color:var(--ink,#16233B);font-weight:600}
.fm-chbar .fm-mini{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.fm-chbar .fm-mini i{display:inline-block;width:70px;height:6px;border-radius:9px;background:var(--line,#E8E2D8);overflow:hidden;font-style:normal}
.fm-chbar .fm-mini i b{display:block;height:100%;background:var(--teal,#0F7C7C)}
.fm-chbar button{margin-left:auto;border:1px solid var(--line,#E8E2D8);background:#fff;border-radius:999px;padding:4px 12px;font:600 13px Inter,system-ui,sans-serif;color:var(--ink,#16233B);cursor:pointer}
@media (max-width:600px){body.fm-compact .intro{padding-right:0}.fm-chbar{position:static;margin-top:6px}}
@media print{.fm-chbar{display:none!important}}`;
  document.head.appendChild(css);
  let bar = null, introEl = null;
  const frac = s => { const m = /(\d+)\s*\/\s*(\d+)/.exec(s || ""); return m ? [+m[1], +m[2]] : null; };
  const fill = () => { if (!bar) return; const r = document.getElementById("chroute"), p = document.getElementById("fmProg");
    const goal = r ? ((r.querySelector("b,strong") || {}).textContent || "").trim() : "";
    const rows = p ? [...p.querySelectorAll("*")].filter(e => !e.children.length && /\d+\s*\/\s*\d+/.test(e.textContent)).map(e => e.textContent.trim()) : [];
    const ch = rows.find(s => /sections?$/i.test(s)), co = rows.find(s => /(chapters?|units?)$/i.test(s));
    const mini = (lab, s) => { const f = frac(s); return f ? `<span class="fm-mini">${lab} ${f[0]}/${f[1]} <i><b style="width:${f[1] ? Math.round(100 * f[0] / f[1]) : 0}%"></b></i></span>` : ""; };
    const html = (goal ? `<span class="fm-goal">🧭 ${goal.replace(/</g, "&lt;")}</span>` : "") + mini("This chapter", ch) + mini("Course", co);
    const open = document.body.classList.contains("fm-chdetails");
    if (introEl && !introEl.contains(bar)) introEl.appendChild(bar);
    const h = `<button type="button">${open ? "Hide progress ▴" : "Progress ▾"}</button>`;
    if (bar.__h !== h) { bar.__h = h; bar.innerHTML = h; bar.querySelector("button").onclick = () => { const o = !document.body.classList.contains("fm-chdetails"); document.body.classList.toggle("fm-chdetails", o); try { localStorage.setItem(KEY, o ? "1" : ""); } catch (e) {} fill(); }; } };
  const mount = () => { const intro = document.querySelector(".lv-main .intro") || document.querySelector(".intro"); if (!intro || !document.getElementById("chTitle")) return false;
    document.body.classList.add("fm-compact"); try { if (localStorage.getItem(KEY)) document.body.classList.add("fm-chdetails"); } catch (e) {}
    introEl = intro; bar = document.createElement("div"); bar.className = "fm-chbar"; intro.appendChild(bar); fill();
    let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(fill, 50); }).observe(intro.parentNode, { childList: true, subtree: true, characterData: true });
    return true; };
  const wait = (n = 0) => { if (!mount() && n < 80) setTimeout(() => wait(n + 1), 250); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => wait()); else wait();
})();

/* =====================================================================
   ONE "NEXT" AT A TIME — in a lesson, the step path (Watch → Words →
   Story → Learn it) always sits on top and the step's Back/Next row at
   the bottom. While a step has its own "Next" (e.g. Words to know 1 of 5),
   the step row is hidden, so there is only ever one Next button.
   ===================================================================== */
(function () {
  if (window.__fmOneNext) return; window.__fmOneNext = 1;
  const css = document.createElement("style");
  css.textContent = `#fmPartsNav.fm-hold{display:none!important}`;
  document.head.appendChild(css);
  const vis = e => !!(e && e.offsetParent !== null && getComputedStyle(e).visibility !== "hidden");
  const tidy = () => { const lv = document.getElementById("learnView"), parts = document.getElementById("fmParts"), nav = document.getElementById("fmPartsNav"); if (!lv || !parts || !nav) return;
    if (parts.parentNode === lv && lv.firstElementChild !== parts) lv.prepend(parts);
    if (nav.parentNode === lv && lv.lastElementChild !== nav) lv.append(nav);
    const inner = [...lv.querySelectorAll("button")].some(b => !nav.contains(b) && !parts.contains(b) && /^(Next|Done|Continue)\b/i.test(b.textContent.trim()) && vis(b));
    nav.classList.toggle("fm-hold", inner); };
  const mount = () => { const lv = document.getElementById("learnView"); if (!lv || !document.getElementById("fmParts")) return false;
    let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(tidy, 30); }).observe(lv, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "open", "style"] });
    tidy(); return true; };
  const wait = (n = 0) => { if (!mount() && n < 80) setTimeout(() => wait(n + 1), 250); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => wait()); else wait();
})();

/* =====================================================================
   WELCOME PICKER — on a device's first visit, the 🎨 panel opens in the
   middle of the screen with a short welcome, so a student picks a buddy
   and a background right away. Shown once (localStorage "fm-welcome").
   ===================================================================== */
(function () {
  if (window.__fmWelcome) return; window.__fmWelcome = 1;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return "x"; } };
  if (get("fm-welcome") || get("fm-buddy") || get("fm-bg")) return;
  if (/[?&](key|print)=/.test(location.search)) return;
  const css = document.createElement("style");
  css.textContent = `.fm-wbg{position:fixed;inset:0;background:rgba(22,35,59,.45);z-index:58}
body.fm-welcome .fm-bgpanel{left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:min(560px,92vw);max-height:88vh;z-index:59;padding:18px 20px}
.fm-whead{text-align:center;margin:0 0 12px}
.fm-whead b{display:block;font-size:22px;margin-bottom:4px}
.fm-whead span{color:#5B6474;font-size:14px}
.fm-wgo{display:block;margin:14px auto 2px;border:0;background:#0F7C7C;color:#fff;border-radius:999px;padding:10px 26px;font:700 16px Inter,system-ui,sans-serif;cursor:pointer}`;
  document.head.appendChild(css);
  const done = () => { try { localStorage.setItem("fm-welcome", "1"); } catch (e) {} document.body.classList.remove("fm-welcome"); const b = document.querySelector(".fm-wbg"); if (b) b.remove(); };
  const start = (n = 0) => { const btn = document.querySelector(".fm-bgbtn"); if (!btn) return n < 40 && setTimeout(() => start(n + 1), 250);
    if (document.querySelector(".fm-bgpanel")) return;
    const bg = document.createElement("div"); bg.className = "fm-wbg"; document.body.appendChild(bg);
    document.body.classList.add("fm-welcome"); btn.click();
    const panel = document.querySelector(".fm-bgpanel"); if (!panel) return done();
    const head = document.createElement("div"); head.className = "fm-whead";
    head.innerHTML = "<b>👋 Welcome to FangMath!</b><span>Pick a buddy to keep you company and a background you like. You can change them any time with the 🎨 button.</span>";
    panel.prepend(head);
    const go = document.createElement("button"); go.type = "button"; go.className = "fm-wgo"; go.textContent = "Let's go! →"; go.onclick = () => document.body.click(); panel.append(go);
    new MutationObserver((m, o) => { if (!document.body.contains(panel)) { o.disconnect(); done(); } }).observe(document.body, { childList: true }); };
  const go = () => setTimeout(start, 900);
  if (document.readyState === "complete") go(); else addEventListener("load", go);
})();
