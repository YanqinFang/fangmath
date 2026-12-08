/* =====================================================================
   PROF. FANG MATH — on-screen math keys for the Graph Discovery pages
   Phones/tablets: the keypad replaces the phone keyboard (no more hunting
   for "−" and "/"). Computers: typing works as before; the keypad can be
   opened with the "⌨ Math keys" button. Under the keypad, a preview line
   shows how the active box is read ("3/4 → 0.75") or what is wrong.
   Works with any page that has <div id="eq"> holding <input class="box">
   and a global parseVal(text) → number | null.
   ===================================================================== */
(function () {
  const touch = matchMedia("(pointer:coarse)").matches;
  const OPEN_KEY = "fm-mathpad-open";
  let box = null, pad = null, prev = null, eq = null, hasPi = false;

  const css = `
.mp-wrap{margin:10px auto 0;max-width:380px}
.mp-toggle{display:block;margin:8px auto 0;background:none;border:1px solid #CBD2DC;border-radius:999px;padding:5px 14px;font:600 13.5px Inter,system-ui,sans-serif;color:#1F3A68;cursor:pointer}
.mp{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px;user-select:none;-webkit-user-select:none}
.mp[hidden]{display:none}
.mp button{font:600 20px Inter,system-ui,sans-serif;height:46px;border-radius:10px;border:1px solid #D5DBE4;background:#fff;color:#1d2433;cursor:pointer;touch-action:manipulation}
.mp button:active{background:#DDF0EE;transform:translateY(1px)}
.mp .op{background:#F3F6FA;color:#1F3A68}
.mp .fn{background:#F3F6FA;font-size:15px}
.mp .go{background:#0F7C7C;color:#fff;border-color:#0F7C7C;font-size:15px}
.mp-prev{min-height:20px;text-align:center;font:14px Inter,system-ui,sans-serif;color:#5b6475;margin-top:6px}
.mp-prev.bad{color:#B3261E}
.mp-wrap.mp-fixed{position:fixed;left:0;right:0;bottom:0;max-width:none;margin:0;background:rgba(255,255,255,.97);border-top:1px solid #D5DBE4;box-shadow:0 -4px 16px rgba(20,30,50,.08);padding:6px 10px calc(8px + env(safe-area-inset-bottom));z-index:50}
.mp-fixed .mp{max-width:420px;margin:4px auto 0;gap:5px}
.mp-fixed .mp button{height:42px}
.mp-fixed .mp-prev{margin:0 0 2px}
.box.mp-on{border-color:#0F7C7C;box-shadow:0 0 0 3px #DDF0EE}`;

  const keys = () => [
    ["7"], ["8"], ["9"], ["/", "op", "÷ fraction bar"], ["⌫", "fn", "Delete"],
    ["4"], ["5"], ["6"], ["−", "op", "Minus"], ["◀", "fn", "Move left"],
    ["1"], ["2"], ["3"], hasPi ? ["π", "op", "Pi"] : ["(", "op"], ["▶", "fn", "Move right"],
    ["0"], ["."], hasPi ? ["(", "op"] : [")", "op"], hasPi ? [")", "op"] : ["C", "fn", "Clear box"], ["Next ⇥", "go", "Next box"],
  ];

  const boxes = () => eq ? [...eq.querySelectorAll("input.box")] : [];
  const fire = () => box.dispatchEvent(new Event("input", { bubbles: true }));

  function setActive(b) {
    if (box) box.classList.remove("mp-on");
    box = b || null;
    if (box && touch) box.classList.add("mp-on");
    preview();
  }

  function insert(t) {
    if (!box) setActive(boxes()[0]); if (!box) return;
    const s = box.selectionStart ?? box.value.length, e = box.selectionEnd ?? s;
    box.value = box.value.slice(0, s) + t + box.value.slice(e);
    const c = s + t.length; try { box.setSelectionRange(c, c); } catch (_) {}
    fire();
  }

  function press(k) {
    if (!box) setActive(boxes()[0]); if (!box) return;
    const s = box.selectionStart ?? box.value.length, e = box.selectionEnd ?? s;
    if (k === "⌫") {
      if (s !== e) { box.value = box.value.slice(0, s) + box.value.slice(e); try { box.setSelectionRange(s, s); } catch (_) {} }
      else if (s > 0) { box.value = box.value.slice(0, s - 1) + box.value.slice(s); try { box.setSelectionRange(s - 1, s - 1); } catch (_) {} }
      fire();
    } else if (k === "C") { box.value = ""; fire(); }
    else if (k === "◀") { const c = Math.max(0, s - 1); try { box.setSelectionRange(c, c); } catch (_) {} }
    else if (k === "▶") { const c = Math.min(box.value.length, e + 1); try { box.setSelectionRange(c, c); } catch (_) {} }
    else if (k === "Next ⇥") {
      const all = boxes(), i = all.indexOf(box);
      if (i < all.length - 1) { setActive(all[i + 1]); focusBox(); }
      else { const btn = document.getElementById("check"); if (btn && !btn.disabled) btn.click(); }
    } else insert(k);
    if (!touch) focusBox(); else preview();
  }

  function focusBox() {
    if (!box) return;
    if (touch) { box.focus({ preventScroll: true }); }
    else box.focus();
    try { const n = box.value.length; if (box.selectionStart == null) box.setSelectionRange(n, n); } catch (_) {}
  }

  const fmt = v => {
    if (hasPi && Math.abs(v) > 1e-9) { const r = v / Math.PI; const q = [1, 2, 3, 4, 6, 8, 12].find(d => Math.abs(r * d - Math.round(r * d)) < 1e-9);
      if (q && Math.abs(Math.round(r * q)) < 50) { const n = Math.round(r * q); return (n === 1 ? "" : n === -1 ? "−" : String(n).replace("-", "−")) + "π" + (q > 1 ? "/" + q : "") + " ≈ " + +v.toFixed(4); } }
    return String(+v.toFixed(6)).replace("-", "−");
  };

  function preview() {
    if (!prev) return;
    const name = box ? (box.getAttribute("aria-label") || "").replace(/^b_?/, "") : "";
    const t = box ? box.value.trim() : "";
    prev.classList.remove("bad");
    if (!box || !t) { prev.textContent = touch && box ? `Typing in box ${name}` : ""; return; }
    const v = typeof window.parseVal === "function" ? window.parseVal(t) : null;
    if (v == null) {
      prev.classList.add("bad");
      prev.textContent = /\/\s*$|[−\-+*/(]\s*$/.test(t) ? `${name} = ${t} … keep going` : `Can't read "${t}". Use numbers, − , / ${hasPi ? ", π " : ""}and ( ).`;
    } else { const num = String(+v.toFixed(4)).replace("-", "−");
      prev.textContent = `${name} = ${t}` + (num === t ? "" : /π|pi/i.test(t) ? "  ≈  " + num : "  →  " + fmt(v)); }
  }

  function prepBoxes() {
    boxes().forEach(b => {
      if (b.dataset.mp) return; b.dataset.mp = "1";
      if (touch) b.setAttribute("inputmode", "none");   // keep the phone keyboard closed; the keypad types instead
      b.addEventListener("focus", () => setActive(b));
      b.addEventListener("pointerdown", () => setActive(b));
      b.addEventListener("input", preview);
    });
    if (touch) {
      const all = boxes();
      if (!all.includes(box)) setActive(all[0]);
    } else if (box && !document.contains(box)) setActive(null);
  }

  function init() {
    eq = document.getElementById("eq"); if (!eq) return;
    hasPi = typeof window.parseVal === "function" && window.parseVal("π") != null;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const wrap = document.createElement("div"); wrap.className = "mp-wrap";
    prev = document.createElement("div"); prev.className = "mp-prev"; prev.setAttribute("aria-live", "polite");
    pad = document.createElement("div"); pad.className = "mp"; pad.setAttribute("role", "group"); pad.setAttribute("aria-label", "Math keys");
    keys().forEach(([k, cls, label]) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = k; if (cls) b.className = cls; if (label) b.setAttribute("aria-label", label);
      b.addEventListener("pointerdown", e => e.preventDefault());     // keep focus (and the caret) in the box
      b.addEventListener("click", () => press(k));
      pad.appendChild(b);
    });
    let open = touch; try { const s = localStorage.getItem(OPEN_KEY); if (s != null && !touch) open = s === "1"; } catch (_) {}
    pad.hidden = !open;
    if (!touch) {
      const tg = document.createElement("button"); tg.type = "button"; tg.className = "mp-toggle";
      const label = () => tg.textContent = pad.hidden ? "⌨ Math keys" : "⌨ Hide math keys";
      tg.addEventListener("click", () => { pad.hidden = !pad.hidden; label(); try { localStorage.setItem(OPEN_KEY, pad.hidden ? "0" : "1"); } catch (_) {} if (!pad.hidden) focusBox(); });
      label(); wrap.appendChild(tg);
    }
    if (touch) {                       // phones: the keys sit at the bottom of the screen, under the graph
      wrap.classList.add("mp-fixed"); wrap.appendChild(prev); wrap.appendChild(pad); document.body.appendChild(wrap);
      const pad2 = () => document.body.style.paddingBottom = (wrap.offsetHeight + 12) + "px"; pad2(); addEventListener("resize", pad2);
    } else {
      wrap.appendChild(pad); wrap.appendChild(prev);
      const typed = document.getElementById("typed");
      (typed || eq).insertAdjacentElement("afterend", wrap);
    }
    new MutationObserver(prepBoxes).observe(eq, { childList: true, subtree: true });
    prepBoxes();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
