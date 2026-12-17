/* fm-files.js — gated access to course PDFs.
 *
 * The site keeps writing ordinary links:  <a href="materials/geometry/ch01/X.pdf">
 * Nothing in the rendering code changes. This file intercepts the click, asks the
 * fm-file Edge Function for a 60-second signed URL, and sends the new tab there.
 *
 * A file is gated when its path starts with one of GATED_PREFIXES and is not listed
 * in FM_SAMPLES. Courses are added to GATED_PREFIXES one at a time, as their PDFs
 * move into the private bucket — a course that has not moved yet keeps working
 * exactly as before, because its prefix simply isn't listed.
 */
(function () {
  "use strict";

  var FN_URL = "https://zelwkxoefgywnktauyuq.supabase.co/functions/v1/fm-file";

  /* Courses whose PDFs now live in the private bucket. Add a prefix only AFTER its
     files are uploaded — until then the repo copy is still being served. */
  var GATED_PREFIXES = [
    "materials/geometry/"
  ];

  /* The repo still carries its own copy of every gated PDF, so while that is true a
     failure here must not cost a student their worksheet: if the Edge Function is not
     deployed yet, is down, or the bucket is empty, we quietly open the repo copy.
     The gate is not real protection during this window anyway — the raw file is still
     fetchable straight from GitHub.
     Set this to false in the SAME commit that deletes the repo copies. From then on a
     failure shows an error instead, because there is nothing left to fall back to. */
  var REPO_COPIES_PRESENT = true;

  /* Free samples: these stay in the repo and open for everyone, signed in or not. */
  var FM_SAMPLES = window.FM_SAMPLES || {};

  /* ---- helpers ------------------------------------------------------------ */

  // "../materials/geometry/x.pdf" and a full URL both reduce to "materials/geometry/x.pdf"
  function toKey(href) {
    if (!href) return null;
    var p = href;
    if (/^https?:\/\//i.test(p)) {
      try { p = new URL(p).pathname; } catch (e) { return null; }
    }
    p = p.replace(/^\/+/, "").replace(/^(\.\.?\/)+/, "");
    var i = p.indexOf("materials/");
    return i === -1 ? null : p.slice(i);
  }

  function isGated(key) {
    if (!key || FM_SAMPLES[key]) return false;
    for (var i = 0; i < GATED_PREFIXES.length; i++) {
      if (key.indexOf(GATED_PREFIXES[i]) === 0) return true;
    }
    return false;
  }

  function auth() {
    if (window.FM_AUTH) return window.FM_AUTH;
    // Fallback for pages that don't load the main app (practice/*.html).
    return {
      kidToken: function () {
        try { return (JSON.parse(localStorage.getItem("fm-kid") || "null") || {}).token || null; }
        catch (e) { return null; }
      },
      jwt: function () { return Promise.resolve(null); }
    };
  }

  // Cheap synchronous guess, so a signed-out visitor never sees a blank tab open.
  function maybeSignedIn() {
    try {
      if (localStorage.getItem("fm-kid")) return true;
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && /^sb-.*-auth-token$/.test(k)) return true;
      }
    } catch (e) {}
    return false;
  }

  function toast(msg) {
    var box = document.createElement("div");
    box.setAttribute("role", "status");
    box.style.cssText =
      "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:9999;" +
      "max-width:min(520px,92vw);background:#1b1b1b;color:#fff;padding:12px 16px;" +
      "border-radius:10px;font:15px/1.4 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.28)";
    box.textContent = msg;
    var a = document.createElement("a");
    a.href = "#/login";
    a.textContent = "Sign in";
    a.style.cssText = "color:#8ecfff;margin-left:10px;font-weight:600";
    a.addEventListener("click", function () { box.remove(); });
    box.appendChild(a);
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 6000);
  }

  /* ---- the interceptor ----------------------------------------------------- */

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;

    var key = toKey(a.getAttribute("href"));
    if (!isGated(key)) return;          // sample, or a course not yet migrated

    e.preventDefault();

    if (!maybeSignedIn()) {
      toast("This worksheet is for signed-in students.");
      return;
    }

    // Open the tab inside the click, or the popup blocker eats it after the await.
    var win = window.open("", "_blank");
    if (win) {
      win.document.write(
        '<!doctype html><meta charset="utf-8"><title>Opening\u2026</title>' +
        '<body style="font:16px system-ui,sans-serif;color:#555;padding:40px">Opening your worksheet\u2026</body>'
      );
    }

    var href = a.getAttribute("href");
    fetchSignedUrl(key).then(function (url) {
      if (win) win.location.replace(url);
      else window.location.href = url;   // popup blocked — fall back to this tab
    }).catch(function (err) {
      if (REPO_COPIES_PRESENT) {         // the file is still in the repo — just open it
        if (win) win.location.replace(href);
        else window.location.href = href;
        return;
      }
      if (win) win.close();
      toast(err && err.message ? err.message : "Couldn't open that file.");
    });
  }, true);  // capture, so this runs before the app's own navigation handler

  function fetchSignedUrl(key) {
    var A = auth();
    return Promise.resolve(A.jwt ? A.jwt() : null).then(function (jwt) {
      var headers = { "Content-Type": "application/json" };
      if (jwt) headers.Authorization = "Bearer " + jwt;
      return fetch(FN_URL, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({ path: key, token: A.kidToken ? A.kidToken() : null })
      });
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (b) {
        if (!r.ok || !b.url) {
          throw new Error(b.error || "Couldn't open that file.");
        }
        return b.url;
      });
    });
  }

  window.FM_FILES = { toKey: toKey, isGated: isGated, gatedPrefixes: GATED_PREFIXES };
})();
