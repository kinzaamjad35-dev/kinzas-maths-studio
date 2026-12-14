// Public weekly parent report (no login). The token lives in the URL fragment, so it is never sent in Referer headers or server logs of other sites.
(async function () {
  const root = document.getElementById("report");
  const el = (t, a, ...k) => { const e = document.createElement(t); for (const [x, v] of Object.entries(a || {})) e.setAttribute(x, v); for (const c of k.flat()) if (c != null) e.append(c.nodeType ? c : document.createTextNode(String(c))); return e; };
  const token = (location.hash || "").slice(1);
  try {
    const r = await fetch("api/report/" + encodeURIComponent(token), { cache: "no-store" });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "This report link is not valid.");
    root.innerHTML = "";
    const stat = (n, l) => el("div", { class: "card", style: "text-align:center;flex:1;min-width:120px" }, el("div", { style: "font-size:26px;font-weight:700" }, n), el("div", { class: "muted small" }, l));
    root.append(
      el("h1", { id: "report-name" }, "📊 " + d.first_name + "'s week"),
      el("p", { class: "muted" }, d.week.from + " to " + d.week.to + " · Kinza's Maths Studio"),
      el("div", { style: "display:flex;gap:10px;flex-wrap:wrap", id: "report-stats" }, stat(d.questions, "questions this week"), stat(d.accuracy == null ? "—" : d.accuracy + "%", "marks gained"), stat("🔥 " + d.streak, "day streak (best " + d.best_streak + ")"), stat(d.mistakes_fixed_week, "mistakes fixed")),
      el("div", { class: "card" }, el("b", {}, "Topics to work on"), d.weak_topics.length ? el("ul", { id: "report-weak" }, d.weak_topics.map((t) => el("li", {}, t.topic + " — " + t.pct + "%"))) : el("p", { class: "muted" }, "No weak topics yet.")),
      el("div", { class: "card" }, el("b", {}, "Recent mock papers"), d.mocks.length ? el("ul", { id: "report-mocks" }, d.mocks.map((m) => el("li", {}, m.paper + ": " + m.score + "/" + m.max + (m.grade ? " · " + (m.estimate ? "estimated" : "predicted") + " grade " + m.grade : "")))) : el("p", { class: "muted" }, "No mocks yet.")),
      el("div", { class: "card" }, el("b", {}, "Homework: "), d.homework.done + " handed in · " + d.homework.open + " to do · " + d.homework.overdue + " overdue"),
      el("p", { class: "muted small" }, "Predicted grades use AQA's published June 2024 grade boundaries and are a guide only. This page is read-only; the student or tutor can switch the link off at any time."));
  } catch (e) { root.innerHTML = ""; root.append(el("div", { class: "err", id: "report-error" }, e.message)); }
})();
