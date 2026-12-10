async function fileToB64(url) {
  const r = await fetch(url);
  const b = await r.blob();
  return await new Promise((res) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result.split(",")[1]);
    fr.readAsDataURL(b);
  });
}
function imageInput(images, onChange) {
  const box = h("div", { class: "card", style: { borderStyle: "dashed", textAlign: "center" } });
  const thumbs = h("div", { class: "row", style: { justifyContent: "center" } });
  const redraw = () => {
    thumbs.innerHTML = "";
    images.forEach((im, i) => thumbs.append(h("div", { style: { position: "relative" } }, h("img", { src: `data:${im.mime};base64,${im.base64}`, style: { height: "90px", borderRadius: "8px", border: "1px solid #ddd" } }), h("button", { class: "btn bad sm", style: { position: "absolute", top: "-6px", right: "-6px", padding: "2px 7px" }, onclick: () => {
      images.splice(i, 1);
      redraw();
      onChange && onChange();
    } }, "✕"))));
  };
  box.append(
    h("div", { class: "muted", style: { marginBottom: "8px" } }, "📷 Add a photo or screenshot (optional) — upload it, paste it (⌘V) or drag it here."),
    h("div", { class: "row", style: { justifyContent: "center" } }, h("button", { class: "btn ghost", onclick: async () => {
      const f = await api.pickImage();
      if (f) {
        images.push(f);
        redraw();
        onChange && onChange();
      }
    } }, "📁 Upload photo"), h("button", { class: "btn ghost", onclick: async () => {
      const f = await api.clipboardImage();
      if (f) {
        images.push(f);
        redraw();
        onChange && onChange();
      } else toast("No image on the clipboard. Take a screenshot first (⌘⇧4 then hold Ctrl to copy).");
    } }, "📋 Paste screenshot")),
    thumbs
  );
  box.addEventListener("dragover", (e) => {
    e.preventDefault();
    box.style.background = "#eef0ff";
  });
  box.addEventListener("dragleave", () => box.style.background = "");
  box.addEventListener("drop", (e) => {
    e.preventDefault();
    box.style.background = "";
    for (const f of e.dataTransfer.files) {
      if (!f.type.startsWith("image/")) continue;
      const fr = new FileReader();
      fr.onload = () => {
        images.push({ name: f.name, mime: f.type, base64: fr.result.split(",")[1] });
        redraw();
        onChange && onChange();
      };
      fr.readAsDataURL(f);
    }
  });
  box.redraw = redraw;
  redraw();
  return box;
}
function chatThread(baseReq, firstAnswer, followUps) {
  const hist = [{ role: "assistant", text: firstAnswer }];
  const thread = h("div", { class: "thread" });
  const inp = h("input", { type: "text", class: "grow", placeholder: "Ask a follow-up question… e.g. “Can you show another example?”" });
  const send = async (q) => {
    q = q || inp.value.trim();
    if (!q) return;
    inp.value = "";
    thread.append(h("div", { class: "msg me" }, q));
    const out = h("div", { class: "msg bot" });
    thread.append(out);
    const convo = hist.map((m) => (m.role === "user" ? "Tutor asked: " : "You answered: ") + m.text).join("\n\n").slice(-12e3);
    const t = await askAI({ ...baseReq, prompt: baseReq.prompt + "\n\n--- Conversation so far ---\n" + convo + "\n\nTutor's new follow-up question: " + q + "\nAnswer the follow-up clearly in markdown, in the same simple style." }, out);
    if (t) {
      out.innerHTML = "";
      out.append(md(t));
      hist.push({ role: "user", text: q }, { role: "assistant", text: t });
    }
  };
  inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter") send();
  });
  return h("div", { class: "card" }, h("h3", { style: { marginTop: 0 } }, "💬 Ask a follow-up"), followUps && followUps.length ? h("div", { class: "chips", style: { marginBottom: "8px" } }, followUps.map((f) => h("button", { class: "chip", onclick: () => send(f) }, f))) : null, thread, h("div", { class: "row" }, inp, h("button", { class: "btn", onclick: () => send() }, "Ask")));
}
function extractFollowUps(text) {
  const m = text.match(/#+\s*[^\n]*(follow[- ]?up|ask next|questions you (could|can) ask)[^\n]*\n([\s\S]*?)(\n#|$)/i);
  if (!m) return [];
  return m[3].split("\n").map((l) => l.replace(/^\s*([-*•]|\d+[.)])\s*/, "").replace(/\*\*/g, "").trim()).filter((l) => l.length > 8 && l.length < 160).slice(0, 5);
}
SCREENS.explain = (root) => {
  root.append(h("h1", {}, "🧠 Explain a topic"), h("p", { class: "sub" }, "Type any AQA GCSE topic you want to understand better. You get the syllabus points straight away, and a simple step-by-step explanation from the AI."));
  const pick = unitPicker({ value: S.explainTopic || "" });
  const tier = tierSelect("H");
  const level = h("select", {}, h("option", { value: "simple" }, "Very simple (like I'm 5)"), h("option", { value: "student" }, "GCSE student level"), h("option", { value: "teacher" }, "Teacher level (deeper)"));
  const out = h("div", {});
  const run = async () => {
    const q = pick.get();
    if (!q) return toast("Type a topic first.");
    const u = pick.units()[0];
    out.innerHTML = "";
    const left = h("div", {}), right = h("div", {});
    out.append(h("div", { class: "cols", style: { gridTemplateColumns: "1.6fr 1fr" } }, left, right));
    if (u) {
      right.append(
        h(
          "div",
          { class: "card" },
          h("h3", { style: { marginTop: 0 } }, "📘 Syllabus review (AQA 8300)"),
          h("div", {}, h("span", { class: "tag " + (u.tier === "H" ? "H" : "F") }, u.tier === "H" ? "Higher only" : "Foundation + Higher"), " ", u.refs.map((r) => h("span", { class: "tag" }, r))),
          h("ul", {}, u.refs.map((r) => h("li", { class: "small" }, h("b", {}, r + ": "), S.specByRef[r].text + (S.specByRef[r].tier === "H" ? " (Higher)" : "")))),
          h("b", {}, "Learn it in this order"),
          h("ol", { class: "small" }, u.progression.map((p) => h("li", {}, p))),
          h("b", {}, "Watch out for"),
          h("ul", { class: "small" }, u.misconceptions.map((p) => h("li", {}, p)))
        ),
        h("div", { class: "card" }, videoPanel(u))
      );
    } else right.append(h("div", { class: "card muted" }, "This doesn't match a topic in the AQA list exactly, but the AI will still explain it."), h("div", { class: "card" }, videoPanel({ id: "none", title: q, tier: "F" }, q)));
    const ans = h("div", { class: "card" });
    left.append(ans);
    const mist = u ? examinerMistakes(u.id, 6).map((x) => "- " + x.text).join("\n") : "";
    const lv = { simple: "Explain as simply as possible, as if to a 5-year-old: tiny steps, everyday analogies, friendly tone — but still mathematically correct and complete.", student: "Explain at the level of a GCSE student aiming for a good grade.", teacher: "Explain at teacher level, including why methods work and links to other topics." }[level.value];
    const req = { system: aqaSystem(), prompt: `${who() === "student" ? "The student wants to understand this AQA GCSE Maths topic so they can answer exam questions on it" : "The maths tutor wants to understand this AQA GCSE Maths topic better so they can teach it"}: "${q}" (${tier.value === "H" ? "Higher" : "Foundation"} tier).
${u ? unitContext(u) : ""}
${mist ? "Real AQA examiner comments about this topic:\n" + mist : ""}

${lv}

Use these markdown sections exactly:
## 🌟 The big idea
## 🔑 Key ideas and vocabulary
## 🪜 Step-by-step method
## ✏️ Worked examples (give 3, from easy to exam-hard, every line of working shown, in AQA exam style)
## ⚠️ Common mistakes (and how to avoid them)
## 🎯 AQA exam tips (how marks are given, command words)
## 🎬 Best YouTube search to watch next (one line)
## 💬 Follow-up questions you could ask (4 short questions, as a bullet list)` };
    const t = await askAI(req, ans, { loadingText: "Writing a simple explanation… (10–40 seconds)" });
    if (t) {
      ans.innerHTML = "";
      ans.append(md(t));
      left.append(chatThread(req, t, extractFollowUps(t)));
    }
  };
  pick.input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") run();
  });
  root.append(h("div", { class: "card" }, h("div", { class: "row" }, field("Topic", pick.el), field("Tier", tier), field("How simple?", level), h("button", { class: "btn big", onclick: run }, "Explain it"))), out);
  if (S.explainTopic) {
    S.explainTopic = null;
    run();
  }
};
function solveFromQuestion(q) {
  S.solvePreset = q;
  go("solve");
}
SCREENS.solve = (root) => {
  root.append(h("h1", {}, "✅ Solve a question"), h("p", { class: "sub" }, "Type the question, or add a photo/screenshot of it. The answer is explained very simply, with every step."));
  const images = [];
  const txt = h("textarea", { placeholder: "Type the question here… e.g.  Solve x² + 5x + 6 = 0" });
  const tier = tierSelect("H");
  const level = h("select", {}, h("option", { value: "simple" }, "Like I'm 5 (very simple)"), h("option", { value: "student" }, "GCSE student level"), h("option", { value: "teacher" }, "Teacher level"));
  const calcOk = h("select", {}, h("option", { value: "either" }, "Calculator: either"), h("option", { value: "no" }, "Non-calculator method"), h("option", { value: "yes" }, "Calculator allowed"));
  const imgBox = imageInput(images);
  const out = h("div", {});
  if (S.solvePreset) {
    const q = S.solvePreset;
    S.solvePreset = null;
    const p = S.paperById[q.paper];
    txt.value = `(${paperLabel(p)}, question ${q.n}, ${q.marks} mark${q.marks === 1 ? "" : "s"})
` + (q.text || "").slice(0, 1200);
    if (p && !p.calculator) calcOk.value = "no";
    Promise.all((q.images || []).map(async (im) => ({ name: im, mime: "image/png", base64: await fileToB64(imgSrc(im)) }))).then((a) => {
      images.push(...a);
      imgBox.redraw();
    });
  }
  root.addEventListener("paste", async (e) => {
    if ([...(e.clipboardData || {}).items || []].some((i) => i.type.startsWith("image/"))) {
      const f = await api.clipboardImage(e);
      if (f) {
        images.push(f);
        imgBox.redraw();
      }
    }
  });
  const run = async () => {
    if (!txt.value.trim() && !images.length) return toast("Type the question or add a photo first.");
    const lv = { simple: "Explain like you are talking to a 5-year-old: very short sentences, friendly, everyday examples, one tiny step at a time — but show ALL the real maths working so a GCSE student could copy it into an exam.", student: "Explain clearly for a GCSE student.", teacher: "Explain for a maths teacher, including alternative methods." }[level.value];
    const req = { system: aqaSystem(), images: images.slice(0, 4), prompt: `Solve this AQA GCSE Maths question (${tier.value === "H" ? "Higher" : "Foundation"} tier). ${calcOk.value === "no" ? "Use NON-calculator methods only." : calcOk.value === "yes" ? "A calculator is allowed." : ""}
${images.length ? "The question is in the attached image(s). First write out the question in text so the tutor can check you read it correctly." : ""}
Question:
${txt.value}

${lv}

Use these markdown sections:
## 👀 What the question is asking
## 🧸 The big idea (super simple)
## 🪜 Step-by-step solution (numbered steps; every line of working; maths in LaTeX)
## ✅ Final answer (bold, with units)
## 🔎 Check it
## 📝 How AQA would award the marks (M1/A1/B1 style)
## ⚠️ Traps students fall into
If any part of the question is unreadable or ambiguous, say so clearly.` };
    out.innerHTML = "";
    const ans = h("div", { class: "card" });
    out.append(ans);
    const t = await askAI(req, ans, { loadingText: "Solving step by step…" });
    if (t) {
      ans.innerHTML = "";
      ans.append(h("div", { class: "row", style: { justifyContent: "flex-end" } }, h("button", { class: "btn line sm", onclick: () => exportHtmlPdf("Worked solution", ans.querySelector(".answer").outerHTML, "solution.pdf") }, "⬇️ Save as PDF")), md(t));
      out.append(chatThread({ ...req, images: req.images }, t, ["Explain step 2 again, even simpler", "Show me a different method", "Give me a similar question to try", "Why does this method work?"]));
    }
  };
  root.append(h("div", { class: "card" }, txt, h("div", { style: { height: "10px" } }), imgBox, h("div", { class: "row" }, field("Tier", tier), field("Explanation style", level), field("Calculator", calcOk), h("button", { class: "btn big", onclick: run }, "✨ Solve it"))), out);
};
SCREENS.practice = (root) => {
  root.append(h("h1", {}, "✏️ Make practice questions"), h("p", { class: "sub" }, "Pick a topic. The AI writes brand-new AQA-style questions with full answers. Save them as a worksheet PDF."));
  const pick = unitPicker({ value: S.practiceTopic || "" });
  S.practiceTopic = null;
  const tier = tierSelect("H");
  const num = h("input", { type: "number", value: 8, min: 1, max: 25, style: { width: "80px" } });
  const diff = h("select", {}, h("option", { value: "mixed" }, "Mixed (easy → hard)"), h("option", { value: "grades 1-3" }, "Easy (grades 1–3)"), h("option", { value: "grades 4-5" }, "Medium (grades 4–5)"), h("option", { value: "grades 6-7" }, "Hard (grades 6–7)"), h("option", { value: "grades 8-9" }, "Very hard (grades 8–9)"));
  const style = h("select", {}, h("option", { value: "AQA exam style, with marks in brackets" }, "Exam style"), h("option", { value: "quick-fire skill practice (fluency)" }, "Quick-fire practice"), h("option", { value: "multiple-choice questions with 4 options (like AQA 1-mark questions)" }, "Multiple choice"), h("option", { value: "problem-solving and reasoning (AO2/AO3), wordy real-life contexts" }, "Problem solving"), h("option", { value: "a 5-minute starter / do-now" }, "Lesson starter"));
  const out = h("div", {});
  const run = async () => {
    const q = pick.get();
    if (!q) return toast("Type a topic first.");
    const u = pick.units()[0];
    const examples = u ? S.allQuestions.filter((x) => (x.units || []).includes(u.id) && x.text && (S.paperById[x.paper] || {}).tier === (tier.value === "H" ? "Higher" : "Foundation")).slice(-3).map((x) => "- " + x.text.replace(/\s+/g, " ").slice(0, 400)).join("\n") : "";
    const req = { system: aqaSystem(), json: true, maxTokens: 12e3, prompt: `Write ${num.value} NEW practice questions on "${q}" for AQA GCSE Maths 8300, ${tier.value === "H" ? "Higher" : "Foundation"} tier. Difficulty: ${diff.value}. Style: ${style.value}.
${u ? unitContext(u) : ""}
${examples ? "For style reference, here are real AQA past-paper questions on this topic (do NOT copy them):\n" + examples : ""}
The questions must be original, accurate, solvable without diagrams unless you describe the diagram fully in words, and suitable for the tier. Use LaTeX in $...$ for maths.
Return ONLY JSON: {"title": string, "questions": [{"question": string, "marks": number, "grade": string, "answer": string, "working": string (full worked solution, step by step, markdown), "spec_ref": string}]}` };
    out.innerHTML = "";
    const box = h("div", {});
    out.append(box);
    const t = await askAI(req, box, { loadingText: "Writing your questions…" });
    if (!t) return;
    const d = parseJSONLoose(t);
    box.innerHTML = "";
    if (!d || !Array.isArray(d.questions)) {
      box.append(h("div", { class: "card" }, md(t)));
      return;
    }
    const head = h(
      "div",
      { class: "row", style: { justifyContent: "space-between", marginBottom: "10px" } },
      h("h2", { style: { margin: 0 } }, d.title || q),
      h("div", { class: "row" }, h("button", { class: "btn line", onclick: () => showAll(true) }, "Show all answers"), h("button", { class: "btn", onclick: () => savePdf() }, "⬇️ Save worksheet PDF"))
    );
    box.append(head);
    const cards = d.questions.map((x, i) => {
      const a = h("div", { class: "hidden", style: { marginTop: "10px", borderTop: "1px dashed #ddd", paddingTop: "10px" } }, h("b", {}, "✅ Answer: "), md(x.answer), h("details", { open: true }, h("summary", {}, "Full working"), md(x.working || "")));
      const c = h("div", { class: "card" }, h("div", { class: "qhead" }, h("b", {}, "Question " + (i + 1)), h("div", {}, x.grade ? h("span", { class: "tag" }, "grade " + x.grade) : null, x.marks ? h("span", { class: "tag y" }, x.marks + " marks") : null, x.spec_ref ? h("span", { class: "tag" }, x.spec_ref) : null)), md(x.question), h("button", { class: "btn ghost sm", style: { marginTop: "8px" }, onclick: () => a.classList.toggle("hidden") }, "Show / hide answer"), a);
      c._a = a;
      box.append(c);
      return c;
    });
    const showAll = () => cards.forEach((c) => c._a.classList.remove("hidden"));
    const savePdf = () => {
      const qs = d.questions.map((x, i) => `<div style="break-inside:avoid;margin:16px 0"><b>${i + 1}.</b> ${md(x.question).innerHTML} <div style="text-align:right"><b>[${x.marks || ""} mark${x.marks == 1 ? "" : "s"}]</b></div><div style="height:90px"></div></div>`).join("");
      const as = d.questions.map((x, i) => `<div style="break-inside:avoid;margin:12px 0"><b>${i + 1}.</b> ${md(x.answer).innerHTML}${md(x.working || "").innerHTML}</div>`).join("");
      exportHtmlPdf(d.title || q, qs + '<div style="page-break-before:always"><h2>Answers</h2>' + as + "</div>", "practice-questions.pdf");
    };
  };
  pick.input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") run();
  });
  root.append(h("div", { class: "card" }, h("div", { class: "row" }, field("Topic", pick.el), field("Tier", tier), field("How many", num)), h("div", { class: "row", style: { marginTop: "10px" } }, field("Difficulty", diff), field("Type", style), h("button", { class: "btn big", onclick: run }, "✨ Make questions"))), out);
};
const DECK_SCHEMA = `Return ONLY JSON with this shape:
{"title": string, "subtitle": string, "theme": one of "violet"|"ocean"|"sunset"|"forest"|"berry",
 "slides": [ {"title": string, "kicker": optional short label, "layout": "title" (first slide only) or "content",
   "items": [ elements shown one after another with animations ],
   "tips": [ {"kind": "tip"|"warning"|"exam"|"key", "text": string} ] (side tid-bits, 1–3 per slide) } ] }
Element types you can use in "items":
 {"type":"text","text":string}
 {"type":"bullets","items":[string,...]}  (each bullet animates in separately)
 {"type":"formula","latex":string,"caption":string}
 {"type":"steps","title":string,"items":[string,...]}  (worked example, one step at a time)
 {"type":"table","headers":[...],"rows":[[...],...]}  (rows appear one by one)
 {"type":"graph","functions":[{"expr":"x^2-4","label":"y = x² − 4"}],"xmin":-5,"xmax":5,"ymin":-6,"ymax":10,"points":[{"x":2,"y":0,"label":"root"}],"caption":string}  (expr uses x, ^ for powers, * for multiply, sin/cos/tan use radians so multiply degrees by pi/180)
 {"type":"callout","style":"tip"|"warning"|"example"|"key"|"exam","title":string,"text":string}
 {"type":"question","text":string,"answer":string}  ("your turn" question; answer revealed on next click)
 {"type":"bar","labels":[...],"values":[numbers]}
 {"type":"columns","columns":[{"title":string,"items":[string]}, {"title":string,"items":[string]}]}
Use $...$ LaTeX inside strings for maths (escape backslashes properly for JSON). Keep each slide uncluttered: at most ~6 items. Use colourful variety: tables, graphs, formulas, worked steps and your-turn questions.`;
function heuristicDeck(text, title) {
  const lines = String(text).split("\n").map((l) => l.trim()).filter(Boolean);
  const slides = [{ layout: "title", title: title || lines[0] || "My lesson", subtitle: "AQA GCSE Maths" }];
  let cur = null;
  for (const l of lines) {
    if (/^(#+\s|[A-Z][^.]{0,50}:$)/.test(l) || !cur && !/^[-*•\d]/.test(l)) {
      cur = { title: l.replace(/^#+\s*|:$/g, ""), items: [{ type: "bullets", items: [] }], tips: [] };
      slides.push(cur);
      continue;
    }
    if (!cur) {
      cur = { title: "Notes", items: [{ type: "bullets", items: [] }], tips: [] };
      slides.push(cur);
    }
    const b = cur.items[cur.items.length - 1];
    if (/^(tip|note|remember)[:!]/i.test(l)) cur.tips.push({ kind: "tip", text: l.replace(/^\w+[:!]\s*/, "") });
    else if (/^(mistake|warning|careful)[:!]/i.test(l)) cur.tips.push({ kind: "warning", text: l.replace(/^\w+[:!]\s*/, "") });
    else if (b.items.length >= 6) {
      cur = { title: cur.title + " (cont.)", items: [{ type: "bullets", items: [l.replace(/^[-*•]\s*/, "")] }], tips: [] };
      slides.push(cur);
    } else b.items.push(l.replace(/^[-*•]\s*/, ""));
  }
  return { title: title || "My lesson", theme: "violet", slides };
}
function starterDeck(u, tier) {
  return { title: u.title, subtitle: (tier === "H" ? "Higher" : "Foundation") + " · AQA GCSE 8300 · " + u.refs.join(", "), theme: "ocean", slides: [
    { layout: "title", title: u.title, kicker: "AQA GCSE Maths" },
    { title: "What we will learn", items: [{ type: "bullets", items: u.progression.slice(0, 6) }], tips: u.tips.slice(0, 2).map((t) => ({ kind: "tip", text: t })) },
    { title: "Common mistakes", items: [{ type: "bullets", items: u.misconceptions }], tips: [{ kind: "exam", text: "Show all your working — method marks are available even if the answer is wrong." }] },
    { title: "Syllabus points", items: [{ type: "table", headers: ["Ref", "What students must be able to do"], rows: u.refs.map((r) => [r, S.specByRef[r].text.slice(0, 140)]) }] }
  ] };
}
async function deckStandaloneHTML(deck) {
  const d = JSON.parse(JSON.stringify(deck));
  for (const s of d.slides || []) for (const el of s.items || []) if ((el.type || "") === "graph") Deck.samplePaths(el);
  let kcss = await api.readAsset("renderer/vendor/katex/katex.min.css");
  const fonts = [...new Set([...kcss.matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map((m) => m[1]))];
  for (const f of fonts) {
    const b = await api.readAssetB64("renderer/vendor/katex/" + f);
    kcss = kcss.split(`url(${f})`).join(`url(data:font/woff2;base64,${b})`);
  }
  kcss = kcss.replace(/,url\(fonts\/[^)]+\.(woff|ttf)\) format\("[a-z]+"\)/g, "");
  const [dcss, djs, kjs, ar] = await Promise.all(["renderer/deck.css", "renderer/js/deck.js", "renderer/vendor/katex/katex.min.js", "renderer/vendor/katex/contrib/auto-render.min.js"].map((f) => api.readAsset(f)));
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(d.title || "Slides")}</title><style>${kcss}</style><style>${dcss}html,body{margin:0;background:#111;height:100%;overflow:hidden}</style></head><body><div id="root"></div><script>${kjs}<\/script><script>${ar}<\/script><script>${djs}<\/script><script>const DECK=${JSON.stringify(d).replace(/</g, "\\u003c")};Deck.mount(DECK,document.getElementById('root'),{full:true});<\/script></body></html>`;
}
function deckViewer(deck, root, opts = {}) {
  const wrap = h("div", {});
  const stage = h("div", {});
  const bar = h(
    "div",
    { class: "row", style: { margin: "12px 0" } },
    h("button", { class: "btn", onclick: async () => api.present(await deckStandaloneHTML(deck)) }, "🖥️ Present (full window)"),
    opts.onSave ? h("button", { class: "btn ok", onclick: opts.onSave }, "💾 Save to My Slides") : null,
    h("button", { class: "btn line", onclick: async () => {
      const f = await api.saveFile({ defaultName: (deck.title || "slides").replace(/[^\w -]/g, "") + ".html", content: await deckStandaloneHTML(deck), filters: [{ name: "Web page", extensions: ["html"] }] });
      if (f) toast("Saved " + f + " — open it in any browser, even offline.", "ok");
    } }, "⬇️ Save as HTML (share)"),
    h("button", { class: "btn line", onclick: async () => {
      const tmp = h("div", {});
      Deck.mount(deck, tmp, { print: true });
      const css = await api.readAsset("renderer/deck.css");
      const root2 = new URL(".", location.href).href;
      const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${root2}vendor/katex/katex.min.css"><style>${css}@page{size:A4 landscape;margin:8mm}*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}body{margin:0}.deck{width:250mm!important;max-width:250mm;height:140.6mm;aspect-ratio:auto;margin:0 auto 0 auto;box-shadow:none;border:1px solid #ddd}</style></head><body>${tmp.innerHTML}</body></html>`;
      const f = await api.pdfFromHtml({ html, defaultName: (deck.title || "slides") + ".pdf", landscape: true });
      if (f) toast("Saved " + f, "ok");
    } }, "⬇️ Save as PDF"),
    h("button", { class: "btn line", onclick: () => editJson() }, "✏️ Edit")
  );
  wrap.append(h("div", { class: "muted small" }, "Click the slide or press → / space to reveal the next item. ← goes back."), stage, bar);
  root.append(wrap);
  const mountIt = () => {
    stage.innerHTML = "";
    Deck.mount(deck, stage, { onFull: async () => api.present(await deckStandaloneHTML(deck)) });
  };
  mountIt();
  function editJson() {
    const ta = h("textarea", { style: { minHeight: "420px", fontFamily: "Menlo,monospace", fontSize: "12px" } }, JSON.stringify(deck, null, 2));
    modal(h("div", {}, h("h2", {}, "Edit slides"), h("p", { class: "muted" }, "Change any text below and press Apply. (Advanced: this is the slide data.)"), ta, h("div", { class: "row", style: { marginTop: "10px" } }, h("button", { class: "btn", onclick: () => {
      try {
        const nd = JSON.parse(ta.value);
        Object.keys(deck).forEach((k) => delete deck[k]);
        Object.assign(deck, nd);
        mountIt();
        closeModal();
        opts.onChange && opts.onChange();
      } catch (e) {
        toast("That is not valid — check commas and quotes.", "bad");
      }
    } }, "Apply"))));
  }
}
SCREENS.notes = (root) => {
  S.store.decks = S.store.decks || [];
  root.append(h("h1", {}, "🎬 Notes → animated slides"), h("p", { class: "sub" }, "Paste or photograph your rough lesson notes. The AI turns them into colourful, animated slides (each item appears one at a time) with tables, graphs and side tips."));
  const tabs = h("div", { class: "chips", style: { marginBottom: "12px" } });
  const body = h("div", {});
  const mk = (l, f) => h("button", { class: "chip", onclick: (e) => {
    $$(".chip", tabs).forEach((c) => c.classList.remove("on"));
    e.target.classList.add("on");
    body.innerHTML = "";
    f(body);
  } }, l);
  tabs.append(mk("Make new slides", makeView), mk(`My slides (${S.store.decks.length})`, libView), mk("Import slides", importView));
  root.append(tabs, body);
  (S.openDeckId ? tabs.children[1] : tabs.firstChild).click();
  function saveDeck(deck) {
    if (!deck.id) {
      deck.id = uid();
      deck.created = Date.now();
      S.store.decks.unshift(deck);
    }
    deck.updated = Date.now();
    saveStore();
    toast("Saved to My Slides", "ok");
    tabs.children[1].textContent = `My slides (${S.store.decks.length})`;
  }
  function makeView(b) {
    const images = [];
    const notes = h("textarea", { style: { minHeight: "200px" }, placeholder: "Paste your rough notes here, e.g.\nquadratic graphs\n- table of values, plot, smooth curve\n- roots = where it crosses x axis\n- turning point… tip: never join with a ruler" });
    const pick = unitPicker({ placeholder: "Topic (optional) e.g. quadratic graphs" });
    const tier = tierSelect("H");
    const theme = h("select", {}, ["violet", "ocean", "sunset", "forest", "berry"].map((t) => h("option", { value: t }, t[0].toUpperCase() + t.slice(1))));
    const count = h("select", {}, [["6-8", "Short (6–8 slides)"], ["9-12", "Normal (9–12 slides)"], ["13-18", "Long (13–18 slides)"]].map(([v, l]) => h("option", { value: v, selected: v === "9-12" }, l)));
    const out = h("div", {});
    const run = async () => {
      if (!notes.value.trim() && !images.length && !pick.get()) return toast("Add some notes, a photo, or at least a topic.");
      const u = pick.units()[0];
      const mist = u ? examinerMistakes(u.id, 5).map((x) => "- " + x.text).join("\n") : "";
      const req = {
        system: aqaSystem(),
        json: true,
        maxTokens: 16e3,
        images: images.slice(0, 6),
        temperature: 0.7,
        timeoutMs: 18e4,
        prompt: `Turn the tutor's rough lesson notes into a beautiful, well-structured teaching presentation for their AQA GCSE Maths students (${tier.value === "H" ? "Higher" : "Foundation"} tier). Make ${count.value} slides.
Topic: ${pick.get() || "(work it out from the notes)"}
${u ? unitContext(u) : ""}
${mist ? "Real AQA examiner comments to turn into warning tips:\n" + mist : ""}
Rough notes${images.length ? " (also see the attached photos of handwritten notes — read them carefully)" : ""}:
"""${notes.value}"""

Keep all of her content, fix any errors, explain more clearly, and ADD: a title slide, learning objectives, clear definitions, at least two fully worked examples using "steps", at least one table, a graph wherever a graph helps, "your turn" questions with answers, a common-mistakes slide, an exam-tips slide and a summary slide. Add side tid-bits ("tips") on most slides with specific tips for this topic.
${DECK_SCHEMA}
Use theme "${theme.value}".`
      };
      out.innerHTML = "";
      const box = h("div", {});
      out.append(box);
      const t = await askAI(req, box, { loadingText: "Designing your slides… (can take up to a minute)" });
      if (!t) return;
      const deck = parseJSONLoose(t);
      if (!deck || !Array.isArray(deck.slides)) {
        box.innerHTML = "";
        box.append(h("div", { class: "err" }, "The AI answer could not be turned into slides. Please press the button again."));
        return;
      }
      deck.theme = theme.value;
      deck.topic = pick.get();
      deck.sourceNotes = notes.value;
      box.innerHTML = "";
      deckViewer(deck, box, { onSave: () => saveDeck(deck) });
    };
    const offline = () => {
      const u = pick.units()[0];
      let deck;
      if (notes.value.trim()) deck = heuristicDeck(notes.value, pick.get());
      else if (u) deck = starterDeck(u, tier.value);
      else return toast("Type notes or pick a topic.");
      deck.theme = theme.value;
      out.innerHTML = "";
      out.append(h("div", { class: "okbox" }, "Made simple slides without AI (works offline). Use “Make slides with AI” for the full colourful version."));
      deckViewer(deck, out, { onSave: () => saveDeck(deck) });
    };
    b.append(h(
      "div",
      { class: "card" },
      field("Your rough notes", notes),
      h("div", { style: { height: "10px" } }),
      imageInput(images),
      h("div", { class: "row" }, field("Topic", pick.el), field("Tier", tier), field("Colours", theme), field("Length", count)),
      h("div", { class: "row", style: { marginTop: "12px" } }, h("button", { class: "btn big", onclick: run }, "✨ Make slides with AI"), h("button", { class: "btn line", onclick: offline }, "Quick slides without AI"))
    ), out);
  }
  function libView(b) {
    if (!S.store.decks.length) {
      b.append(h("div", { class: "card muted" }, "No saved slides yet. Make some, then press “Save to My Slides”."));
      return;
    }
    const viewer = h("div", {});
    const t = h("table", { class: "t" }, h("tr", {}, h("th", {}, "Title"), h("th", {}, "Topic"), h("th", {}, "Slides"), h("th", {}, "Saved"), h("th", {}, "")));
    for (const d of S.store.decks) t.append(h(
      "tr",
      {},
      h("td", {}, h("b", {}, d.title || "Untitled")),
      h("td", {}, d.topic || ""),
      h("td", {}, d.html ? "HTML" : (d.slides || []).length),
      h("td", {}, new Date(d.updated || d.created).toLocaleDateString("en-GB")),
      h("td", {}, h("button", { class: "btn sm", onclick: () => openDeck(d) }, "Open"), " ", h("button", { class: "btn bad sm", onclick: () => {
        if (confirm("Delete “" + d.title + "”?")) {
          S.store.decks = S.store.decks.filter((x) => x !== d);
          saveStore();
          go("notes");
        }
      } }, "Delete"))
    ));
    b.append(h("div", { class: "card" }, t), viewer);
    function openDeck(d) {
      viewer.innerHTML = "";
      viewer.append(h("h2", {}, d.title));
      if (d.html) {
        htmlDeckViewer(d, viewer);
      } else deckViewer(d, viewer, { onSave: () => saveDeck(d), onChange: () => saveStore() });
      viewer.scrollIntoView({ behavior: "smooth" });
    }
    if (S.openDeckId) {
      const d = S.store.decks.find((x) => x.id === S.openDeckId);
      S.openDeckId = null;
      if (d) openDeck(d);
    }
  }
  function htmlDeckViewer(d, root2) {
    const fr = h("iframe", { sandbox: "allow-scripts", style: { width: "100%", aspectRatio: "16/9", border: "1px solid #ddd", borderRadius: "14px", background: "#fff" } });
    fr.srcdoc = d.html;
    root2.append(fr, h("div", { class: "row", style: { marginTop: "10px" } }, h("button", { class: "btn", onclick: () => api.present(d.html) }, "🖥️ Present (full window)"), h("button", { class: "btn line", onclick: async () => {
      const f = await api.saveFile({ defaultName: (d.title || "slides") + ".html", content: d.html, filters: [{ name: "Web page", extensions: ["html"] }] });
      if (f) toast("Saved " + f, "ok");
    } }, "⬇️ Save as HTML")));
  }
  function importView(b) {
    const ta = h("textarea", { style: { minHeight: "220px", fontFamily: "Menlo,monospace", fontSize: "12px" }, placeholder: "Paste slide content here: either an HTML presentation (e.g. made by Grok, Gemini or ChatGPT on their websites) or slide JSON exported from this app." });
    const title = h("input", { type: "text", placeholder: "Title for these slides" });
    const imp = (text, name) => {
      text = String(text || "").trim();
      if (!text) return toast("Nothing to import.");
      const j = parseJSONLoose(text);
      let d;
      if (j && Array.isArray(j.slides)) d = j;
      else if (/<html|<body|<div|<section|<svg/i.test(text)) {
        const m = text.match(/```html\s*([\s\S]*?)```/i);
        d = { title: title.value || (text.match(/<title>([^<]*)/i) || [])[1] || name || "Imported slides", html: m ? m[1] : text };
      } else d = heuristicDeck(text, title.value || name);
      if (title.value) d.title = title.value;
      saveDeck(d);
      S.openDeckId = d.id;
      go("notes");
    };
    b.append(h(
      "div",
      { class: "card" },
      h("p", { class: "muted" }, "Bring in slides from elsewhere and keep them here to present offline."),
      field("Title", title),
      h("div", { style: { height: "8px" } }),
      ta,
      h("div", { class: "row", style: { marginTop: "10px" } }, h("button", { class: "btn", onclick: () => imp(ta.value) }, "Import pasted content"), h("button", { class: "btn line", onclick: async () => {
        const f = await api.pickText();
        if (f) imp(f.text, f.name.replace(/\.\w+$/, ""));
      } }, "📁 Open a file (.html / .json / .txt)"))
    ));
  }
};
const TEACHER_LINKS = [["AQA All About Maths (free teacher resources)", "https://allaboutmaths.aqa.org.uk/"], ["AQA maths professional development & feedback courses", "https://www.aqa.org.uk/professional-development"], ["NCETM secondary teaching for mastery", "https://www.ncetm.org.uk/classroom-resources/secondary-mastery-professional-development/"], ["Eedi / Diagnostic Questions (misconception quizzes)", "https://eedi.com/"], ["Mr Barton Maths podcast & blog", "https://www.mrbartonmaths.com/"], ["Corbettmaths 5-a-day & practice", "https://corbettmaths.com/"], ["Maths Genie (AQA papers & videos)", "https://www.mathsgenie.co.uk/"], ["Dr Frost Maths", "https://www.drfrost.org/"], ["Desmos graphing (great for online lessons)", "https://www.desmos.com/calculator"], ["GeoGebra (circle theorems, transformations)", "https://www.geogebra.org/"]];
SCREENS.tips = (root) => {
  root.append(h("h1", {}, "💡 Teaching tips"), h("p", { class: "sub" }, "Tips, new methods and activities for teaching a topic — especially for online tutoring."));
  const pick = unitPicker({});
  const tier = tierSelect("H");
  const focus = h("select", {}, ["1-to-1 online lessons", "small online group", "students who are struggling", "students aiming for grade 7-9", "students who are revising the night before"].map((x) => h("option", {}, x)));
  const out = h("div", {});
  const run = async () => {
    const u = pick.units()[0];
    if (!u && !pick.get()) return toast("Type a topic first.");
    out.innerHTML = "";
    if (u) {
      const mist = examinerMistakes(u.id, 5);
      out.append(h(
        "div",
        { class: "cols" },
        h("div", { class: "card" }, h("h3", { style: { marginTop: 0 } }, "✅ Proven tips (saved, works offline)"), h("ul", {}, u.tips.map((t2) => h("li", {}, t2))), h("b", {}, "Teach it in this order"), h("ol", { class: "steps" }, u.progression.map((p) => h("li", {}, p))), h("b", {}, "Misconceptions to tackle head-on"), h("ul", {}, u.misconceptions.map((t2) => h("li", {}, t2)))),
        h("div", { class: "card" }, h("h3", { style: { marginTop: 0 } }, "🔍 What examiners keep seeing"), mist.length ? h("ul", {}, mist.map((m) => h("li", { class: "small" }, m.text, h("span", { class: "muted" }, ` (${paperLabel(m.p)})`)))) : h("div", { class: "muted" }, "No examiner comments saved for this topic."), videoPanel(u))
      ));
    }
    const ai = h("div", { class: "card" });
    out.prepend(ai);
    const t = await askAI({ system: aqaSystem(), prompt: `Give the tutor fresh, practical teaching ideas for "${pick.get()}" (${tier.value === "H" ? "Higher" : "Foundation"}), for ${focus.value}.
${u ? unitContext(u) : ""}
Include current good practice that maths teachers share in CPD workshops and communities (e.g. NCETM mastery, Craig Barton's "Reflect, Expect, Check", worked example–problem pairs, minimally different examples, diagnostic hinge questions, retrieval practice, bar models, dual coding). Use markdown sections:
## 🚀 A hook to start the lesson
## 🧩 New methods and representations to try
## 🎲 Activities and games (with online whiteboard/Desmos/GeoGebra ideas)
## ❓ 3 hinge / diagnostic questions (with the wrong answers they catch)
## 🪜 Scaffolding for weaker students & stretch for stronger ones
## 🎯 Exam technique tips for this topic
## 🏠 Homework idea` }, ai, { loadingText: "Gathering teaching ideas…" });
    if (t) {
      ai.innerHTML = "";
      ai.append(h("h3", { style: { marginTop: 0 } }, "✨ Fresh ideas from the AI"), md(t));
    }
  };
  pick.input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") run();
  });
  root.append(
    h("div", { class: "card" }, h("div", { class: "row" }, field("Topic", pick.el), field("Tier", tier), field("Teaching situation", focus), h("button", { class: "btn big", onclick: run }, "Get tips"))),
    out,
    h("div", { class: "card" }, h("h3", { style: { marginTop: 0 } }, "🌐 Teacher communities & workshops online"), h("div", { class: "chips" }, TEACHER_LINKS.map(([l, u]) => h("button", { class: "chip", onclick: () => api.openUrl(u) }, l))))
  );
};
