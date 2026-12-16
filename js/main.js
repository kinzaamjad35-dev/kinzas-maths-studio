const NAV = [["home", "🏠", "Home"], ["sep", "Teach"], ["papers", "📄", "Past paper questions"], ["originals", "📝", "Original mock papers"], ["explain", "🧠", "Explain a topic"], ["solve", "✅", "Solve a question"], ["practice", "✏️", "Practice questions"], ["notes", "🎬", "Notes → slides"], ["insights", "🔍", "Examiner reports"], ["tips", "💡", "Teaching tips"], ["sep", "Plan"], ["topicplan", "🗺️", "Plan one topic"], ["planner", "📅", "Plan the course"], ["calendar", "🗓️", "My timetable"], ["sep", "Tools"], ["calc", "🧮", "Calculator"], ["settings", "⚙️", "Settings"]];
let pendingScreen = null; // a screen picked from the sidebar while the data was still loading
function go(id) {
  if (!S.data) {
    // the sidebar is usable before the content has loaded: wait for it instead of rendering a screen without data
    pendingScreen = id;
    S.screen = id;
    const m = $("#main");
    m.innerHTML = "";
    $$("#nav button").forEach((b) => b.classList.toggle("active", b.dataset.go === id));
    m.append(h("div", { class: "loading" }, h("span", { class: "spinner" }), "Loading…"));
    return;
  }
  S.screen = id;
  const m = $("#main");
  m.innerHTML = "";
  m.scrollTop = 0;
  $$("#nav button").forEach((b) => b.classList.toggle("active", b.dataset.go === id));
  try {
    (SCREENS[id] || SCREENS.home)(m);
  } catch (e) {
    console.error(e);
    m.append(h("div", { class: "err" }, "Sorry, something went wrong on this screen: " + e.message));
  }
}
function updateAIStatus() {
  const el = $("#ai-status");
  const s = S.store.settings || {};
  if (aiLocked()) {
    el.textContent = "AI: locked";
    el.className = "pill locked";
    el.style.cursor = "pointer";
    el.onclick = () => go("settings");
    return;
  }
  const ok = aiReady();
  el.textContent = ok ? "AI: " + ((s.provider || "gemini") === "gemini" ? "Gemini" : "Grok") + " ✓" : "AI: no key";
  el.className = "pill " + (ok ? "ok" : "bad");
  el.style.cursor = "pointer";
  el.onclick = () => go("settings");
}
function showAccessScreen() {
  document.body.classList.add("app-locked");
  if (typeof Account !== "undefined" && Account.enabled) return Account.showGate();
  const codeIn = h("input", { type: "text", id: "access-code", placeholder: "Access code", autocomplete: "off", autocapitalize: "characters", spellcheck: "false", "aria-label": "Access code" });
  const msg = h("div", { class: "gate-msg", role: "alert" });
  const btn = h("button", { class: "btn big", type: "submit" }, "Unlock");
  const form = h("form", { class: "gate-form", onsubmit: async (e) => {
    e.preventDefault();
    if (!codeIn.value.trim()) {
      msg.textContent = "Please type your access code.";
      codeIn.focus();
      return;
    }
    btn.disabled = true;
    const r = await Access.tryCode(codeIn.value);
    btn.disabled = false;
    if (r) {
      gate.remove();
      document.body.classList.remove("app-locked");
      startApp();
    } else {
      msg.textContent = "That code didn't work. Please check it and try again.";
      codeIn.select();
    }
  } }, codeIn, btn);
  const gate = h("div", { id: "access-gate" }, h(
    "div",
    { class: "gate-card" },
    h("div", { class: "logo gate-logo" }, BRAND.mark),
    h("div", { class: "gate-brand" }, BRAND.name),
    h("h1", {}, "Enter your access code"),
    h("p", { class: "sub" }, "This app is for students with access. Type the code you were given to continue."),
    form,
    msg,
    h("p", { class: "muted small gate-foot" }, "Don't have a code? Ask your tutor. · AQA GCSE Mathematics 8300")
  ));
  document.body.append(gate);
  setTimeout(() => codeIn.focus(), 50);
  window.__gateShown = true;
}
async function startApp() {
  document.body.classList.remove("app-locked");
  const nav = $("#nav");
  for (const it of NAV) {
    if (it[0] === "sep") {
      nav.append(h("div", { class: "sep" }, it[1]));
      continue;
    }
    nav.append(h("button", { "data-go": it[0], onclick: () => go(it[0]) }, h("span", { class: "ico" }, it[1]), it[2]));
  }
  $(".brand").addEventListener("click", () => go("home"));
  if (typeof Account !== "undefined" && Account.enabled) Account.decorateNav(nav);
  if (!Access.appUnlocked()) return;
  const [d, st] = await Promise.all([api.loadData(), api.storeGet()]);
  S.store = st || {};
  initData(d);
  updateAIStatus();
  if (typeof Account !== "undefined" && Account.enabled) Account.afterStart();
  go(pendingScreen || "home");
  pendingScreen = null;
  walkthrough(false);
  window.__ready = true;
}
// Re-check the device's code against codes.json when the tab comes back into view or the internet returns.
async function recheckAccess() {
  if (typeof Account !== "undefined" && Account.signedIn) return Account.recheck();
  const { before, after, roleBefore, roleAfter } = await Access.recheck();
  if (roleBefore !== roleAfter) {
    location.reload();
    return;
  }
  if (before === after) return;
  if (!after || (before === "full" && after === "app")) {
    location.reload();
    return;
  }
  updateAIStatus();
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") recheckAccess();
});
window.addEventListener("online", () => recheckAccess());
(async function boot() {
  if (typeof Account !== "undefined") await Account.init(); // accounts site only; a no-op where there is no /api
  await Access.init();
  if (typeof Account !== "undefined") Account.applyToAccess();
  if (Access.appUnlocked()) startApp();
  else showAccessScreen();
})();
