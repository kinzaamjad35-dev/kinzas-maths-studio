const ICS_TZ = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/London";
  } catch (e) {
    return "Europe/London";
  }
})();
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function importanceMult(u, tier, pool) {
  const t = tier === "H" ? "H" : "F";
  const avg = pool.reduce((a, x) => a + (x.examShare[t] || 0), 0) / (pool.length || 1);
  const strandW = S.data.spec.strands[u.strand].weight[t] / 100;
  const strandUnits = S.units.filter((x) => x.strand === u.strand && unitTierOk(x, tier)).length || 1;
  const specShare = strandW / strandUnits;
  const avgSpec = 1 / S.units.filter((x) => unitTierOk(x, tier)).length;
  const e = avg ? (u.examShare[t] || 0) / avg : 1;
  const sp = specShare / avgSpec;
  return Math.max(0.7, Math.min(1.4, 0.5 * e + 0.5 * sp));
}
function orderUnits(units) {
  const set = new Set(units.map((u) => u.id));
  const done = /* @__PURE__ */ new Set();
  const out = [];
  const visit = (u, stack = /* @__PURE__ */ new Set()) => {
    if (done.has(u.id) || stack.has(u.id)) return;
    stack.add(u.id);
    for (const p of u.prereq) if (set.has(p)) visit(S.unitById[p], stack);
    done.add(u.id);
    out.push(u);
  };
  units.forEach((u) => visit(u));
  return out;
}
function lessonDetail(u, step, idx, total) {
  const pq = S.allQuestions.filter((q) => (q.units || []).includes(u.id)).length;
  const last = idx === total - 1;
  return {
    starter: idx === 0 ? `Prior-knowledge check: 3 quick questions on ${u.prereq.map((p) => S.unitById[p] ? S.unitById[p].title : p).join(", ") || "basic number skills"}` : `Retrieval: 3 questions on the previous step (“${u.progression[idx - 1] || ""}”)`,
    teach: step,
    practice: last ? `Mixed exam questions — ${pq} AQA past-paper questions on this topic are in “Past paper questions”` : "Worked example → “your turn” pair, then 6–10 practice questions (build up difficulty)",
    check: last ? "End-of-topic mini quiz (10 marks) + review the examiner’s common mistakes" : "Exit ticket: 2 questions — one routine, one with a common trap",
    homework: last ? "One full past-paper question set on this topic" : "Corbettmaths/Maths Genie practice on today’s step (10 minutes)"
  };
}
function buildSessions(startISO, endISO, days, minsPerDay, skip) {
  const out = [];
  const d = /* @__PURE__ */ new Date(startISO + "T12:00:00");
  const end = /* @__PURE__ */ new Date(endISO + "T12:00:00");
  const sk = new Set(skip);
  while (d <= end && out.length < 2e3) {
    const wd = (d.getDay() + 6) % 7;
    if (days.includes(wd) && !sk.has(isoDate(d)) && minsPerDay[wd] > 0) out.push({ date: isoDate(d), mins: minsPerDay[wd], items: [] });
    d.setDate(d.getDate() + 1);
  }
  return out;
}
function makePlan({ units, tier, sessions, revisionPct }) {
  const ordered = orderUnits(units);
  const avail = sessions.reduce((a, s) => a + s.mins, 0) / 60;
  let need = ordered.map((u) => ({ u, hours: unitHours(u, tier) * importanceMult(u, tier, ordered) }));
  const totalNeed = need.reduce((a, x) => a + x.hours, 0);
  const forTeaching = avail * (1 - revisionPct / 100);
  const scale = totalNeed > forTeaching ? forTeaching / totalNeed : 1;
  need.forEach((x) => {
    x.recommended = x.hours;
    x.hours = Math.max(0.5, x.hours * scale);
  });
  const spare = Math.max(0, avail - need.reduce((a, x) => a + x.hours, 0));
  const chunks = [];
  for (const x of need) {
    const steps = x.u.progression.concat(["Mixed exam practice & mini-assessment"]);
    const per = x.hours * 60 / steps.length;
    steps.forEach((st, i) => chunks.push({ u: x.u, step: st, idx: i, total: steps.length, mins: per }));
  }
  const rev = spare > 0 ? Math.round(spare * 60) : 0;
  let si = 0, used = 0;
  for (const c of chunks) {
    let left = c.mins;
    while (left > 1 && si < sessions.length) {
      const room = sessions[si].mins - used;
      const take = Math.min(room, left);
      sessions[si].items.push({ ...c, mins: take, part: left < c.mins });
      used += take;
      left -= take;
      if (sessions[si].mins - used < 5) {
        si++;
        used = 0;
      }
    }
  }
  const revTopics = [...need].sort((a, b) => (b.u.examShare[tier] || 0) - (a.u.examShare[tier] || 0)).map((x) => x.u);
  let ri = 0;
  for (; si < sessions.length; si++) {
    const room = sessions[si].mins - used;
    if (room >= 10) sessions[si].items.push({ revision: true, mins: room, u: revTopics[ri++ % (revTopics.length || 1)] });
    used = 0;
  }
  return { need, avail, totalNeed, scale, sessions, ordered };
}
function planDayHTML(s, detailed) {
  return `<div class="daycard"><div class="d">${esc(fmtDate(s.date))} · ${s.mins} min</div>` + s.items.map((it) => it.revision ? `<div>🔁 <b>Revision / past-paper practice</b>${it.u ? " — focus: " + esc(it.u.title) : ""} (${Math.round(it.mins)} min)</div>` : `<div style="margin-top:4px"><span class="tag" style="background:${STRAND_COLORS[it.u.strand]}22;color:${STRAND_COLORS[it.u.strand]}">${esc(it.u.title)}</span> <b>Step ${it.idx + 1}/${it.total}:</b> ${esc(it.step)} <span class="muted">(${Math.round(it.mins)} min${it.part ? ", continued" : ""})</span>` + (detailed ? (() => {
    const L = lessonDetail(it.u, it.step, it.idx, it.total);
    return `<ul class="small" style="margin:4px 0 0"><li><b>Starter:</b> ${esc(L.starter)}</li><li><b>Teach:</b> ${esc(L.teach)}</li><li><b>Practise:</b> ${esc(L.practice)}</li><li><b>Check:</b> ${esc(L.check)}</li><li><b>Homework:</b> ${esc(L.homework)}</li></ul>`;
  })() : "") + `</div>`).join("") + `</div>`;
}
function planICS(sessions, title, startTime) {
  const [hh, mm] = (startTime || "17:00").split(":").map(Number);
  const ev = sessions.filter((s) => s.items.length).map((s, i) => {
    const d = s.date.replace(/-/g, "");
    const st = new Date(2e3, 0, 1, hh, mm);
    const en = new Date(st.getTime() + s.mins * 6e4);
    const f = (x) => String(x.getHours()).padStart(2, "0") + String(x.getMinutes()).padStart(2, "0") + "00";
    const desc = s.items.map((it) => it.revision ? "Revision" : `${it.u.title}: ${it.step}`).join("\\n");
    return `BEGIN:VEVENT\r
UID:nms-${d}-${i}@nimrah-maths\r
DTSTAMP:${(/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15)}Z\r
DTSTART;TZID=${ICS_TZ}:${d}T${f(st)}\r
DTEND;TZID=${ICS_TZ}:${d}T${f(en)}\r
SUMMARY:${icsEsc(title + " — " + (s.items[0].revision ? "Revision" : s.items[0].u.title))}\r
DESCRIPTION:${icsEsc(desc).replace(/\\\\n/g, "\\n")}\r
END:VEVENT`;
  });
  return `BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//Kinza's Maths Studio//EN\r
CALSCALE:GREGORIAN\r
${ev.join("\r\n")}\r
END:VCALENDAR\r
`;
}
const icsEsc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
SCREENS.topicplan = (root) => {
  root.append(h("h1", {}, "🗺️ Plan one topic"), h("p", { class: "sub" }, "Choose a topic (e.g. quadratic graphs). You get the full teaching progression, how much time it needs, and a lesson-by-lesson plan on real dates."));
  const pick = unitPicker({ value: "Quadratic graphs" });
  const tier = tierSelect("H");
  const start = h("input", { type: "date", value: isoDate(/* @__PURE__ */ new Date()) });
  const lessonMins = h("input", { type: "number", value: 60, min: 20, max: 180, style: { width: "90px" } });
  const dayBoxes = DAYS.map((d, i) => h("label", { class: "chip", style: { display: "inline-flex", gap: "4px" } }, h("input", { type: "checkbox", checked: [0, 2, 4].includes(i) }), d));
  const out = h("div", {});
  const run = () => {
    const u = pick.units()[0];
    if (!u) return toast("Choose a topic from the list.");
    if (!unitTierOk(u, tier.value)) toast("Note: this is Higher-tier content (out of the Foundation syllabus) — planning it anyway as stretch.");
    const hrs = unitHours(u, tier.value) || unitHours(u, "H");
    const mult = importanceMult(u, tier.value, S.units.filter((x) => unitTierOk(x, tier.value)));
    const total = Math.round(hrs * mult * 2) / 2;
    const days = dayBoxes.map((b, i) => b.firstChild.checked ? i : -1).filter((i) => i >= 0);
    if (!days.length) return toast("Tick at least one teaching day.");
    const mins = {};
    days.forEach((d) => mins[d] = +lessonMins.value);
    const steps = u.progression.concat(["Mixed exam practice & mini-assessment"]);
    const nLessons = Math.max(1, Math.ceil(total * 60 / +lessonMins.value));
    const end = new Date(start.value);
    end.setDate(end.getDate() + 365);
    const sessions = buildSessions(start.value, isoDate(end), days, mins, []).slice(0, nLessons);
    const plan = makePlan({ units: [u], tier: tier.value, sessions, revisionPct: 0 });
    const pq = S.allQuestions.filter((q) => (q.units || []).includes(u.id));
    const marks = pq.reduce((a, q) => a + (q.marks || 0), 0);
    const t = tier.value;
    const share = ((u.examShare[t] || 0) * 100).toFixed(1);
    out.innerHTML = "";
    const ai = h("div", {});
    const daysHtml = plan.sessions.map((s) => planDayHTML(s, true)).join("");
    const summary = h(
      "div",
      { class: "card" },
      h("h2", { style: { marginTop: 0 } }, u.title),
      h("div", {}, u.refs.map((r) => h("span", { class: "tag" }, r)), h("span", { class: "tag " + (u.tier === "H" ? "H" : "F") }, u.tier === "H" ? "Higher only" : "Both tiers")),
      h(
        "div",
        { class: "cols3", style: { marginTop: "12px" } },
        h("div", { class: "card" }, h("div", { class: "muted small" }, "Time needed"), h("div", { style: { fontSize: "26px", fontWeight: 800 } }, total + " hours"), h("div", { class: "small muted" }, `${nLessons} lessons of ${lessonMins.value} min`)),
        h("div", { class: "card" }, h("div", { class: "muted small" }, "Exam weighting (from past papers)"), h("div", { style: { fontSize: "26px", fontWeight: 800 } }, share + "%"), h("div", { class: "small muted" }, `${pq.length} past questions · ${marks} marks since 2017`)),
        h("div", { class: "card" }, h("div", { class: "muted small" }, "Strand weighting (AQA spec)"), h("div", { style: { fontSize: "26px", fontWeight: 800 } }, S.data.spec.strands[u.strand].weight[t] + "%"), h("div", { class: "small muted" }, S.data.spec.strands[u.strand].name + " · " + (t === "H" ? "Higher" : "Foundation")))
      ),
      h("h3", {}, "Before you start, students should know"),
      h("div", {}, u.prereq.length ? u.prereq.map((p) => h("span", { class: "tag" }, S.unitById[p].title)) : "No special prerequisites."),
      h("h3", {}, "Teaching progression"),
      h("ol", { class: "steps" }, steps.map((s) => h("li", {}, s))),
      h("h3", {}, "Misconceptions to watch"),
      h("ul", {}, u.misconceptions.map((m) => h("li", {}, m))),
      h(
        "div",
        { class: "row" },
        h("button", { class: "btn line", onclick: () => exportHtmlPdf("Topic plan: " + u.title, summary.innerHTML.replace(/<button[\s\S]*?<\/button>/g, "") + "<h2>Day-by-day</h2>" + daysHtml + (ai.innerHTML ? "<h2>Detailed lesson notes</h2>" + ai.innerHTML : ""), "topic-plan.pdf") }, "⬇️ Save as PDF"),
        h("button", { class: "btn line", onclick: async () => {
          const f = await api.saveFile({ defaultName: "topic-plan.ics", content: planICS(plan.sessions, u.title), filters: [{ name: "Calendar", extensions: ["ics"] }] });
          if (f) toast("Saved — double-click it to add to Apple Calendar.", "ok");
        } }, "📅 Calendar file"),
        h("button", { class: "btn ghost", onclick: () => addPlanToTimetable(plan.sessions, u.title) }, "➕ Add to My timetable"),
        h("button", { class: "btn", onclick: async () => {
          const tx = await askAI({ system: aqaSystem(), prompt: `${unitContext(u)}
Tier: ${t === "H" ? "Higher" : "Foundation"}. ${who() === "student" ? "The student will revise this in " + nLessons + " study sessions" : "The tutor will teach this in " + nLessons + " online lessons"} of ${lessonMins.value} minutes.
Progression: ${steps.join(" → ")}
Write a detailed lesson-by-lesson plan in markdown. For EACH lesson: ## Lesson n: title; objectives; starter (with 3 actual questions); explanation script with key board work; 2 worked examples (fully solved); practice questions (6, with answers, increasing difficulty); a hinge question; exit ticket; homework. Keep timings for each part.` }, ai, { loadingText: "Writing detailed lesson notes…" });
          if (tx) {
            ai.innerHTML = "";
            ai.append(h("div", { class: "card" }, md(tx)));
          }
        } }, "✨ Detailed lesson notes (AI)")
      )
    );
    out.append(summary, h("h2", {}, "Day-by-day plan"), h("div", { html: daysHtml }), ai, h("div", { class: "card" }, videoPanel(u)));
  };
  root.append(h("div", { class: "card" }, h("div", { class: "row" }, field("Topic", pick.el), field("Tier", tier), field("Start date", start), field("Lesson length (min)", lessonMins)), h("div", { style: { marginTop: "10px" } }, h("b", { class: "small" }, "Teaching days: "), ...dayBoxes), h("div", { style: { marginTop: "12px" } }, h("button", { class: "btn big", onclick: run }, "Make the plan"))), out);
};
function addPlanToTimetable(sessions, title, student, time) {
  S.store.events = S.store.events || [];
  for (const s of sessions) if (s.items.length) S.store.events.push({ id: uid(), date: s.date, start: time || "17:00", mins: s.mins, student: student || "", title: title + ": " + (s.items[0].revision ? "Revision" : s.items[0].u.title), notes: s.items.map((it) => it.revision ? "Revision" : it.step).join("; ") });
  saveStore();
  toast("Added " + sessions.length + " lessons to My timetable (default time " + (time || "17:00") + ").", "ok");
}
SCREENS.planner = (root) => {
  root.append(h("h1", {}, "📅 Plan the whole course"), h("p", { class: "sub" }, "Answer three questions: 1) which topics are still left, 2) how much time you have, 3) when you teach. You get a day-by-day plan that follows the official AQA specification and gives more time to topics that carry more marks."));
  const st = S.plannerState = S.plannerState || { tier: "H", student: "", left: null };
  const tier = tierSelect(st.tier);
  const student = h("input", { type: "text", placeholder: "Student name (optional)", value: st.student });
  const listBox = h("div", { class: "unitlist" });
  const renderList = () => {
    listBox.innerHTML = "";
    const t = tier.value;
    for (const [k, sd] of Object.entries(S.data.spec.strands)) {
      const us = S.units.filter((u) => u.strand === k && unitTierOk(u, t));
      if (!us.length) continue;
      const all = h("button", { class: "btn ghost sm", onclick: () => {
        const cbs = $$("input", grp);
        const on = cbs.some((c) => !c.checked);
        cbs.forEach((c) => c.checked = on);
      } }, "tick / untick all");
      const grp = h("div", {});
      us.forEach((u) => grp.append(h("label", {}, h("input", { type: "checkbox", value: u.id, checked: st.left ? st.left.includes(u.id) : true }), h("span", {}, u.title, " ", h("span", { class: "muted small" }, u.refs.join(", ") + " · " + unitHours(u, t) + "h")))));
      listBox.append(h("div", { class: "strandhead" }, h("span", { style: { color: STRAND_COLORS[k] } }, sd.name + ` (${sd.weight[t]}% of marks)`), all), grp);
    }
  };
  tier.addEventListener("change", renderList);
  renderList();
  const start = h("input", { type: "date", value: isoDate(/* @__PURE__ */ new Date()) });
  const nextMay = /* @__PURE__ */ new Date();
  nextMay.setMonth(4, 14);
  if (nextMay < /* @__PURE__ */ new Date()) nextMay.setFullYear(nextMay.getFullYear() + 1);
  const end = h("input", { type: "date", value: isoDate(nextMay) });
  const dayInputs = DAYS.map((d, i) => {
    const c = h("input", { type: "checkbox", checked: [0, 2, 4].includes(i) });
    const m = h("input", { type: "number", value: 60, min: 15, max: 300, style: { width: "70px" } });
    return { c, m, el: h("div", { class: "card", style: { padding: "8px 10px", margin: 0, textAlign: "center" } }, h("label", { style: { display: "flex", gap: "4px", justifyContent: "center", fontWeight: 700 } }, c, d), m, h("div", { class: "small muted" }, "minutes")) };
  });
  const time = h("input", { type: "time", value: "17:00" });
  const skip = h("input", { type: "text", class: "grow", placeholder: "Holidays to skip, e.g. 2026-12-20 to 2027-01-03, 2027-02-15" });
  const rev = h("select", {}, [0, 10, 15, 20, 25].map((v) => h("option", { value: v, selected: v === 15 }, v + "% kept for revision")));
  const out = h("div", {});
  const parseSkip = (txt) => {
    const res = [];
    for (const part of txt.split(",")) {
      const m = part.trim().match(/(\d{4}-\d{2}-\d{2})(?:\s*(?:to|-|–)\s*(\d{4}-\d{2}-\d{2}))?/);
      if (!m) continue;
      const a = new Date(m[1]), b = new Date(m[2] || m[1]);
      for (const d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) res.push(isoDate(d));
    }
    return res;
  };
  const run = () => {
    const t = tier.value;
    const left = $$("input:checked", listBox).map((c) => c.value);
    Object.assign(st, { tier: t, student: student.value, left });
    if (!left.length) return toast("Tick at least one topic that is still left.");
    const days = dayInputs.map((d, i) => d.c.checked ? i : -1).filter((i) => i >= 0);
    if (!days.length) return toast("Tick at least one teaching day.");
    const mins = {};
    dayInputs.forEach((d, i) => mins[i] = +d.m.value);
    const sessions = buildSessions(start.value, end.value, days, mins, parseSkip(skip.value));
    if (!sessions.length) return toast("No lessons fit between those dates — check the dates and days.", "bad");
    const units = left.map((id) => S.unitById[id]);
    const plan = makePlan({ units, tier: t, sessions, revisionPct: +rev.value });
    out.innerHTML = "";
    const ok = plan.totalNeed <= plan.avail * (1 - rev.value / 100);
    const covered = new Set(units.flatMap((u) => u.refs));
    const specT = S.data.spec.spec.filter((s) => t === "H" || s.tier !== "H");
    const notLeft = specT.filter((s) => !covered.has(s.ref));
    const strandRows = Object.entries(S.data.spec.strands).map(([k, sd]) => {
      const hrs = plan.need.filter((x) => x.u.strand === k).reduce((a, x) => a + x.hours, 0);
      return `<tr><td><b style="color:${STRAND_COLORS[k]}">${esc(sd.name)}</b></td><td>${sd.weight[t]}%</td><td>${hrs.toFixed(1)} h</td><td><div class="bar"><i style="width:${Math.min(100, hrs / (plan.avail || 1) * 100 * 2.5)}%;background:${STRAND_COLORS[k]}"></i></div></td></tr>`;
    }).join("");
    const topicRows = plan.need.map((x) => `<tr><td>${esc(x.u.title)}</td><td>${x.u.refs.join(", ")}</td><td>${x.recommended.toFixed(1)} h</td><td><b>${x.hours.toFixed(1)} h</b></td><td>${((x.u.examShare[t] || 0) * 100).toFixed(1)}%</td></tr>`).join("");
    const sumHtml = `<div class="${ok ? "okbox" : "err"}" style="margin-bottom:12px"><b>${ok ? "✅ This fits!" : "⚠️ Not enough time for the recommended hours."}</b> You have <b>${plan.avail.toFixed(1)} hours</b> (${sessions.length} lessons from ${esc(fmtDate(start.value))} to ${esc(fmtDate(end.value))}). The ${units.length} topics left need about <b>${plan.totalNeed.toFixed(1)} hours</b>. ${ok ? `That leaves ${(plan.avail - plan.need.reduce((a, x) => a + x.hours, 0)).toFixed(1)} hours for revision and past papers.` : `Time per topic has been reduced to ${Math.round(plan.scale * 100)}% (more important topics keep more time). Consider adding a day or longer lessons.`}</div>
      <div class="cols"><div><h3>Time by strand</h3><table class="t"><tr><th>Strand</th><th>AQA weight</th><th>Planned</th><th></th></tr>${strandRows}</table></div>
      <div><h3>Lines up with the official AQA 8300 specification</h3><p class="small">Your remaining topics cover <b>${covered.size}</b> of the ${specT.length} ${t === "H" ? "Higher" : "Foundation"} content points. ${notLeft.length ? "Points not in this plan (assumed already taught): " + notLeft.map((s) => s.ref).join(", ") : "Every content point is in this plan."}</p></div></div>
      <h3>Time per topic (weighted by exam marks)</h3><table class="t"><tr><th>Topic</th><th>Spec refs</th><th>Recommended</th><th>Planned</th><th>Share of past-paper marks</th></tr>${topicRows}</table>`;
    const daysHtml = plan.sessions.map((s) => planDayHTML(s, false)).join("");
    const title = "Course plan" + (student.value ? " — " + student.value : "");
    out.append(
      h("div", { class: "card", html: sumHtml }),
      h(
        "div",
        { class: "row", style: { margin: "10px 0" } },
        h("button", { class: "btn", onclick: () => exportHtmlPdf(title, sumHtml + "<h2>Day-by-day plan</h2>" + plan.sessions.map((s) => planDayHTML(s, true)).join(""), "course-plan.pdf") }, "⬇️ Save as PDF"),
        h("button", { class: "btn line", onclick: async () => {
          const f = await api.saveFile({ defaultName: "course-plan.ics", content: planICS(plan.sessions, student.value || "Maths", time.value), filters: [{ name: "Calendar", extensions: ["ics"] }] });
          if (f) toast("Saved. Send this file to the student — it opens in any calendar app.", "ok");
        } }, "📅 Calendar file (.ics)"),
        h("button", { class: "btn ghost", onclick: () => addPlanToTimetable(plan.sessions, "Plan", student.value, time.value) }, "➕ Add to My timetable"),
        h("button", { class: "btn ghost", onclick: () => {
          S.store.plans = S.store.plans || [];
          S.store.plans.unshift({ id: uid(), title, created: Date.now(), state: { ...st }, start: start.value, end: end.value });
          saveStore();
          toast("Plan settings saved.", "ok");
        } }, "💾 Save these settings")
      ),
      h("h2", {}, `Day-by-day plan (${plan.sessions.length} lessons)`),
      h("div", { class: "muted small", style: { marginBottom: "8px" } }, "Each topic is taught in its progression order; topics are ordered so that prerequisites come first. Lesson details (starter, practice, exit ticket, homework) are in the PDF."),
      h("div", { html: daysHtml })
    );
    out.scrollIntoView({ behavior: "smooth" });
  };
  root.append(h(
    "div",
    { class: "cols" },
    h("div", { class: "card" }, h("h3", { style: { marginTop: 0 } }, "1️⃣ Which topics are still left?"), h("div", { class: "row", style: { marginBottom: "8px" } }, field("Tier", tier), field("Student", student)), h("div", { class: "muted small", style: { marginBottom: "6px" } }, "Tick the topics this student has NOT covered yet (from the official AQA 8300 list)."), listBox),
    h(
      "div",
      {},
      h("div", { class: "card" }, h("h3", { style: { marginTop: 0 } }, "2️⃣ How much time is left?"), h("div", { class: "row" }, field("Start", start), field("Finish by (exam date)", end)), h("div", { class: "row", style: { marginTop: "10px" } }, field("Revision time", rev), field("Usual lesson time", time)), h("div", { style: { marginTop: "10px" } }, field("Days off", skip))),
      h("div", { class: "card" }, h("h3", { style: { marginTop: 0 } }, "3️⃣ When do you teach?"), h("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "6px" } }, dayInputs.map((d) => d.el))),
      h("button", { class: "btn big", style: { width: "100%", justifyContent: "center" }, onclick: run }, "📅 Make my day-by-day plan")
    )
  ), out);
};
SCREENS.calendar = (root) => {
  S.store.classes = S.store.classes || [];
  S.store.events = S.store.events || [];
  S.calWeek = S.calWeek || (() => {
    const d = /* @__PURE__ */ new Date();
    d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    return isoDate(d);
  })();
  root.append(h("h1", {}, tutorName() ? "🗓️ " + tutorName() + "'s timetable" : "🗓️ My timetable"), h("p", { class: "sub" }, "Add your regular classes once — they repeat every week. Share the timetable with students as a calendar file or a PDF."));
  const COLORS = ["#5b5bf0", "#ff6b8b", "#16b3a6", "#f59e0b", "#8a5cf6", "#0ea5e9", "#e11d48", "#334155"];
  const students = () => [...new Set(S.store.classes.map((c) => c.student).concat(S.store.events.map((e) => e.student)).filter(Boolean))];
  const head = h("div", { class: "row", style: { justifyContent: "space-between", marginBottom: "12px" } });
  const grid = h("div", {});
  const mon = () => /* @__PURE__ */ new Date(S.calWeek + "T12:00:00");
  function editClass(c, isEvent) {
    c = c || { id: null, student: "", day: 0, start: "17:00", mins: 60, topic: "", link: "", color: COLORS[S.store.classes.length % COLORS.length], date: isoDate(/* @__PURE__ */ new Date()) };
    const f = {
      student: h("input", { type: "text", value: c.student || "", list: "stu-dl" }),
      topic: h("input", { type: "text", value: c.topic || c.title || "" }),
      start: h("input", { type: "time", value: c.start }),
      mins: h("input", { type: "number", value: c.mins, style: { width: "90px" } }),
      link: h("input", { type: "text", value: c.link || "", placeholder: "Zoom / Meet / Teams link (optional)" }),
      day: h("select", {}, DAYS.map((d, i) => h("option", { value: i, selected: +c.day === i }, d))),
      date: h("input", { type: "date", value: c.date || isoDate(/* @__PURE__ */ new Date()) }),
      color: h("select", {}, COLORS.map((col) => h("option", { value: col, selected: c.color === col, style: { background: col, color: "#fff" } }, col)))
    };
    modal(h(
      "div",
      {},
      h("h2", {}, c.id ? "Edit" : isEvent ? "Add a one-off lesson" : "Add a weekly class"),
      h("datalist", { id: "stu-dl" }, students().map((s) => h("option", { value: s }))),
      h("div", { class: "row" }, field("Student / group", f.student), field("Topic / title", f.topic)),
      h("div", { class: "row", style: { marginTop: "10px" } }, isEvent ? field("Date", f.date) : field("Day", f.day), field("Start", f.start), field("Minutes", f.mins), field("Colour", f.color)),
      h("div", { style: { marginTop: "10px" } }, field("Online class link", f.link)),
      h(
        "div",
        { class: "row", style: { marginTop: "16px" } },
        h("button", { class: "btn", onclick: () => {
          const v = { ...c, student: f.student.value, topic: f.topic.value, title: f.topic.value, start: f.start.value, mins: +f.mins.value, link: f.link.value, color: f.color.value };
          if (isEvent) v.date = f.date.value;
          else v.day = +f.day.value;
          const arr = isEvent ? S.store.events : S.store.classes;
          if (!c.id) {
            v.id = uid();
            arr.push(v);
          } else Object.assign(arr.find((x) => x.id === c.id), v);
          saveStore();
          closeModal();
          draw();
        } }, "Save"),
        c.id ? h("button", { class: "btn bad", onclick: () => {
          if (isEvent) S.store.events = S.store.events.filter((x) => x.id !== c.id);
          else S.store.classes = S.store.classes.filter((x) => x.id !== c.id);
          saveStore();
          closeModal();
          draw();
        } }, "Delete") : null
      )
    ));
  }
  function weekItems() {
    const m = mon();
    const items = [];
    S.store.classes.forEach((c) => items.push({ ...c, d: +c.day, kind: "class" }));
    for (const e of S.store.events) {
      const d = /* @__PURE__ */ new Date(e.date + "T12:00:00");
      const diff = Math.round((d - m) / 864e5);
      if (diff >= 0 && diff < 7) items.push({ ...e, d: diff, kind: "event", topic: e.title });
    }
    return items;
  }
  function draw() {
    head.innerHTML = "";
    grid.innerHTML = "";
    const m = mon();
    const sun = new Date(m);
    sun.setDate(sun.getDate() + 6);
    head.append(
      h("div", { class: "row" }, h("button", { class: "btn line", onclick: () => {
        m.setDate(m.getDate() - 7);
        S.calWeek = isoDate(m);
        draw();
      } }, "◀"), h("b", { style: { fontSize: "17px" } }, m.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + " – " + sun.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })), h("button", { class: "btn line", onclick: () => {
        m.setDate(m.getDate() + 7);
        S.calWeek = isoDate(m);
        draw();
      } }, "▶"), h("button", { class: "btn line sm", onclick: () => {
        S.calWeek = null;
        go("calendar");
      } }, "This week")),
      h("div", { class: "row" }, h("button", { class: "btn", onclick: () => editClass(null, false) }, "＋ Weekly class"), h("button", { class: "btn ghost", onclick: () => editClass(null, true) }, "＋ One-off lesson"), h("button", { class: "btn ok", onclick: shareDlg }, "📤 Share with students"))
    );
    const items = weekItems();
    const hours = items.map((i) => +i.start.split(":")[0]);
    const h0 = Math.min(8, ...hours), h1 = Math.max(21, ...hours.map((x) => x + 2));
    const cal = h("div", { class: "cal" });
    cal.append(h("div", { class: "h" }, ""));
    DAYS.forEach((d, i) => {
      const dd = new Date(m);
      dd.setDate(dd.getDate() + i);
      cal.append(h("div", { class: "h" }, d + " " + dd.getDate()));
    });
    const tcol = h("div", {});
    for (let x = h0; x < h1; x++) tcol.append(h("div", { class: "slot tcol" }, String(x).padStart(2, "0") + ":00"));
    cal.append(tcol);
    for (let i = 0; i < 7; i++) {
      const col = h("div", { class: "day" });
      for (let x = h0; x < h1; x++) col.append(h("div", { class: "slot" }));
      items.filter((it) => it.d === i).forEach((it) => {
        const [hh, mm] = it.start.split(":").map(Number);
        const top = (hh - h0 + mm / 60) * 44;
        col.append(h("div", { class: "ev", style: { top: top + "px", height: Math.max(22, it.mins / 60 * 44 - 2) + "px", background: it.color || (it.kind === "event" ? "#334155" : "#5b5bf0") }, title: it.notes || "", onclick: () => editClass(it.kind === "event" ? S.store.events.find((x) => x.id === it.id) : S.store.classes.find((x) => x.id === it.id), it.kind === "event") }, h("b", {}, it.start + " " + (it.student || "")), h("div", {}, it.topic || "")));
      });
      cal.append(col);
    }
    grid.append(cal);
    if (!S.store.classes.length && !S.store.events.length) grid.append(h("div", { class: "muted", style: { marginTop: "10px" } }, "Nothing here yet — press “＋ Weekly class” to add your first class."));
  }
  function nextDateFor(day) {
    const d = /* @__PURE__ */ new Date();
    const diff = (day - (d.getDay() + 6) % 7 + 7) % 7;
    d.setDate(d.getDate() + diff);
    return isoDate(d);
  }
  function timetableICS(who) {
    const out = [];
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const BY = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
    const tm = (date, start, add) => {
      const [hh, mm] = start.split(":").map(Number);
      const t = /* @__PURE__ */ new Date(date + "T00:00:00");
      t.setHours(hh, mm + (add || 0));
      return isoDate(t).replace(/-/g, "") + "T" + String(t.getHours()).padStart(2, "0") + String(t.getMinutes()).padStart(2, "0") + "00";
    };
    for (const c of S.store.classes.filter((c2) => !who || c2.student === who)) {
      const d = nextDateFor(+c.day);
      out.push(`BEGIN:VEVENT\r
UID:${c.id}@nimrah-maths\r
DTSTAMP:${stamp}\r
DTSTART;TZID=${ICS_TZ}:${tm(d, c.start)}\r
DTEND;TZID=${ICS_TZ}:${tm(d, c.start, c.mins)}\r
RRULE:FREQ=WEEKLY;BYDAY=${BY[c.day]}\r
SUMMARY:${icsEsc((tutorName() ? "Maths with " + tutorName() : "Maths lesson") + (c.student ? " — " + c.student : "") + (c.topic ? " (" + c.topic + ")" : ""))}\r
${c.link ? "LOCATION:" + icsEsc(c.link) + "\r\nURL:" + c.link + "\r\n" : ""}DESCRIPTION:${icsEsc("AQA GCSE Maths lesson" + (c.link ? "\nJoin: " + c.link : ""))}\r
BEGIN:VALARM\r
TRIGGER:-PT30M\r
ACTION:DISPLAY\r
DESCRIPTION:Maths lesson in 30 minutes\r
END:VALARM\r
END:VEVENT`);
    }
    for (const e of S.store.events.filter((e2) => !who || e2.student === who)) out.push(`BEGIN:VEVENT\r
UID:${e.id}@nimrah-maths\r
DTSTAMP:${stamp}\r
DTSTART;TZID=${ICS_TZ}:${tm(e.date, e.start)}\r
DTEND;TZID=${ICS_TZ}:${tm(e.date, e.start, e.mins)}\r
SUMMARY:${icsEsc((e.title || "Maths lesson") + (e.student ? " — " + e.student : ""))}\r
DESCRIPTION:${icsEsc(e.notes || "")}\r
END:VEVENT`);
    return `BEGIN:VCALENDAR\r
VERSION:2.0\r
PRODID:-//Kinza's Maths Studio//EN\r
X-WR-CALNAME:${tutorName() ? icsEsc("Maths with " + tutorName()) : "Maths timetable"}\r
${out.join("\r\n")}\r
END:VCALENDAR\r
`;
  }
  function timetableText(who) {
    const cs = S.store.classes.filter((c) => !who || c.student === who).sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));
    return `📚 Maths timetable${who ? " for " + who : ""} (AQA GCSE)
` + cs.map((c) => `• ${DAYS[c.day]} ${c.start} (${c.mins} min)${who ? "" : " — " + (c.student || "")}${c.topic ? " · " + c.topic : ""}${c.link ? "\n  Join: " + c.link : ""}`).join("\n");
  }
  function timetableHTML(who) {
    const cs = S.store.classes.filter((c) => !who || c.student === who);
    const ev = S.store.events.filter((e) => (!who || e.student === who) && e.date >= isoDate(/* @__PURE__ */ new Date())).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start)).slice(0, 60);
    return `<h2>Weekly classes${who ? " — " + esc(who) : ""}</h2><table class="t"><tr>${DAYS.map((d) => `<th>${d}</th>`).join("")}</tr><tr>${DAYS.map((d, i) => `<td>${cs.filter((c) => +c.day === i).sort((a, b) => a.start.localeCompare(b.start)).map((c) => `<div class="daycard" style="border-left:5px solid ${c.color}"><b>${c.start}</b> · ${c.mins} min<br>${esc(c.student || "")}<br><span class="muted">${esc(c.topic || "")}</span></div>`).join("")}</td>`).join("")}</tr></table>${ev.length ? `<h2>Upcoming lessons</h2><table class="t"><tr><th>Date</th><th>Time</th><th>Student</th><th>Lesson</th></tr>${ev.map((e) => `<tr><td>${esc(fmtDate(e.date))}</td><td>${e.start}</td><td>${esc(e.student || "")}</td><td>${esc(e.title || "")}</td></tr>`).join("")}</table>` : ""}`;
  }
  function shareDlg() {
    const who = h("select", {}, h("option", { value: "" }, "Everyone (full timetable)"), students().map((s) => h("option", { value: s }, s)));
    const prev = h("pre", { style: { whiteSpace: "pre-wrap", background: "#f6f7fb", padding: "12px", borderRadius: "10px", fontFamily: "inherit" } });
    const upd = () => prev.textContent = timetableText(who.value);
    who.addEventListener("change", upd);
    upd();
    modal(h(
      "div",
      {},
      h("h2", {}, "📤 Share the timetable"),
      field("Who is it for?", who),
      h("p", { class: "muted" }, "Choose how to send it:"),
      h(
        "div",
        { class: "row" },
        h("button", { class: "btn", onclick: async () => {
          const f = await api.saveFile({ defaultName: "maths-timetable" + (who.value ? "-" + who.value.replace(/\W+/g, "-") : "") + ".ics", content: timetableICS(who.value), filters: [{ name: "Calendar", extensions: ["ics"] }] });
          if (f) {
            toast("Saved. Attach this file in WhatsApp/email — it adds the lessons to their phone calendar.", "ok");
            api.showFile(f);
          }
        } }, "📅 Calendar file (.ics)"),
        h("button", { class: "btn line", onclick: () => exportHtmlPdf("Maths timetable" + (who.value ? " — " + who.value : ""), timetableHTML(who.value), "timetable.pdf", true) }, "🧾 PDF"),
        h("button", { class: "btn line", onclick: () => {
          navigator.clipboard.writeText(prev.textContent);
          toast("Copied — paste it into WhatsApp or email.", "ok");
        } }, "📋 Copy as text"),
        h("button", { class: "btn line", onclick: () => api.openUrl("mailto:?subject=" + encodeURIComponent("Maths timetable") + "&body=" + encodeURIComponent(prev.textContent)) }, "✉️ Email")
      ),
      h("h3", {}, "Preview"),
      prev
    ));
  }
  root.append(head, grid);
  draw();
};
SCREENS.calc = (root) => {
  root.append(h("h1", {}, "🧮 Calculator"), h("p", { class: "sub" }, "Type with the keyboard or click the keys. Press Enter or = to work it out. Works offline."));
  const st = S.calcState = S.calcState || { deg: true, ans: 0, hist: [], mode: "dec" };
  const expr = h("input", { type: "text", class: "expr", style: { width: "100%", border: 0, background: "transparent", fontSize: "18px", fontFamily: "inherit", outline: "none" }, placeholder: "e.g. 3/4 + 2/5   or   sin(30)   or   2.4e5 × 3" });
  const res = h("div", { class: "res" }, "0");
  const hist = h("div", {});
  const degB = h("button", { class: "chip on" }, "DEG");
  const radB = h("button", { class: "chip" }, "RAD");
  const fmtB = h("button", { class: "chip" }, "Answer as: decimal");
  const setDeg = (v) => {
    st.deg = v;
    degB.classList.toggle("on", v);
    radB.classList.toggle("on", !v);
  };
  degB.onclick = () => setDeg(true);
  radB.onclick = () => setDeg(false);
  setDeg(st.deg);
  const modes = ["dec", "frac", "sf"];
  const modeName = { dec: "decimal", frac: "fraction", sf: "standard form" };
  fmtB.onclick = () => {
    st.mode = modes[(modes.indexOf(st.mode) + 1) % 3];
    fmtB.textContent = "Answer as: " + modeName[st.mode];
    show(st.last);
  };
  fmtB.textContent = "Answer as: " + modeName[st.mode];
  const toRad = (x) => st.deg ? x * Math.PI / 180 : x, fromRad = (x) => st.deg ? x * 180 / Math.PI : x;
  const clean = (x) => Math.abs(x) < 1e-12 ? 0 : x;
  const scope = () => ({ sin: (x) => clean(Math.sin(toRad(x))), cos: (x) => clean(Math.cos(toRad(x))), tan: (x) => {
    const v = Math.tan(toRad(x));
    return Math.abs(v) > 1e15 ? NaN : clean(v);
  }, asin: (x) => fromRad(Math.asin(x)), acos: (x) => fromRad(Math.acos(x)), atan: (x) => fromRad(Math.atan(x)), Ans: st.ans, ans: st.ans });
  function show(v) {
    if (v === void 0) return;
    let s;
    if (typeof v === "number" || v && v.isBigNumber) {
      const n = +v;
      if (st.mode === "frac") {
        try {
          const f0 = math.fraction(n), f = { n: Number(f0.n), d: Number(f0.d), s: Number(f0.s) };
          s = Math.abs(f.d) <= 1e5 && Math.abs(n - f.s * f.n / f.d) < 1e-9 ? f.d === 1 ? String(f.s * f.n) : (f.s < 0 ? "−" : "") + (f.n > f.d ? `${f.n}/${f.d}  (= ${Math.floor(f.n / f.d)} ${f.n % f.d}/${f.d})` : `${f.n}/${f.d}`) : math.format(n, { precision: 10 });
        } catch (e) {
          s = String(n);
        }
      } else if (st.mode === "sf") {
        s = n === 0 ? "0" : n.toExponential(6).replace(/\.?0+e/, "e").replace(/e\+?(-?\d+)/, (m, p) => " × 10^" + p);
      } else s = math.format(n, { precision: 12, lowerExp: -9, upperExp: 12 }).replace(/e\+?(-?\d+)/, (m, p) => " × 10^" + p);
    } else s = math.format(v, { precision: 12 });
    res.textContent = s;
  }
  function calc() {
    let e = expr.value.trim();
    if (!e) return;
    const src = e.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/√\(/g, "sqrt(").replace(/∛\(/g, "cbrt(").replace(/²/g, "^2").replace(/³/g, "^3").replace(/(\d)\s*x\s*10\^/gi, "$1*10^");
    try {
      const v = math.evaluate(src, scope());
      st.ans = +v;
      st.last = v;
      show(v);
      st.hist.unshift({ e, r: res.textContent });
      st.hist = st.hist.slice(0, 20);
      drawHist();
    } catch (err) {
      res.textContent = "Syntax error — check brackets";
    }
  }
  function drawHist() {
    hist.innerHTML = "";
    st.hist.forEach((x) => hist.append(h("div", { class: "vid", style: { justifyContent: "space-between" }, onclick: () => {
      expr.value = x.e;
      expr.focus();
    } }, h("span", {}, x.e), h("b", {}, "= " + x.r))));
  }
  const ins = (t) => {
    const p = expr.selectionStart ?? expr.value.length;
    expr.value = expr.value.slice(0, p) + t + expr.value.slice(expr.selectionEnd ?? p);
    expr.focus();
    const np = p + t.length - (t.endsWith("()") ? 1 : 0);
    expr.setSelectionRange(np, np);
  };
  const K = (label, act, cls) => h("button", { class: cls || "", onclick: () => typeof act === "function" ? act() : ins(act) }, label);
  const keys = h(
    "div",
    { class: "keys" },
    K("sin", "sin("),
    K("cos", "cos("),
    K("tan", "tan("),
    K("sin⁻¹", "asin("),
    K("cos⁻¹", "acos("),
    K("tan⁻¹", "atan("),
    K("x²", "^2"),
    K("x³", "^3"),
    K("xʸ", "^"),
    K("√", "sqrt("),
    K("∛", "cbrt("),
    K("ʸ√x", "nthRoot(x, y)"),
    K("(", "("),
    K(")", ")"),
    K("π", "pi"),
    K("e", "e"),
    K("x⁻¹", "^(-1)"),
    K("n!", "!"),
    K("7", "7", "n"),
    K("8", "8", "n"),
    K("9", "9", "n"),
    K("DEL", () => {
      expr.value = expr.value.slice(0, -1);
      expr.focus();
    }, "cl"),
    K("AC", () => {
      expr.value = "";
      res.textContent = "0";
      expr.focus();
    }, "cl"),
    K("a b/c", "/", "op"),
    K("4", "4", "n"),
    K("5", "5", "n"),
    K("6", "6", "n"),
    K("×", "×", "op"),
    K("÷", "÷", "op"),
    K("%", "/100", "op"),
    K("1", "1", "n"),
    K("2", "2", "n"),
    K("3", "3", "n"),
    K("+", "+", "op"),
    K("−", "-", "op"),
    K("×10ˣ", "*10^", "op"),
    K("0", "0", "n"),
    K(".", ".", "n"),
    K("Ans", "Ans", "n"),
    K("S⇔D", () => fmtB.click(), "op"),
    K("=", calc, "eq"),
    K("", () => {
    }, "")
  );
  expr.addEventListener("keydown", (e) => {
    if (e.key === "Enter") calc();
  });
  root.append(h(
    "div",
    { class: "row", style: { alignItems: "flex-start", gap: "24px" } },
    h("div", { class: "calc" }, h("div", { class: "modes" }, degB, radB, fmtB), h("div", { class: "disp" }, expr, res), keys),
    h(
      "div",
      { class: "card grow", style: { maxWidth: "420px" } },
      h("h3", { style: { marginTop: 0 } }, "History"),
      h("div", { class: "muted small" }, "Click a line to use it again."),
      hist,
      h("h3", {}, "Handy"),
      h("ul", { class: "small" }, h("li", {}, "Fractions: type 3/4 + 1/6 then press S⇔D to see the fraction."), h("li", {}, "Standard form: 3.2*10^5 or 3.2e5."), h("li", {}, "Degrees mode is on by default (GCSE uses degrees)."), h("li", {}, "Ans = your last answer."))
    )
  ));
  drawHist();
  setTimeout(() => expr.focus(), 50);
};
SCREENS.settings = (root) => {
  const s = S.store.settings = S.store.settings || { provider: "gemini" };
  root.append(h("h1", {}, "⚙️ Settings"));
  // Your name (per device)
  const nameIn = h("input", { type: "text", class: "grow", maxlength: "40", value: tutorName(), placeholder: "e.g. your first name", autocomplete: "off" });
  const saveName = () => {
    setTutorName(nameIn.value);
    nameIn.value = tutorName();
    toast(tutorName() ? "Saved — the home screen will say “" + greetingText() + "”" : "Saved — the home screen will say “Hello 👋”", "ok");
  };
  nameIn.addEventListener("keydown", (e) => {
    if (e.key === "Enter") saveName();
  });
  root.append(
    h("h2", { style: { marginTop: "14px" } }, "Your name"),
    h("div", { class: "card" }, h("div", { class: "row" }, field("What should we call you?", nameIn), h("button", { class: "btn", onclick: saveName }, "Save name")))
  );
  // AI tools
  root.append(h("h2", {}, "AI tools"));
  if (aiLocked()) {
    const codeIn = h("input", { type: "text", class: "grow", placeholder: "Enter your unlock code", autocomplete: "off", autocapitalize: "characters", spellcheck: "false" });
    const msg = h("div", { class: "small", style: { marginTop: "8px" } });
    const unlock = async () => {
      const roleBefore = Access.role;
      const r = await Access.tryCode(codeIn.value);
      if (r === "full" && Access.role !== roleBefore) {
        location.reload();
        return;
      }
      if (r === "full") {
        toast("AI tools unlocked on this device 🎉", "ok");
        updateAIStatus();
        go("settings");
      } else {
        msg.innerHTML = "";
        msg.append(h("span", { style: { color: "var(--bad)" } }, r === "app" ? "That code unlocks the app, but not the AI tools. Ask your tutor for an AI unlock code." : "That code didn't work. Please check it and try again."));
      }
    };
    codeIn.addEventListener("keydown", (e) => {
      if (e.key === "Enter") unlock();
    });
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row", style: { alignItems: "center", gap: "12px" } }, h("div", { style: { fontSize: "30px" } }, "🔒"), h("div", {}, h("b", {}, "AI tools are locked"), h("div", { class: "muted" }, "AI tools are part of the paid plan — ask your tutor for an unlock code."))),
      h("div", { class: "row", style: { marginTop: "14px" } }, codeIn, h("button", { class: "btn", onclick: unlock }, "Unlock AI tools")),
      msg
    ));
  } else {
    const prov = h("select", {}, h("option", { value: "gemini", selected: (s.provider || "gemini") === "gemini" }, "Google Gemini"), h("option", { value: "xai", selected: s.provider === "xai" }, "xAI Grok"));
    const gKey = h("input", { type: "password", class: "grow", value: s.geminiKey || "", placeholder: "Gemini API key", autocomplete: "off" });
    const gModel = h("select", {}, ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"].map((m) => h("option", { value: m, selected: (s.geminiModel || "gemini-3.8-flash") === m }, m)));
    const xKey = h("input", { type: "password", class: "grow", value: s.xaiKey || "", placeholder: "xAI API key", autocomplete: "off" });
    const xModel = h("select", {}, ["grok-4.7", "grok-4.3"].map((m) => h("option", { value: m, selected: (s.xaiModel || "grok-4.7") === m }, m)));
    const out = h("div", { style: { marginTop: "10px" } });
    const save = async () => {
      Object.assign(s, { provider: prov.value, geminiKey: gKey.value.trim(), geminiModel: gModel.value, xaiKey: xKey.value.trim(), xaiModel: xModel.value });
      await saveStore();
      updateAIStatus();
      toast("Saved", "ok");
    };
    const test = async () => {
      await save();
      out.innerHTML = "";
      const t = await askAI({ prompt: "Reply with exactly: The AI is working. Then give one fun fact about circles in one short sentence.", maxTokens: 200 }, out, { loadingText: "Testing the connection…" });
      if (t) {
        out.innerHTML = "";
        out.append(h("div", { class: "okbox" }, "🎉 It works! ", t));
      }
    };
    const gBox = h("div", { class: "row", style: { marginTop: "10px" } }, field("Gemini API key", gKey), field("Model", gModel));
    const xBox = h("div", { class: "row", style: { marginTop: "10px" } }, field("xAI API key", xKey), field("Model", xModel));
    const showP = () => {
      gBox.classList.toggle("hidden", prov.value !== "gemini");
      xBox.classList.toggle("hidden", prov.value !== "xai");
    };
    prov.addEventListener("change", showP);
    showP();
    root.append(h(
      "div",
      { class: "card" },
      h("div", { class: "row", style: { alignItems: "center", gap: "12px", marginBottom: "10px" } }, h("div", { style: { fontSize: "30px" } }, "🔓"), h("b", {}, "AI tools are unlocked on this device")),
      h("div", { class: "row" }, field("AI provider", prov)),
      gBox,
      xBox,
      h("div", { class: "row", style: { marginTop: "12px" } }, h("button", { class: "btn", onclick: save }, "💾 Save"), h("button", { class: "btn line", onclick: test }, "Test")),
      out
    ));
  }
  // Access on this device
  root.append(
    h("h2", {}, "Access on this device"),
    h("div", { class: "card" }, h("div", { class: "row", style: { alignItems: "center", justifyContent: "space-between" } }, h("div", {}, h("b", {}, Access.aiUnlocked() ? "✅ App unlocked · AI tools unlocked" : "✅ App unlocked · 🔒 AI tools locked")), h("button", { class: "btn line sm", onclick: () => {
      if (confirm("Lock this device? You will need an access code to open the app again.")) {
        Access.lockDevice();
        location.reload();
      }
    } }, "🔒 Lock this device")))
  );
  root.append(
    h("h2", {}, "Your data"),
    h(
      "div",
      { class: "card" },
      h("p", { class: "muted" }, "Your timetable, plans and slides are saved automatically in this browser on this Mac (not online, not shared). If you clear Safari/Chrome website data they are deleted, so make a backup file now and then. Using a different browser or computer starts empty — restore a backup there."),
      h(
        "div",
        { class: "row" },
        h("button", { class: "btn line", onclick: async () => {
          const copy = JSON.parse(JSON.stringify(S.store));
          if (copy.settings) {
            delete copy.settings.geminiKey;
            delete copy.settings.xaiKey;
          }
          const f = await api.saveFile({ defaultName: "maths-studio-backup.json", content: JSON.stringify(copy, null, 1), filters: [{ name: "Backup", extensions: ["json"] }] });
          if (f) toast("Backup saved (AI keys are not included).", "ok");
        } }, "⬇️ Back up my data"),
        h("button", { class: "btn line", onclick: async () => {
          const f = await api.pickText();
          if (!f) return;
          const d = parseJSONLoose(f.text);
          if (!d) return toast("Not a backup file", "bad");
          const keep = S.store.settings;
          S.store = d;
          S.store.settings = { ...d.settings || {}, geminiKey: keep.geminiKey, xaiKey: keep.xaiKey };
          await saveStore();
          toast("Backup restored", "ok");
          go("home");
        } }, "⬆️ Restore a backup"),
        h("button", { class: "btn ghost", onclick: () => walkthrough(true) }, "👋 Show the welcome tour again")
      )
    ),
    h("h2", {}, "About"),
    h("div", { class: "card small" }, h("p", {}, "Kinza's Maths Studio · web version 1.1 · AQA GCSE Mathematics 8300. Your AI key is stored only in this browser and is sent only to Google/xAI."), h("p", { class: "muted" }, S.edition === "student" ? "Mock papers, questions, worked solutions and mark schemes are original material © Kinza's Maths Studio, written in the style of AQA GCSE Mathematics (8300); not produced or endorsed by AQA. AI answers can occasionally be wrong — always check them." : "Past papers, mark schemes and examiner reports are © AQA and are included for private tutoring use. AQA-style mock papers are original material © Kinza's Maths Studio. AI answers can occasionally be wrong — always check before using them with students."))
  );
};
function walkthrough(force) {
  if (!force && S.store.walkDone) return;
  let step = 0;
  const nameIn = h("input", { type: "text", maxlength: "40", style: { width: "100%", textAlign: "center", fontSize: "17px" }, value: tutorName(), placeholder: "Your name", autocomplete: "off" });
  const pages = [
    () => h("div", { class: "walk" }, h("div", { class: "big" }, "👋"), h("h1", {}, tutorName() ? "Welcome, " + tutorName() + "!" : "Welcome!"), h("p", {}, "This is your AQA GCSE Maths studio. Everything is on the left: past papers, explanations, practice questions, slides, plans, your timetable and a calculator."), h("h3", { style: { marginTop: "18px" } }, "What should we call you?"), nameIn, h("p", { class: "muted small" }, "Optional — you can skip this and change it later in Settings.")),
    () => h("div", { class: "walk" }, h("div", { class: "big" }, "📴"), h("h2", {}, "What needs internet"), h("ol", {}, h("li", {}, "Past paper questions, mark schemes and examiner reports (2017 to November 2025) are all in the app."), h("li", {}, "After the first visit, plans, timetable, saved slides and the calculator keep working even if the internet drops (open past paper PDFs once online to keep them too)."), h("li", {}, Access.aiUnlocked() ? "AI features (solving, explaining, practice questions, making slides) need internet." : "🔒 AI features (solving, explaining, practice questions, making slides) are part of the paid plan."))),
    () => h("div", { class: "walk" }, h("div", { class: "big" }, "🚀"), h("h2", {}, "You're ready"), h("p", {}, "Tip: start with “Past paper questions” — type a topic like “circle theorems” and press Search."), h("p", { class: "muted" }, "You can see this tour again from Settings."))
  ];
  const saveNameIfTyped = () => {
    if (step === 0 && nameIn.value.trim()) setTutorName(nameIn.value);
  };
  const body = h("div", {});
  const nav = h("div", { class: "row", style: { justifyContent: "space-between", marginTop: "14px" } });
  const draw = () => {
    body.innerHTML = "";
    body.append(pages[step]());
    nav.innerHTML = "";
    nav.append(h("div", { class: "muted" }, `Step ${step + 1} of ${pages.length}`), h("div", { class: "row" }, step ? h("button", { class: "btn line", onclick: () => {
      step--;
      draw();
    } }, "Back") : null, h("button", { class: "btn", onclick: () => {
      saveNameIfTyped();
      if (step < pages.length - 1) {
        step++;
        draw();
      } else {
        S.store.walkDone = true;
        saveStore();
        closeModal();
        go("home");
      }
    } }, step < pages.length - 1 ? "Next →" : "Start using the app")));
  };
  modal(h("div", {}, body, nav));
  draw();
}
