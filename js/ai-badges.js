// "AI" badges: marks the features that really call AI (checked against askAI / /api/ai / hint/ai / urdu / photo-mark).
// Look only: adds <span class="ai-badge"> next to those sidebar items, study tabs and buttons. No ids/classes/data attributes are changed.
(function () {
  "use strict";
  const NAV_AI = new Set(["explain", "solve", "practice", "notes", "tips", "study"]);
  const TAB_AI = new Set(["practice"]);
  const clean = (el) => (el.textContent || "").replace(/[^\p{L}\p{N}\p{M} ()+\-→.,?!'’…:]/gu, " ").replace(/\s+/g, " ").trim();
  // buttons/chips whose own label shows they trigger AI
  const BTN_TEXT = [
    /^Explain it$/i, /^Solve it$/i, /^Make questions$/i, /^Make slides with AI$/i, /^Get tips$/i,
    /Summarise these mistakes with AI$/i, /Detailed lesson notes \(AI\)$/i, /^Test$/, /^Ask$/, /^اردو$/,
  ];
  const BTN_IDS = new Set(["hint-ai", "photo-mark", "urdu-toggle", "admin-gemini-test"]);
  function badge() {
    const b = document.createElement("span");
    b.className = "ai-badge";
    b.title = "Uses AI";
    b.setAttribute("aria-label", "Uses AI");
    const i = document.createElement("span");
    i.className = "emo ai-badge-ico";
    i.setAttribute("data-i", "sparkles");
    i.setAttribute("aria-hidden", "true");
    b.append(i, document.createTextNode("AI"));
    return b;
  }
  const marked = (el) => el.querySelector(":scope > .ai-badge");
  function mark(el) { if (!marked(el)) el.append(badge()); }
  function scan(root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll('#nav button[data-go]').forEach((b) => { if (NAV_AI.has(b.dataset.go)) mark(b); });
    scope.querySelectorAll('#study-tabs [data-tab]').forEach((b) => { if (TAB_AI.has(b.dataset.tab)) mark(b); });
    scope.querySelectorAll("button").forEach((b) => {
      if (b.closest("#nav") || b.closest("#study-tabs") || b.classList.contains("ai-badge")) return;
      const t = clean(b);
      if (BTN_IDS.has(b.id) || BTN_TEXT.some((re) => re.test(t)) || (b.closest(".card") && /^💬 Ask a follow-up/.test(clean(b.closest(".card").querySelector("h3") || b)) && (b.classList.contains("chip") || /^Ask$/.test(t)))) mark(b);
    });
    // settings legend, once: straight under the Settings title
    const h1 = document.querySelector("#main h1");
    if (h1 && /Settings/.test(h1.textContent) && !document.querySelector("#main .ai-legend")) {
      const p = document.createElement("p");
      p.className = "ai-legend small muted";
      p.append(badge(), document.createTextNode(" Features marked AI use AI credits (or your own key for admins)."));
      h1.after(p);
    }
  }
  let queued = false;
  const later = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; scan(document); }); };
  const start = () => { scan(document); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
