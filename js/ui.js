// Presentation layer (look only, no app logic):
//  1. Icons: every emoji the app writes into its interface is drawn as a Lucide line icon (see icons.css).
//     The emoji character itself stays in the page text (screen readers skip it; copy/paste and tests still see it),
//     it is just wrapped in <span class="emo" data-i="…"> and painted as an icon. Exam content is never touched.
//  2. Phone/tablet: the sidebar becomes a drawer opened from the top bar's menu button.
//  3. Sidebar account area: adds an avatar initial and a plan badge next to the email.
(function () {
  "use strict";
  // emoji (without the U+FE0F variation selector) -> icon name in icons.css
  const ICONS = {
    "✅": "circle-check", "✨": "sparkles", "🔒": "lock", "⚠": "triangle-alert", "💡": "lightbulb", "⬇": "download", "✏": "pencil",
    "🪜": "list-ordered", "🔓": "lock-open", "⭐": "star", "🌟": "star", "✓": "check", "📅": "calendar", "🗓": "calendar-days", "🧠": "brain",
    "📝": "clipboard-list", "📄": "file-text", "🔥": "flame", "🔍": "search", "🔎": "search", "🎯": "target", "🔑": "key-round",
    "📊": "chart-column", "👥": "users", "🎬": "clapperboard", "🧮": "calculator", "🧩": "puzzle", "🔄": "refresh-cw", "📖": "book-open",
    "📕": "book-marked", "❌": "circle-x", "🛠": "wrench", "🗺": "map", "📸": "camera", "📷": "camera", "📚": "library", "💾": "save",
    "➕": "plus", "＋": "plus", "➖": "minus", "⚙": "settings", "⏱": "timer", "🚀": "rocket", "🖥": "monitor", "🔬": "microscope",
    "📦": "package", "📤": "upload", "📋": "clipboard", "📁": "folder", "💼": "briefcase", "💻": "laptop", "💬": "message-square",
    "🏠": "house", "🏃": "activity", "🎭": "drama", "🎉": "party-popper", "🌐": "globe", "🌍": "earth", "✕": "x", "⛶": "maximize",
    "◀": "chevron-left", "▶": "chevron-right", "🧾": "receipt", "🧸": "smile", "🧲": "magnet", "🧬": "dna", "🧪": "flask-conical",
    "🤖": "bot", "🚪": "log-out", "🙋": "hand", "😕": "frown", "🕊": "bird", "🔗": "link", "🔁": "repeat", "📴": "wifi-off",
    "📜": "scroll-text", "📘": "book", "📈": "trending-up", "💳": "credit-card", "👪": "users-round", "👎": "thumbs-down",
    "👍": "thumbs-up", "👀": "eye", "🏷": "tag", "🏛": "landmark", "🎲": "dices", "🎨": "palette", "🍳": "chef-hat",
    "🌡": "thermometer", "🃏": "layers", "⬆": "arrow-up", "❓": "circle-help", "✝": "cross", "✍": "pen-line", "✉": "mail",
    "⚗": "flask-round", "↻": "rotate-cw", "👋": "hand",
  };
  // heatmap legend squares become small RAG swatches
  const SWATCH = { "🟥": "red", "🟧": "amber", "🟩": "green", "⬜": "grey" };
  const keys = Object.keys(ICONS).concat(Object.keys(SWATCH)).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  // regional-indicator pairs (flags) are hidden: the subject name beside them already says the language
  const RE = new RegExp("([\\u{1F1E6}-\\u{1F1FF}]{2})|(" + keys.join("|") + ")\\uFE0F?", "gu");
  // never restyle exam content, maths, slides, code or form controls
  const SKIP = "script,style,textarea,option,optgroup,select,title,svg,math,pre,code,[contenteditable],.emo,.katex,.deck,.deck-print,.web-present," +
    ".qtext,.qbody,.model,.mst,.srcview,.answer,.examiner,.thread,.steps,.urdu,.opanel>:not(.opanel-h),.hint-step>div,.mock-q>div:not(.muted),.flash-card>div,iframe";
  const label = (name) => name.replace(/-/g, " ");

  function wrapText(node) {
    const text = node.nodeValue;
    if (!text || !RE.test(text)) return;
    RE.lastIndex = 0;
    const parent = node.parentElement;
    if (!parent || parent.closest(SKIP)) return;
    const onlyIcon = !text.replace(RE, "").trim() && !(parent.textContent || "").replace(RE, "").trim();
    RE.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m;
    while ((m = RE.exec(text))) {
      if (m.index > last) frag.append(text.slice(last, m.index));
      const s = document.createElement("span");
      s.textContent = m[0];
      if (m[1]) s.className = "emo emo-flag";
      else {
        const base = m[2];
        if (SWATCH[base]) { s.className = "emo emo-swatch"; s.dataset.rag = SWATCH[base]; }
        else { s.className = "emo" + (base === "👋" ? " emo-wave" : ""); s.dataset.i = ICONS[base]; }
      }
      // decorative next to words; an icon on its own keeps an accessible name unless its control already has one
      const ctl = parent.closest("button,a,[role=button]");
      if (onlyIcon && s.dataset.i && !(ctl && (ctl.getAttribute("aria-label") || ctl.getAttribute("title")))) { s.setAttribute("role", "img"); s.setAttribute("aria-label", label(s.dataset.i)); }
      else s.setAttribute("aria-hidden", "true");
      frag.append(s);
      last = m.index + m[0].length;
    }
    RE.lastIndex = 0;
    if (last < text.length) frag.append(text.slice(last));
    node.replaceWith(frag);
  }
  function iconize(root) {
    if (!root) return;
    if (root.nodeType === 3) return wrapText(root);
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (/[←-⯿＋\u{1F000}-\u{1FAFF}]/u.test(n.nodeValue) ? 1 : 3) });
    const todo = [];
    while (w.nextNode()) todo.push(w.currentNode);
    todo.forEach(wrapText);
  }

  // ---- sidebar account area: avatar + plan badge ----
  function decorateAccount(foot) {
    if (!foot || foot.dataset.ui) return;
    foot.dataset.ui = "1";
    const em = foot.querySelector(".muted[title]");
    const email = em ? em.getAttribute("title") || em.textContent : "";
    const av = document.createElement("span");
    av.className = "acct-avatar";
    av.setAttribute("aria-hidden", "true");
    av.textContent = (email.trim()[0] || "?").toUpperCase();
    const who = document.createElement("span");
    who.className = "acct-who";
    if (em) { em.classList.add("acct-email"); em.replaceWith(who); who.append(em); }
    let plan = "";
    try { const e = window.Account && Account.me && Account.me.ent; if (e) plan = e.role === "tutor" ? "Tutor" : (e.planName || "") + (e.ai ? " + AI" : ""); } catch (x) {}
    if (plan) { const b = document.createElement("span"); b.className = "plan-badge"; b.textContent = plan; who.append(b); }
    foot.prepend(av);
    const out = foot.querySelector("#acct-signout");
    if (out && !out.querySelector(".ic")) { const i = document.createElement("span"); i.className = "ic"; i.dataset.i = "log-out"; i.setAttribute("aria-hidden", "true"); out.prepend(i); }
  }

  // ---- drawer (narrow screens) ----
  const mq = window.matchMedia("(max-width: 960px)");
  let lastFocus = null;
  function setDrawer(open) {
    const sb = document.getElementById("sidebar"), btn = document.getElementById("menu-btn");
    if (!sb || !btn) return;
    const isOpen = document.body.classList.contains("nav-open");
    if (open === isOpen) return;
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      lastFocus = document.activeElement;
      const first = sb.querySelector("#nav button.active") || sb.querySelector("#nav button");
      if (first) setTimeout(() => first.focus({ preventScroll: true }), 30);
    } else if (lastFocus && mq.matches) {
      try { (lastFocus === document.body ? btn : lastFocus).focus({ preventScroll: true }); } catch (e) {}
    }
  }
  function setupDrawer() {
    const btn = document.getElementById("menu-btn"), scrim = document.getElementById("scrim"), sb = document.getElementById("sidebar");
    if (!btn || !sb) return;
    btn.addEventListener("click", () => setDrawer(!document.body.classList.contains("nav-open")));
    if (scrim) scrim.addEventListener("click", () => setDrawer(false));
    // the sidebar brand is a div with a click handler: let Enter/Space open Home too
    const sbBrand = document.querySelector(".brand");
    if (sbBrand) sbBrand.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sbBrand.click(); } });
    const brand = document.querySelector(".topbar-brand");
    if (brand) brand.addEventListener("click", () => { const b = document.querySelector(".brand"); if (b) b.click(); });
    // choosing a screen closes the drawer
    sb.addEventListener("click", (e) => { if (mq.matches && e.target.closest("#nav button, .brand, #acct-signout, #ai-status")) setDrawer(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) { setDrawer(false); return; }
      // keep keyboard focus inside the open drawer
      if (e.key === "Tab" && document.body.classList.contains("nav-open") && mq.matches) {
        const f = [btn, ...sb.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")].filter((x) => x.offsetParent !== null || x === btn);
        if (!f.length) return;
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    const onMq = () => { if (!mq.matches) setDrawer(false); };
    if (mq.addEventListener) mq.addEventListener("change", onMq); else if (mq.addListener) mq.addListener(onMq);
  }

  function boot() {
    iconize(document.body);
    new MutationObserver((list) => {
      for (const r of list) {
        if (r.type === "characterData") { if (r.target.parentElement && !r.target.parentElement.closest(".emo")) wrapText(r.target); continue; }
        for (const n of r.addedNodes) {
          if (n.nodeType === 1) {
            if (n.classList.contains("acct-foot")) decorateAccount(n);
            else if (n.querySelector) { const f = n.querySelector(".acct-foot"); if (f) decorateAccount(f); }
          }
          if (n.isConnected) iconize(n);
        }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    setupDrawer();
  }
  if (document.body) boot(); else document.addEventListener("DOMContentLoaded", boot);
  window.UI = { iconize, setDrawer };
})();
