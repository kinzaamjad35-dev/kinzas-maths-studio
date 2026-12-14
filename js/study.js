// Wave 1 study tools (accounts site only): Topic Heatmap (RAG), Practice with the Hint Ladder + Worked Solutions,
// Smart Mistake Book (spaced review) and a Personal Study Plan. Tutors can open any student who shared with them.
const Study = (() => {
  const st = { tab: "heatmap", subject: "maths", student: "", q: null, hintLevel: 0 };
  const api = (p, body) => Account.apiJson("study/" + p, body ? { method: "POST", body } : undefined);
  const qs = (o) => Object.entries(o).filter(([, v]) => v).map(([k, v]) => k + "=" + encodeURIComponent(v)).join("&");
  const subjName = (s) => (s === "maths" ? "Maths" : (typeof Banks !== "undefined" && Banks.NAMES && Banks.NAMES[s]) || s);
  const isTutor = () => Account.me && Account.me.ent.role === "tutor";
  const RAGC = { red: "#e5484d", amber: "#f5a524", green: "#30a46c", grey: "#c9ccd6" };
  const errBox = (e) => h("div", { class: e.status === 402 ? "banner warn study-locked" : "err" }, h("div", {}, e.message), e.status === 402 ? h("button", { class: "btn line sm", onclick: () => go("plans") }, "See plans") : null);
  function subjects() {
    const me = Account.me, set = new Set(["maths"]);
    for (const s of (me && me.ent.subjects) || []) if (s === "maths" || (typeof Banks !== "undefined" && Banks.NAMES && Banks.NAMES[s])) set.add(s);
    return [...set];
  }
  async function questionsFor(subject) {
    if (subject === "maths") return Account.apiJson("content/original_questions.json");
    const pre = typeof Banks !== "undefined" && Banks.GROUP_OF[subject] ? Banks.GROUP_OF[subject] + "/" + subject + "/" : null;
    return pre ? Account.apiJson("content/" + pre + "original_questions.json") : [];
  }

  async function heatmapTab(box) {
    const hm = await api("heatmap?" + qs({ subject: st.subject, student: st.student }));
    const s = hm.summary;
    box.append(h("p", { class: "muted" }, "🟥 " + s.red + " to fix · 🟧 " + s.amber + " getting there · 🟩 " + s.green + " secure · ⬜ " + s.grey + " not tried yet"));
    box.append(h("div", { class: "heat-grid", id: "heatmap" }, hm.topics.map((t) => h("button", {
      class: "heat-cell rag-" + t.rag, "data-topic": t.topic, title: t.name + (t.pct == null ? " — not tried" : " — " + t.pct + "% over " + t.attempts + " attempts"),
      style: { background: RAGC[t.rag] }, onclick: () => { if (st.student) return; st.tab = "practice"; st.topic = t.topic; render(); },
    }, h("b", {}, t.name), h("span", {}, t.pct == null ? "—" : t.pct + "%"), t.open_mistakes ? h("small", {}, "📕 " + t.open_mistakes) : null))));
  }

  async function practiceTab(box) {
    if (st.student) return box.append(h("p", { class: "muted" }, "Practice is for the student's own account."));
    const all = await questionsFor(st.subject);
    const hm = await api("heatmap?" + qs({ subject: st.subject }));
    const rank = { red: 0, grey: 1, amber: 2, green: 3 };
    const weak = hm.topics.filter((t) => t.questions).sort((a, b) => rank[a.rag] - rank[b.rag])[0];
    const topic = st.topic || (weak && weak.topic);
    const pool = all.filter((x) => ((x.units || [])[0] || "other") === topic);
    const x = (st.q && all.find((y) => y.id === st.q)) || pool[Math.floor(Math.random() * pool.length)] || all[0];
    if (!x) return box.append(h("p", {}, "No questions available yet."));
    st.q = x.id;
    const ladder = h("div", { class: "hint-ladder", id: "hint-ladder" });
    const showHints = async (lvl) => {
      try {
        const r = await api("hint?" + qs({ subject: st.subject, q: x.id, level: lvl }));
        st.hintLevel = r.level;
        ladder.innerHTML = "";
        for (const s of r.steps) ladder.append(h("div", { class: "card hint-step", "data-level": s.level }, h("b", {}, "Step " + s.level + " · " + s.title), h("div", { style: { whiteSpace: "pre-wrap" } }, s.text), s.answer != null ? h("div", {}, h("b", {}, "Answer: "), String(s.answer)) : null));
        if (typeof renderMath === "function") renderMath(ladder);
      } catch (e) { ladder.append(errBox(e)); }
    };
    const mark = async (correct) => {
      try {
        const r = await api("attempt", { subject: st.subject, question_id: x.id, correct });
        toast(correct ? "Nice! Logged ✅" : "Logged — added to your Mistake Book 📕" + (r.mistake && r.mistake.limited ? " (book full on Free)" : ""), correct ? "ok" : "");
        st.q = null; st.hintLevel = 0; render();
      } catch (e) { box.append(errBox(e)); }
    };
    box.append(h("div", { class: "card", id: "study-q", "data-q": x.id },
      h("div", { class: "muted small" }, (x.label || "") + " · " + (x.marks || 1) + " mark" + ((x.marks || 1) > 1 ? "s" : "")),
      h("div", { style: { whiteSpace: "pre-wrap", margin: "8px 0" } }, x.text),
      h("div", { class: "row", style: { display: "flex", gap: "8px", flexWrap: "wrap" } },
        h("button", { class: "btn ghost sm", id: "hint-next", onclick: () => showHints(Math.min(3, st.hintLevel + 1)) }, "💡 Next hint"),
        h("button", { class: "btn ghost sm", id: "hint-solution", onclick: () => showHints(3) }, "📖 Worked solution"),
        h("button", { class: "btn ghost sm", id: "hint-ai", onclick: async () => { try { const r = await api("hint/ai", { subject: st.subject, question_id: x.id }); ladder.append(h("div", { class: "card hint-step", "data-level": 4 }, h("b", {}, "Step 4 · AI coach"), h("div", { html: typeof marked !== "undefined" ? marked.parse(r.text) : esc(r.text) }))); } catch (e) { ladder.append(errBox(e)); } } }, "🤖 AI coach"),
        h("button", { class: "btn ok sm", id: "mark-right", onclick: () => mark(true) }, "✅ I got it right"),
        h("button", { class: "btn bad sm", id: "mark-wrong", onclick: () => mark(false) }, "❌ I got it wrong"),
        h("button", { class: "btn line sm", onclick: () => { st.q = null; st.hintLevel = 0; render(); } }, "↻ Another")),
      ladder));
    if (typeof renderMath === "function") renderMath(box);
  }

  async function mistakesTab(box) {
    const r = await api("mistakes?" + qs({ subject: st.subject, student: st.student }));
    box.append(h("p", { class: "muted", id: "mistake-summary" }, r.open + " open · " + r.due + " due for review"));
    const list = h("div", { id: "mistake-list" });
    for (const m of r.mistakes) list.append(h("div", { class: "card mistake " + m.status, "data-id": m.id },
      h("b", {}, m.question_id), " · ", m.topic, " · ", h("span", { class: "muted" }, m.reason + " · box " + Math.min(m.box, 5) + (m.status === "fixed" ? " · fixed ✅" : " · next " + new Date(m.next_review).toLocaleDateString())),
      m.note ? h("div", { class: "small" }, m.note) : null,
      !st.student && m.status === "open" ? h("div", { class: "row", style: { display: "flex", gap: "6px", marginTop: "6px" } },
        h("button", { class: "btn ok sm review-ok", onclick: async () => { await api("mistakes/" + m.id, { got_it: true }); render(); } }, "Got it now"),
        h("button", { class: "btn line sm review-again", onclick: async () => { await api("mistakes/" + m.id, { got_it: false }); render(); } }, "Still wrong"),
        h("button", { class: "btn line sm", onclick: () => { st.tab = "practice"; st.q = m.question_id; render(); } }, "Try again")) : null));
    if (!r.mistakes.length) list.append(h("p", { class: "muted" }, "No mistakes logged yet. Wrong answers in Practice land here automatically."));
    box.append(list);
  }

  async function planTab(box) {
    const cur = await api("plan?" + qs({ student: st.student }));
    const exam = h("input", { type: "date", id: "plan-exam", value: (cur.plan && cur.plan.exam_date) || "" });
    const hrs = h("input", { type: "number", id: "plan-hours", min: 1, max: 40, value: (cur.plan && cur.plan.hours_per_week) || 5, style: { width: "80px" } });
    box.append(h("div", { class: "card" }, h("label", {}, "Exam date ", exam), " ", h("label", {}, "Hours a week ", hrs), " ",
      h("button", { class: "btn sm", id: "plan-make", onclick: async () => { try { await api("plan", { exam_date: exam.value || undefined, hours_per_week: Number(hrs.value), student: st.student || undefined }); toast("Plan ready 🗓️", "ok"); render(); } catch (e) { box.append(errBox(e)); } } }, cur.plan ? "Rebuild my plan" : "Make my plan")));
    if (!cur.plan) return box.append(h("p", { class: "muted" }, "Your plan puts your red and amber topics first, with Mistake Book reviews and a timed mock before the exam."));
    const P = cur.plan;
    if (P.preview) box.append(h("div", { class: "banner info study-locked" }, h("div", {}, "Free accounts see the first week. Unlock a plan for the full schedule up to your exam."), h("button", { class: "btn line sm", onclick: () => go("plans") }, "See plans")));
    box.append(h("div", { id: "plan-weeks" }, P.weeks.map((w) => h("div", { class: "card plan-week" }, h("b", {}, "Week " + w.week + " · from " + w.starts),
      h("ul", {}, w.sessions.map((s) => h("li", { class: "plan-session " + s.kind }, (s.kind === "mock" ? "📝 " : s.kind === "mistakes" ? "📕 " : "✏️ ") + (s.subject ? subjName(s.subject) + " · " : "") + s.title + " (" + s.minutes + " min)")))))));
    box.append(h("p", { class: "muted small" }, "Made by " + P.made_by + " · " + P.subjects.map(subjName).join(", ")));
  }

  async function shareTab(box) {
    if (isTutor()) {
      const r = await api("students");
      box.append(h("p", {}, "Students who shared their progress with you appear here. Pick one above to see their heatmap, Mistake Book and plan."));
      box.append(h("ul", { id: "tutor-students" }, r.students.map((s) => h("li", {}, s.email + " · " + s.open_mistakes + " open mistakes"))));
      return;
    }
    const r = await api("tutors");
    const em = h("input", { type: "email", id: "share-email", placeholder: "tutor@email" });
    box.append(h("div", { class: "card" }, h("p", {}, "Share your heatmap, Mistake Book and plan with your tutor. They can see it and set your plan; they can't change your answers."), em, " ",
      h("button", { class: "btn sm", id: "share-go", onclick: async () => { try { await api("share", { tutor_email: em.value }); toast("Shared ✅", "ok"); render(); } catch (e) { box.append(errBox(e)); } } }, "Share")));
    box.append(h("ul", { id: "my-tutors" }, r.tutors.map((t) => h("li", {}, t.email, " ", h("button", { class: "btn line sm", onclick: async () => { await api("unshare", { tutor_email: t.email }); render(); } }, "Stop sharing")))));
  }

  let root = null;
  async function render() {
    if (!root) return;
    root.innerHTML = "";
    root.append(h("h1", {}, "🎯 My study"));
    if (isTutor()) {
      const r = await api("students").catch(() => ({ students: [] }));
      root.append(h("div", { class: "card" }, h("label", {}, "Viewing ", h("select", { id: "study-student", onchange: (e) => { st.student = e.target.value; if (st.student && st.tab === "practice") st.tab = "heatmap"; render(); } },
        h("option", { value: "" }, "my own account"), r.students.map((s) => h("option", { value: s.id, selected: st.student === s.id }, s.email))))));
    }
    root.append(h("div", { class: "chips", id: "study-subjects" }, subjects().map((s) => h("button", { class: "chip" + (s === st.subject ? " on" : ""), "data-s": s, onclick: () => { st.subject = s; st.q = null; st.topic = null; render(); } }, subjName(s)))));
    const TABS = [["heatmap", "🌡️ Topic heatmap"], ["practice", "✏️ Practice + hints"], ["mistakes", "📕 Mistake Book"], ["plan", "🗓️ Study plan"], ["share", isTutor() ? "👥 My students" : "👥 Share with tutor"]];
    root.append(h("div", { class: "chips", id: "study-tabs", style: { margin: "12px 0" } }, TABS.map(([k, t]) => h("button", { class: "chip" + (k === st.tab ? " on" : ""), "data-tab": k, onclick: () => { st.tab = k; render(); } }, t))));
    const box = h("div", { id: "study-body" });
    root.append(box);
    try { await ({ heatmap: heatmapTab, practice: practiceTab, mistakes: mistakesTab, plan: planTab, share: shareTab })[st.tab](box); }
    catch (e) { box.append(errBox(e)); }
    root.dataset.ready = "1";
  }
  if (typeof SCREENS !== "undefined") SCREENS.study = (r) => { root = r; render(); };
  return { render, st };
})();
