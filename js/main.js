const NAV = [["home", "🏠", "Home"], ["sep", "Teach"], ["papers", "📄", "Past paper questions"], ["explain", "🧠", "Explain a topic"], ["solve", "✅", "Solve a question"], ["practice", "✏️", "Practice questions"], ["notes", "🎬", "Notes → slides"], ["insights", "🔍", "Examiner reports"], ["tips", "💡", "Teaching tips"], ["sep", "Plan"], ["topicplan", "🗺️", "Plan one topic"], ["planner", "📅", "Plan the course"], ["calendar", "🗓️", "My timetable"], ["sep", "Tools"], ["calc", "🧮", "Calculator"], ["settings", "⚙️", "Settings"]];
function go(id) {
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
  const ok = aiReady();
  el.textContent = ok ? "AI: " + ((s.provider || "gemini") === "gemini" ? "Gemini" : "Grok") + " ✓" : "AI: not set up";
  el.className = "pill " + (ok ? "ok" : "bad");
  el.style.cursor = "pointer";
  el.onclick = () => go("settings");
}
(async function init() {
  const nav = $("#nav");
  for (const it of NAV) {
    if (it[0] === "sep") {
      nav.append(h("div", { class: "sep" }, it[1]));
      continue;
    }
    nav.append(h("button", { "data-go": it[0], onclick: () => go(it[0]) }, h("span", { class: "ico" }, it[1]), it[2]));
  }
  $(".brand").addEventListener("click", () => go("home"));
  const [d, st] = await Promise.all([api.loadData(), api.storeGet()]);
  S.store = st || {};
  initData(d);
  updateAIStatus();
  go("home");
  walkthrough(false);
  window.__ready = true;
})();
