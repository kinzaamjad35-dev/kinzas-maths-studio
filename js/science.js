// ===== Original GCSE science banks (Biology 8461, then Chemistry 8462 and Physics 8463) =====
// Accounts site only: each subject's original mock papers and questions come from /api/content/science/<subject>/…,
// so a student sees the full bank only when that subject is in their plan (tutors see everything); others get the free sample.
const Science = (() => {
  const NAMES = { biology: "Biology", chemistry: "Chemistry", physics: "Physics" };
  const ICON = { biology: "🧬", chemistry: "⚗️", physics: "🧲" };
  const st = { subject: null, data: {}, tab: "papers", f: { unit: "", tier: "", band: "", ext: false, paper: "" }, limit: 20 };
  let ready = null;
  async function available() {
    if (!ready) ready = Account.apiJson("catalog").then((c) => c.subjects.filter((s) => NAMES[s.id] && s.available)).catch(() => []);
    return ready;
  }
  async function load(subject) {
    if (!st.data[subject]) {
      const base = "content/science/" + subject + "/";
      const [papers, questions] = await Promise.all([Account.apiJson(base + "original_papers.json"), Account.apiJson(base + "original_questions.json")]);
      st.data[subject] = { meta: papers, papers: papers.papers || [], questions, byId: Object.fromEntries((papers.papers || []).map((p) => [p.id, p])) };
    }
    return st.data[subject];
  }
  const full = (subject) => { const e = Account.me && Account.me.ent; return !!e && (e.role === "tutor" || (e.subjects || []).includes(subject)); };
  function unlockPrompt(subject) {
    modal(h("div", { class: "unlock-modal" }, h("h2", {}, "🔒 This is part of the full plan"), h("p", {}, `Unlock ${NAMES[subject]} to open every mock paper, mark scheme and question.`),
      h("div", { class: "row" }, h("button", { class: "btn", id: "sci-unlock-go", onclick: () => { closeModal(); Account._pre = subject; go("plans"); } }, "🔓 Unlock " + NAMES[subject]), h("button", { class: "btn ghost", onclick: closeModal }, "Not now"))));
  }
  function openFile(path, page, subject) {
    const w = window.open("", "_blank");
    return Account.apiFetch("file-url?path=" + encodeURIComponent(path)).then(async (r) => {
      const j = await r.json().catch(() => ({}));
      if (r.ok) { const u = j.url + (page ? "#page=" + page : ""); if (w) w.location.href = u; else location.href = u; return; }
      if (w) w.close();
      if (j.code === "LOCKED") unlockPrompt(subject); else toast(j.error || "Could not open the file.", "bad");
    });
  }
  const html = (s) => esc(String(s == null ? "" : s)).replace(/&lt;(\/?)(b|i|br|sub|sup)\s*\/?&gt;/g, "<$1$2>");
  function msTable(q) {
    const t = h("table", { class: "t mst" }, h("tr", {}, h("th", {}, "Part"), h("th", {}, "Answer"), h("th", {}, "Mark"), h("th", {}, "Extra information")));
    for (const pt of q.parts) {
      const lab = pt.label ? "(" + pt.label + ")" : "";
      if (pt.levels) {
        const lv = h("div", {}, pt.levels.filter((l) => l.level > 0).map((l) => h("div", { class: "small", style: { margin: "4px 0" } }, h("b", {}, `Level ${l.level} (${l.min}–${l.max} marks): `), l.desc)),
          h("div", { class: "small", style: { marginTop: "6px" } }, h("b", {}, "Indicative content")), h("ul", { class: "small" }, (pt.indicative || []).map((x) => h("li", { html: html(x) }))));
        t.append(h("tr", {}, h("td", {}, lab), h("td", { colspan: 2 }, lv), h("td", { class: "muted small" }, `Levels of response — ${pt.marks} marks`)));
        continue;
      }
      for (const r of pt.markscheme) t.append(h("tr", {}, h("td", {}, lab), h("td", { html: html(r.answer) }), h("td", { class: "mk" }, String((/\d+/.exec(r.mark) || [""])[0])), h("td", { class: "muted small", html: html(r.comment || "") })));
    }
    return t;
  }
  function card(q, d, subject) {
    const p = d.byId[q.paper];
    const c = h("div", { class: "card qcard orig sci-q", "data-qid": q.id });
    const panels = {};
    const panel = (key, title, build) => { const el = h("div", { class: "opanel hidden" }); panels[key] = { el, build, built: false, title }; return el; };
    const toggle = (key) => { const pn = panels[key]; if (!pn.built) { pn.el.append(h("div", { class: "opanel-h" }, pn.title), pn.build()); pn.built = true; } pn.el.classList.toggle("hidden"); };
    const hint = panel("hint", "💡 Hint", () => h("p", { html: html(q.hint) }));
    const sol = panel("sol", "🪜 Worked explanation", () => h("ol", { class: "steps" }, q.solution.map((s) => h("li", { html: html(s) }))));
    const ms = panel("ms", "📝 Mark scheme", () => h("div", {}, msTable(q)));
    const tips = panel("tips", "⚠️ Common mistakes & tip", () => h("div", {}, h("ul", {}, (q.mistakes || []).map((m) => h("li", { html: html(m) }))), h("p", { class: "small" }, h("b", {}, "Exam tip: "), html(q.examiner || q.tip || ""))));
    c.append(h("div", { class: "qhead" },
      h("div", {}, h("span", { class: "tag orig" }, "✨ Original"), " ", h("b", {}, `Question ${q.n}`), " · ", h("span", { class: "muted" }, p ? p.label.replace(/^🔒 /, "") : ""), " ",
        h("span", { class: "tag " + q.tier[0] }, q.tier), h("span", { class: "tag y" }, q.marks + (q.marks === 1 ? " mark" : " marks")), h("span", { class: "tag g" }, "Grade " + q.grade_band),
        q.has_extended ? h("span", { class: "tag H" }, "6-mark question") : null),
      h("div", { class: "qbtns" },
        h("button", { class: "btn ghost sm", onclick: () => toggle("hint") }, "💡 Hint"), h("button", { class: "btn ghost sm", onclick: () => toggle("sol") }, "🪜 Explanation"),
        h("button", { class: "btn ghost sm sci-ms", onclick: () => toggle("ms") }, "📝 Mark scheme"), h("button", { class: "btn ghost sm", onclick: () => toggle("tips") }, "⚠️ Mistakes"),
        p && !p.locked ? h("button", { class: "btn line sm", onclick: () => openFile(p.files.QP, q.qp_page, subject) }, "Open paper") : null)));
    c.append(h("div", { class: "chips" }, (q.unit_names || []).map((u, i) => h("span", { class: "tag" }, q.units[i] + " " + u))));
    for (const im of q.images || []) c.append(h("img", { class: "qimg", src: imgSrc(im), loading: "lazy", alt: "Question " + q.n }));
    c.append(hint, sol, ms, tips);
    return c;
  }
  function papersView(root, d, subject) {
    const sets = [...new Set(d.papers.map((p) => p.set))].sort((a, b) => a - b);
    const t = h("table", { class: "t", id: "sci-papers" }, h("tr", {}, h("th", {}, "Mock set"), h("th", {}, "Paper"), h("th", {}, "Tier"), h("th", {}, "Topics"), h("th", {}, "Marks"), h("th", {}, "Question paper"), h("th", {}, "Mark scheme")));
    for (const s of sets) for (const p of d.papers.filter((x) => x.set === s).sort((a, b) => (a.paper + a.tier).localeCompare(b.paper + b.tier))) {
      const lk = !!p.locked;
      t.append(h("tr", { "data-paper": p.id }, h("td", {}, "Original Mock Set " + p.set), h("td", {}, "Paper " + p.paper), h("td", {}, h("span", { class: "tag " + p.tier[0] }, p.tier)),
        h("td", { class: "small muted" }, (p.units || []).map((u) => d.meta.units[u]).join(", ")), h("td", {}, String(p.total_marks)),
        h("td", {}, h("button", { class: "btn ghost sm", onclick: () => (lk ? unlockPrompt(subject) : openFile(p.files.QP, 0, subject)) }, lk ? "🔒 Unlock" : "Open")),
        h("td", {}, h("button", { class: "btn ghost sm", onclick: () => (lk ? unlockPrompt(subject) : openFile(p.files.MS, 0, subject)) }, lk ? "🔒 Unlock" : "Open"))));
    }
    root.append(h("div", { class: "card", style: { overflowX: "auto" } }, t));
  }
  function questionsView(root, d, subject) {
    const f = st.f;
    const sel = (id, label, opts, key) => h("label", { class: "small" }, label + " ", h("select", { id, onchange: (e) => { f[key] = e.target.value; st.limit = 20; render(); } }, opts.map(([v, t]) => { const o = h("option", { value: v }, t); if (f[key] === v) o.selected = true; return o; })));
    const units = Object.entries(d.meta.units || {});
    const bands = ["1–2", "3", "4–5", "6–7", "8–9"];
    const bar = h("div", { class: "row", style: { flexWrap: "wrap", gap: "12px", margin: "6px 0 12px" } },
      sel("sci-unit", "Topic", [["", "All topics"], ...units.map(([k, v]) => [k, k + " " + v])], "unit"),
      sel("sci-tier", "Tier", [["", "Both tiers"], ["Foundation", "Foundation"], ["Higher", "Higher"]], "tier"),
      sel("sci-band", "Grade", [["", "All grades"], ...bands.map((b) => [b, "Grade " + b])], "band"),
      h("label", { class: "small" }, (() => { const cb = h("input", { type: "checkbox", id: "sci-ext", onchange: (e) => { f.ext = e.target.checked; st.limit = 20; render(); } }); cb.checked = f.ext; return cb; })(), " 6-mark questions only"));
    const list = h("div", { id: "sci-list" });
    root.append(bar, list);
    function render() {
      list.innerHTML = "";
      const qs = d.questions.filter((q) => (!f.unit || q.units.includes(f.unit)) && (!f.tier || q.tier === f.tier) && (!f.band || q.grade_band === f.band) && (!f.ext || q.has_extended));
      list.append(h("p", { class: "muted small", id: "sci-count" }, `${qs.length} question${qs.length === 1 ? "" : "s"}` + (full(subject) ? "" : " in the free sample")));
      qs.slice(0, st.limit).forEach((q) => list.append(card(q, d, subject)));
      if (qs.length > st.limit) list.append(h("button", { class: "btn line", onclick: () => { st.limit += 20; render(); } }, "Show more"));
    }
    render();
  }
  async function screen(root) {
    const subs = await available();
    root.append(h("h1", {}, "🔬 Science"), h("p", { class: "sub" }, "Original AQA-style GCSE science mock papers — Paper 1 and Paper 2, Foundation and Higher, 100 marks each — with mark schemes, worked explanations and 6-mark questions."));
    if (!subs.length) { root.append(h("div", { class: "card" }, "Science banks are on the way.")); return; }
    if (!st.subject || !subs.some((s) => s.id === st.subject)) st.subject = subs[0].id;
    const chips = h("div", { class: "chips", id: "sci-subjects", style: { marginBottom: "12px" } }, subs.map((s) => h("button", { class: "chip" + (s.id === st.subject ? " on" : ""), "data-subject": s.id, onclick: () => { st.subject = s.id; st.f = { unit: "", tier: "", band: "", ext: false, paper: "" }; go("science"); } }, ICON[s.id] + " " + s.name + " (" + s.spec + ")")));
    root.append(chips);
    const subject = st.subject;
    const body = h("div", {}, h("p", { class: "muted" }, "Loading…"));
    root.append(body);
    let d;
    try { d = await load(subject); } catch (e) { body.innerHTML = ""; body.append(h("div", { class: "err" }, e.message)); return; }
    body.innerHTML = "";
    if (!full(subject)) body.append(h("div", { class: "banner info", id: "sci-free" }, h("div", {}, h("b", {}, "Free sample"), h("div", {}, `You're seeing the free sample: Original Mock Set 1 (all four papers). Unlock ${NAMES[subject]} for every question and mock paper.`)), h("button", { class: "btn", onclick: () => { Account._pre = subject; go("plans"); } }, "🔓 Unlock " + NAMES[subject])));
    const nP = d.papers.length, nQ = d.questions.length;
    body.append(h("div", { class: "card", style: { marginBottom: "12px" } }, h("b", {}, `${ICON[subject]} AQA GCSE ${NAMES[subject]} (${d.meta.spec_code}) · `), `${nP} mock papers · ${full(subject) ? nQ + " questions" : "sample questions"} · every question has a hint, worked explanation, mark scheme and common mistakes.`,
      h("p", { class: "muted small", style: { margin: "8px 0 0" } }, `Independent practice material written in the style of AQA GCSE ${NAMES[subject]} (${d.meta.spec_code}). Not produced or endorsed by AQA.`)));
    const tabs = h("div", { class: "chips", style: { marginBottom: "12px" } });
    const pane = h("div", {});
    const show = (t) => { st.tab = t; [...tabs.children].forEach((c) => c.classList.toggle("on", c.dataset.tab === t)); pane.innerHTML = ""; (t === "papers" ? papersView : questionsView)(pane, d, subject); };
    tabs.append(h("button", { class: "chip", "data-tab": "papers", id: "sci-tab-papers", onclick: () => show("papers") }, "📄 Mock papers"), h("button", { class: "chip", "data-tab": "questions", id: "sci-tab-questions", onclick: () => show("questions") }, "🧩 Questions by topic"));
    body.append(tabs, pane);
    show(st.tab);
  }
  function open(subject) { st.subject = subject; go("science"); }
  SCREENS.science = (root) => { screen(root).catch((e) => root.append(h("div", { class: "err" }, e.message))); };
  return { open, available, NAMES };
})();
