(function() {
  if (!Object.hasOwn) Object.hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  if (!Array.prototype.at) Object.defineProperty(Array.prototype, "at", { value: function(n) {
    n = Math.trunc(n) || 0;
    if (n < 0) n += this.length;
    return this[n];
  }, configurable: true, writable: true });
  if (!String.prototype.at) Object.defineProperty(String.prototype, "at", { value: function(n) {
    n = Math.trunc(n) || 0;
    if (n < 0) n += this.length;
    return this[n];
  }, configurable: true, writable: true });
  if (!Array.prototype.findLast) Object.defineProperty(Array.prototype, "findLast", { value: function(f, t) {
    for (let i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return this[i];
  }, configurable: true, writable: true });
  if (!Array.prototype.findLastIndex) Object.defineProperty(Array.prototype, "findLastIndex", { value: function(f, t) {
    for (let i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return i;
    return -1;
  }, configurable: true, writable: true });
  if (!Promise.withResolvers) Promise.withResolvers = function() {
    let resolve, reject;
    const promise = new this((a, b) => {
      resolve = a;
      reject = b;
    });
    return { promise, resolve, reject };
  };
  if (!window.structuredClone) window.structuredClone = (v) => JSON.parse(JSON.stringify(v));
})();
window.IS_WEB = true;
const WEB = (() => {
  const LS_SETTINGS = "nms.settings";
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      const r = indexedDB.open("nimrahs-maths-studio", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv");
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function idbGet(k) {
    try {
      const d = await db();
      return await new Promise((res, rej) => {
        const t = d.transaction("kv").objectStore("kv").get(k);
        t.onsuccess = () => res(t.result);
        t.onerror = () => rej(t.error);
      });
    } catch (e) {
      try {
        return JSON.parse(localStorage.getItem("nms.kv." + k));
      } catch (x) {
        return void 0;
      }
    }
  }
  async function idbSet(k, v) {
    try {
      const d = await db();
      return await new Promise((res, rej) => {
        const tx = d.transaction("kv", "readwrite");
        tx.objectStore("kv").put(v, k);
        tx.oncomplete = () => res(true);
        tx.onerror = () => rej(tx.error);
      });
    } catch (e) {
      try {
        localStorage.setItem("nms.kv." + k, JSON.stringify(v));
      } catch (x) {
      }
      return true;
    }
  }
  function pick(accept, multiple) {
    return new Promise((res) => {
      const i = document.createElement("input");
      i.type = "file";
      i.accept = accept;
      if (multiple) i.multiple = true;
      i.style.display = "none";
      let done = false;
      const fin = (v) => {
        if (done) return;
        done = true;
        i.remove();
        res(v);
      };
      i.addEventListener("change", () => fin([...i.files || []]));
      window.addEventListener("focus", () => setTimeout(() => {
        if (!i.files || !i.files.length) fin([]);
      }, 1200), { once: true });
      document.body.append(i);
      i.click();
    });
  }
  const readAs = (f, how) => new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => res(fr.result);
    fr.onerror = () => rej(fr.error);
    fr[how](f);
  });
  async function fileToImage(f) {
    let mime = f.type || "image/" + (f.name.split(".").pop() || "png").toLowerCase().replace("jpg", "jpeg");
    let dataUrl = await readAs(f, "readAsDataURL");
    if (/heic|heif/i.test(mime) || /\.hei[cf]$/i.test(f.name)) {
      try {
        const img = await new Promise((res, rej) => {
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = rej;
          im.src = dataUrl;
        });
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        c.getContext("2d").drawImage(img, 0, 0);
        dataUrl = c.toDataURL("image/jpeg", 0.85);
        mime = "image/jpeg";
      } catch (e) {
        mime = "image/heic";
      }
    }
    return { name: f.name, mime, base64: dataUrl.split(",")[1] };
  }
  function download(name, blob) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.style.display = "none";
    document.body.append(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 4e3);
  }
  function b64ToBytes(b64) {
    return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  }
  function bytesToB64(buf) {
    const u = new Uint8Array(buf);
    let s = "";
    for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768));
    return btoa(s);
  }
  function openTab(url) {
    const w = window.open(url, "_blank", "noopener");
    if (!w) {
      if (typeof toast === "function") toast("Your browser blocked a new tab. Allow pop-ups for this site, or ⌘-click the button.", "bad");
    }
    return !!w;
  }
  let lastClickAt = 0;
  document.addEventListener("click", () => lastClickAt = Date.now(), true);
  function printHtml(html) {
    return new Promise((res) => {
      const fr = document.createElement("iframe");
      fr.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden";
      document.body.append(fr);
      const d = fr.contentDocument;
      d.open();
      d.write(html);
      d.close();
      const go = () => {
        setTimeout(() => {
          try {
            fr.contentWindow.focus();
            fr.contentWindow.print();
          } catch (e) {
            const w = window.open(URL.createObjectURL(new Blob([html], { type: "text/html" })), "_blank");
          }
          setTimeout(() => fr.remove(), 6e4);
          res(true);
        }, 700);
      };
      if (d.readyState === "complete") go();
      else fr.onload = go;
    });
  }
  function present(html) {
    const ov = document.createElement("div");
    ov.className = "web-present";
    ov.style.cssText = "position:fixed;inset:0;z-index:9999;background:#111;display:flex;flex-direction:column";
    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;gap:8px;justify-content:flex-end;padding:6px 10px;background:#000";
    const mk = (t, f) => {
      const b = document.createElement("button");
      b.textContent = t;
      b.className = "btn sm line";
      b.style.cssText = "background:#222;color:#fff;border-color:#444";
      b.onclick = f;
      bar.append(b);
      return b;
    };
    const fr = document.createElement("iframe");
    fr.style.cssText = "flex:1;border:0;width:100%;background:#111";
    fr.setAttribute("sandbox", "allow-scripts allow-same-origin");
    fr.srcdoc = html;
    const close = () => {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      }
      ov.remove();
      document.removeEventListener("keydown", esc);
    };
    const esc = (e) => {
      if (e.key === "Escape" && !(document.fullscreenElement || document.webkitFullscreenElement)) close();
    };
    mk("⛶ Full screen", () => {
      const f = ov.requestFullscreen || ov.webkitRequestFullscreen;
      if (f) f.call(ov);
    });
    mk("✕ Close (Esc)", close);
    ov.append(bar, fr);
    document.body.append(ov);
    document.addEventListener("keydown", esc);
    fr.onload = () => {
      try {
        fr.contentWindow.focus();
      } catch (e) {
      }
    };
    return true;
  }
  const api = {
    async loadData() {
      const get = async (f) => {
        const r = await fetch("data/" + f, { cache: "no-cache" });
        if (!r.ok) throw new Error("Could not load " + f);
        return r.json();
      };
      const opt = async (f, dflt) => {
        try {
          const r = await fetch("data/" + f, { cache: "no-cache" });
          return r.ok ? await r.json() : dflt;
        } catch (e) {
          return dflt;
        }
      };
      // edition: "full" (AQA past papers + original bank) or "student" (original bank only; AQA files are never fetched)
      // The access code's role decides the edition: tutor codes see the full edition, every other code the student edition.
      // data/edition.json {"edition":"student"} can force the student edition for everyone.
      const forced = (await opt("edition.json", {})).edition === "student";
      const edition = !forced && typeof Access !== "undefined" && Access.isTutor() ? "full" : "student";
      const student = edition === "student";
      const [spec, papers, questions, videos, oq, op] = await Promise.all([get(student ? "spec_student.json" : "spec.json").catch(() => get("spec.json")), student ? { papers: [], reports: [], snapshots: [] } : get("papers.json"), student ? [] : get("questions.json"), get("videos.json"), opt("original_questions.json", []), opt("original_papers.json", { papers: [] })]);
      const extra = student ? { papers: [], questions: [] } : await idbGet("extra") || { papers: [], questions: [] };
      return { spec, papers, questions, videos, extra, edition, originals: { questions: oq, papers: op.papers || [] }, dataDir: "", extraDir: "" };
    },
    async storeGet() {
      const st = await idbGet("store") || {};
      try {
        const s = JSON.parse(localStorage.getItem(LS_SETTINGS) || "null");
        if (s) st.settings = s;
      } catch (e) {
      }
      return st;
    },
    async storeSet(obj) {
      const copy = Object.assign({}, obj);
      const settings = copy.settings;
      delete copy.settings;
      try {
        localStorage.setItem(LS_SETTINGS, JSON.stringify(settings || {}));
      } catch (e) {
      }
      await idbSet("store", JSON.parse(JSON.stringify(copy)));
      return true;
    },
    openPdf(name, page) {
      if (typeof S !== "undefined" && S.edition === "student" && !/^original\//.test(name)) return Promise.resolve({ ok: false });
      const hash = page ? "#page=" + page : "";
      if (/^import-/.test(name)) {
        const w = window.open("", "_blank");
        idbGet("pdf:" + name).then((b64) => {
          if (!b64) {
            if (w) w.close();
            return toast("That PDF is no longer saved in this browser.", "bad");
          }
          const url = URL.createObjectURL(new Blob([b64ToBytes(b64)], { type: "application/pdf" }));
          if (w) w.location.href = url + hash;
          else location.href = url;
        });
        return Promise.resolve({ ok: true });
      }
      if (/^original\/pdfs\/[\w.-]+\.pdf$/.test(name)) openTab("data/" + name + hash);
      else openTab("data/pdfs/" + encodeURIComponent(name) + hash);
      return Promise.resolve({ ok: true });
    },
    async revealPdf(name) {
      return api.openPdf(name);
    },
    async showFile() {
      return true;
    },
    async pickImage() {
      const fs = await pick("image/*,.heic,.heif", false);
      return fs[0] ? fileToImage(fs[0]) : null;
    },
    async pickText() {
      const fs = await pick(".txt,.md,.html,.htm,.json,text/plain,text/html,application/json", false);
      if (!fs[0]) return null;
      return { name: fs[0].name, text: await readAs(fs[0], "readAsText") };
    },
    async clipboardImage(ev) {
      const items = ev && ev.clipboardData ? [...ev.clipboardData.items] : null;
      if (items) {
        const it = items.find((i) => i.type.startsWith("image/"));
        if (it) {
          const f = it.getAsFile();
          return fileToImage(new File([f], "pasted.png", { type: f.type }));
        }
      }
      try {
        if (navigator.clipboard && navigator.clipboard.read) {
          for (const ci of await navigator.clipboard.read()) {
            const t = ci.types.find((x) => x.startsWith("image/"));
            if (t) {
              const b = await ci.getType(t);
              return fileToImage(new File([b], "pasted.png", { type: t }));
            }
          }
        }
      } catch (e) {
      }
      return null;
    },
    async saveFile({ defaultName, content, encoding, filters }) {
      const ext = (defaultName.split(".").pop() || "").toLowerCase();
      const type = { ics: "text/calendar", html: "text/html", json: "application/json", pdf: "application/pdf", txt: "text/plain" }[ext] || "application/octet-stream";
      const blob = new Blob([encoding === "base64" ? b64ToBytes(content) : content], { type });
      download(defaultName, blob);
      return defaultName + " (in your Downloads folder)";
    },
    async openUrl(url) {
      if (/^(https?:|mailto:)/.test(url)) {
        if (/^mailto:/.test(url)) location.href = url;
        else openTab(url);
      }
      return true;
    },
    async pdfFromHtml({ html, defaultName, landscape }) {
      html = html.replace("</head>", `<style>@page{size:A4 ${landscape ? "landscape" : "portrait"}}</style><title>${(defaultName || "").replace(/</g, "")}</title></head>`);
      await printHtml(html);
      if (typeof toast === "function") toast("In the print window choose “Save as PDF” (bottom-left on a Mac).", "ok");
      return null;
    },
    async present(html) {
      return present(html);
    },
    async readAsset(rel) {
      const r = await fetch(rel.replace(/^renderer\//, ""));
      return r.text();
    },
    async readAssetB64(rel) {
      const r = await fetch(rel.replace(/^renderer\//, ""));
      return bytesToB64(await r.arrayBuffer());
    },
    async ai(req) {
      if (typeof AILock === "undefined" || !AILock.isUnlocked()) return { ok: false, code: "LOCKED", error: "AI tools are part of the paid plan — ask your tutor for an unlock code." };
      let settings = {};
      try {
        settings = JSON.parse(localStorage.getItem(LS_SETTINGS) || "{}") || {};
      } catch (e) {
      }
      try {
        return { ok: true, ...await AI.callAI(settings, req) };
      } catch (err) {
        return { ok: false, error: err.message || String(err), code: err.code || "ERR" };
      }
    },
    async ytSearch(q) {
      return { ok: false, web: true, url: "https://www.youtube.com/results?search_query=" + encodeURIComponent(q), error: "Opening YouTube search in a new tab." };
    },
    async checkNewPapers() {
      const PAGE = "https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/assessment-resources";
      return { ok: false, code: "WEB_AQA", error: "In the browser version the AQA website cannot be read directly (AQA blocks it). This website already includes every paper up to November 2025. When newer papers appear, press “Open AQA papers page”, download the PDF, then use “Add a paper PDF myself”.", url: PAGE };
    },
    async saveExtra(extra) {
      await idbSet("extra", JSON.parse(JSON.stringify(extra)));
      return true;
    },
    async saveImage(name, b64) {
      return "data:image/png;base64," + b64;
    },
    async readExtraPdf(name) {
      return idbGet("pdf:" + name);
    },
    async importPdf() {
      const fs = await pick("application/pdf,.pdf", true);
      const out = [];
      for (const f of fs) {
        const n = "import-" + Date.now() + "-" + f.name.replace(/[^\w.-]/g, "_");
        await idbSet("pdf:" + n, bytesToB64(await readAs(f, "readAsArrayBuffer")));
        out.push({ file: n, original: f.name });
      }
      return out;
    },
    onPapersProgress() {
    }
  };
  return { api, idbGet, idbSet };
})();
window.api = WEB.api;
