(function(G) {
  const E = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  function inlineMd(t) {
    return E(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>").replace(/\n/g, "<br>");
  }
  const ANIMS = ["a-up", "a-left", "a-zoom", "a-fade"];
  function samplePaths(g) {
    if (g._paths) return g._paths;
    const xmin = isFinite(parseFloat(g.xmin)) ? +g.xmin : -5, xmax = isFinite(parseFloat(g.xmax)) ? +g.xmax : 5;
    const out = [];
    let ymin = g.ymin, ymax = g.ymax;
    const all = [];
    for (const f of g.functions || []) {
      const pts = [];
      let fn = null;
      try {
        if (G.math) {
          const c = G.math.compile(String(f.expr).replace(/^y\s*=\s*/i, ""));
          fn = (x) => c.evaluate({ x });
        }
      } catch (e) {
      }
      if (!fn) {
        out.push({ pts: [], color: f.color, label: f.label });
        continue;
      }
      for (let i = 0; i <= 240; i++) {
        const x = xmin + (xmax - xmin) * i / 240;
        let y;
        try {
          y = +fn(x);
        } catch (e) {
          y = NaN;
        }
        pts.push([x, isFinite(y) ? y : null]);
        if (isFinite(y)) all.push(y);
      }
      out.push({ pts, color: f.color, label: f.label || f.expr });
    }
    if (ymin == null || ymax == null) {
      const lo = Math.min(...all, -1), hi = Math.max(...all, 1);
      ymin = ymin ?? Math.max(lo, -50);
      ymax = ymax ?? Math.min(hi, 50);
    }
    g._paths = { xmin, xmax, ymin: +ymin, ymax: +ymax, curves: out };
    return g._paths;
  }
  const COLORS = ["#5b5bf0", "#e11d48", "#059669", "#f59e0b", "#0ea5e9", "#9333ea"];
  function graphSVG(g) {
    const P = samplePaths(g);
    const W = 640, H = 420, pad = 34;
    const sx = (x) => pad + (x - P.xmin) / (P.xmax - P.xmin) * (W - 2 * pad);
    const sy = (y) => H - pad - (y - P.ymin) / (P.ymax - P.ymin) * (H - 2 * pad);
    let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
    const step = (v) => {
      const r = v / 10;
      const p = Math.pow(10, Math.floor(Math.log10(r)));
      return [1, 2, 5, 10].map((m) => m * p).find((m) => m >= r) || r;
    };
    const xs = step(P.xmax - P.xmin), ys = step(P.ymax - P.ymin);
    for (let x = Math.ceil(P.xmin / xs) * xs; x <= P.xmax; x += xs) s += `<line x1="${sx(x)}" y1="${pad}" x2="${sx(x)}" y2="${H - pad}" stroke="#eef" /><text x="${sx(x)}" y="${Math.min(H - pad, Math.max(pad, sy(0))) + 14}" font-size="11" text-anchor="middle" fill="#889">${+x.toFixed(6)}</text>`;
    for (let y = Math.ceil(P.ymin / ys) * ys; y <= P.ymax; y += ys) s += `<line x1="${pad}" y1="${sy(y)}" x2="${W - pad}" y2="${sy(y)}" stroke="#eef" /><text x="${Math.min(W - pad, Math.max(pad, sx(0))) - 5}" y="${sy(y) + 4}" font-size="11" text-anchor="end" fill="#889">${+y.toFixed(6)}</text>`;
    if (P.ymin <= 0 && P.ymax >= 0) s += `<line x1="${pad}" y1="${sy(0)}" x2="${W - pad}" y2="${sy(0)}" stroke="#334" stroke-width="1.6"/>`;
    if (P.xmin <= 0 && P.xmax >= 0) s += `<line x1="${sx(0)}" y1="${pad}" x2="${sx(0)}" y2="${H - pad}" stroke="#334" stroke-width="1.6"/>`;
    s += `<text x="${W - pad + 6}" y="${Math.min(H - pad, Math.max(pad, sy(0))) + 4}" font-size="14" font-style="italic">x</text><text x="${Math.min(W - pad, Math.max(pad, sx(0))) + 6}" y="${pad - 8}" font-size="14" font-style="italic">y</text>`;
    P.curves.forEach((c, i) => {
      let d = "";
      let pen = false;
      for (const [x, y] of c.pts) {
        if (y == null || y < P.ymin - (P.ymax - P.ymin) || y > P.ymax + (P.ymax - P.ymin)) {
          pen = false;
          continue;
        }
        d += (pen ? "L" : "M") + sx(x).toFixed(1) + " " + sy(Math.max(P.ymin - 5, Math.min(P.ymax + 5, y))).toFixed(1);
        pen = true;
      }
      const col = c.color || COLORS[i % COLORS.length];
      s += `<clipPath id="cp"><rect x="${pad}" y="${pad}" width="${W - 2 * pad}" height="${H - 2 * pad}"/></clipPath><path class="curve" clip-path="url(#cp)" d="${d}" stroke="${col}" style="--len:3000;stroke-dasharray:3000;stroke-dashoffset:0;animation-delay:${i * 0.5}s"/>`;
      if (c.label) s += `<text x="${W - pad - 4}" y="${pad + 18 + i * 18}" text-anchor="end" font-size="14" fill="${col}" font-weight="700">${E(c.label)}</text>`;
    });
    for (const p of g.points || []) s += `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="5" fill="#e11d48"/><text x="${sx(p.x) + 8}" y="${sy(p.y) - 8}" font-size="13" font-weight="700" fill="#e11d48">${E(p.label || `(${p.x}, ${p.y})`)}</text>`;
    return s + "</svg>";
  }
  function elementFrags(el, k) {
    const a = ANIMS[k % ANIMS.length];
    const t = (el.type || "text").toLowerCase();
    if (t === "bullets" || t === "list") return [`<ul class="bul">` + (el.items || []).map((x) => `<li class="frag a-left">${inlineMd(x)}</li>`).join("") + `</ul>`];
    if (t === "steps") return [(el.title ? `<div class="frag a-fade"><b>${inlineMd(el.title)}</b></div>` : "") + `<ol class="stp">` + (el.items || []).map((x) => `<li class="frag a-up">${inlineMd(x)}</li>`).join("") + `</ol>`];
    if (t === "table") return [`<table class="dt frag a-zoom"><thead><tr>${(el.headers || []).map((x) => `<th>${inlineMd(x)}</th>`).join("")}</tr></thead><tbody>` + (el.rows || []).map((r) => `<tr class="frag a-left">${r.map((c) => `<td>${inlineMd(c)}</td>`).join("")}</tr>`).join("") + `</tbody></table>`];
    if (t === "formula") return [`<div class="formula frag a-zoom">$$${E(el.latex || el.text || "")}$$${el.caption ? `<div class="cap">${inlineMd(el.caption)}</div>` : ""}</div>`];
    if (t === "graph") return [`<div class="graph frag a-fade">${graphSVG(el)}</div>` + (el.caption ? `<div class="frag a-up" style="text-align:center;font-size:.85em;color:#667">${inlineMd(el.caption)}</div>` : "")];
    if (t === "callout" || t === "tip" || t === "example" || t === "warning" || t === "key") {
      const st = el.style || (t === "callout" ? "tip" : t);
      const ic = { tip: "💡", warning: "⚠️", example: "✏️", key: "🔑", exam: "🎯" }[st] || "💡";
      return [`<div class="callout c-${st} frag a-pop"><b>${ic} ${inlineMd(el.title || st[0].toUpperCase() + st.slice(1))}</b><div>${inlineMd(el.text || "")}</div></div>`];
    }
    if (t === "question" || t === "yourturn") return [`<div class="yourturn frag a-pop"><b>🙋 Your turn:</b> ${inlineMd(el.text || el.question || "")}</div>`, el.answer ? `<div class="yourturn frag a-up"><div class="ans">✅ ${inlineMd(el.answer)}</div></div>` : ""];
    if (t === "image") return [`<img class="simg frag a-zoom" src="${E(el.src)}">`];
    if (t === "bar" || t === "barchart") {
      const mx = Math.max(...el.values || [1]);
      return [`<div class="frag a-fade"><div class="bars">` + (el.labels || []).map((l, i) => `<div class="b" style="height:${el.values[i] / mx * 100 || 0}%;animation-delay:${i * 0.15}s"><em>${E(el.values[i])}</em><span>${E(l)}</span></div>`).join("") + `</div></div>`];
    }
    if (t === "heading") return [`<div class="frag ${a}" style="font-size:1.3em;font-weight:800;color:var(--d1)">${inlineMd(el.text)}</div>`];
    if (t === "twocol" || t === "columns") return [`<div class="twocol">` + (el.columns || []).map((c) => `<div class="frag a-up">${c.title ? `<b>${inlineMd(c.title)}</b><br>` : ""}${inlineMd(c.text || (c.items || []).map((x) => "• " + x).join("\n"))}</div>`).join("") + `</div>`];
    return [`<div class="frag ${a}">${inlineMd(el.text || "")}</div>`];
  }
  function slideHTML(sl, i, deck) {
    if ((sl.layout || "") === "title" || i === 0 && sl.layout !== "content" && !(sl.items || []).length) {
      return `<section class="slide title-slide"><div class="orb" style="width:40cqh;height:40cqh;right:-8cqh;top:-10cqh"></div><div class="orb" style="width:22cqh;height:22cqh;right:20cqh;bottom:-6cqh;animation-delay:1.5s"></div>
      <div class="badge frag a-pop shown">${E(sl.kicker || deck.badge || "AQA GCSE Maths")}</div><div class="big frag a-up shown">${inlineMd(sl.title || deck.title)}</div><div class="sub frag a-up">${inlineMd(sl.subtitle || deck.subtitle || "")}</div></section>`;
    }
    const main = (sl.items || []).map((el, k) => elementFrags(el, k).join("")).join("");
    const tips = (sl.tips || []).map((tp) => {
      const o = typeof tp === "string" ? { kind: "tip", text: tp } : tp;
      const kind = o.kind || o.type || "tip";
      const lab = { tip: "💡 Tip", warning: "⚠️ Watch out", exam: "🎯 Exam tip", key: "🔑 Remember" }[kind] || "💡 Tip";
      return `<div class="tipcard tip-${E(kind)} frag a-left"><b>${lab}</b>${inlineMd(o.text)}</div>`;
    }).join("");
    return `<section class="slide">${sl.kicker ? `<div class="s-kicker">${E(sl.kicker)}</div>` : ""}<div class="s-head"><div class="s-num">${i}</div><div class="s-title">${inlineMd(sl.title || "")}</div></div>
      <div class="s-body"><div class="s-main">${main}</div>${tips ? `<div class="s-side">${tips}</div>` : ""}</div></section>`;
  }
  function typeset(root) {
    try {
      if (G.renderMathInElement) G.renderMathInElement(root, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }, { left: "\\(", right: "\\)", display: false }, { left: "\\[", right: "\\]", display: true }], throwOnError: false });
    } catch (e) {
    }
  }
  function mount(deck, root, opts = {}) {
    const theme = "theme-" + (deck.theme || "violet");
    if (opts.print) {
      root.innerHTML = (deck.slides || []).map((s, i) => `<div class="deck ${theme}" style="margin-bottom:14px;page-break-after:always;break-after:page">${slideHTML(s, i, deck).replace('class="slide', 'class="slide on')}</div>`).join("");
      root.querySelectorAll(".frag").forEach((f) => f.classList.add("shown"));
      root.querySelectorAll(".slide").forEach((s) => s.style.animation = "none");
      typeset(root);
      return {};
    }
    root.innerHTML = `<div class="deck ${theme} ${opts.full ? "full" : ""}" tabindex="0">${(deck.slides || []).map((s, i) => slideHTML(s, i, deck)).join("")}<div class="ctrl"><span class="cnt"></span><button data-a="prev" title="Back (←)">◀</button><button data-a="next" title="Next (→ / space)">▶</button>${opts.onFull ? '<button data-a="full" title="Present full screen">⛶</button>' : ""}</div><div class="progress"></div></div>`;
    typeset(root);
    const D = root.querySelector(".deck");
    const slides = [...D.querySelectorAll(".slide")];
    let si = 0;
    const frags = (s) => [...s.querySelectorAll(".frag")];
    function show(i, toEnd) {
      si = Math.max(0, Math.min(slides.length - 1, i));
      slides.forEach((s, k) => s.classList.toggle("on", k === si));
      const fr = frags(slides[si]);
      fr.forEach((f) => f.classList.toggle("shown", !!toEnd || f.closest(".title-slide") && f.matches(".badge,.big")));
      if (!toEnd) {
        const first = fr.find((f) => !f.classList.contains("shown"));
        if (first && !slides[si].classList.contains("title-slide")) first.classList.add("shown");
      }
      update();
    }
    function update() {
      D.querySelector(".cnt").textContent = si + 1 + " / " + slides.length;
      const fr = frags(slides[si]);
      const done = fr.filter((f) => f.classList.contains("shown")).length;
      const tot = slides.length;
      D.querySelector(".progress").style.width = (si + (fr.length ? done / fr.length : 1)) / tot * 100 + "%";
    }
    function next() {
      const fr = frags(slides[si]).filter((f) => !f.classList.contains("shown") && f.offsetParent !== null || !f.classList.contains("shown"));
      const n = frags(slides[si]).find((f) => !f.classList.contains("shown"));
      if (n) {
        n.classList.add("shown");
        update();
      } else if (si < slides.length - 1) show(si + 1);
    }
    function prev() {
      const sh = frags(slides[si]).filter((f) => f.classList.contains("shown"));
      const min = slides[si].classList.contains("title-slide") ? 2 : 1;
      if (sh.length > min) {
        sh[sh.length - 1].classList.remove("shown");
        update();
      } else if (si > 0) show(si - 1, true);
    }
    D.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) {
        e.stopPropagation();
        if (b.dataset.a === "next") next();
        if (b.dataset.a === "prev") prev();
        if (b.dataset.a === "full") opts.onFull();
        return;
      }
      next();
    });
    D.addEventListener("keydown", (e) => {
      if (["ArrowRight", " ", "PageDown", "Enter"].includes(e.key)) {
        e.preventDefault();
        next();
      }
      if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) {
        e.preventDefault();
        prev();
      }
      if (e.key === "Home") show(0);
    });
    if (opts.full) document.addEventListener("keydown", (e) => {
      if (document.activeElement !== D) D.dispatchEvent(new KeyboardEvent("keydown", { key: e.key }));
    });
    show(0);
    if (opts.focus !== false) setTimeout(() => D.focus(), 50);
    return { next, prev, show, el: D };
  }
  G.Deck = { mount, graphSVG, samplePaths };
})(typeof window !== "undefined" ? window : globalThis);
