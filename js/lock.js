// Access lock for Kinza's Maths Studio.
//  - APP codes unlock the whole app WITHOUT the AI tools.
//  - FULL codes unlock the whole app AND the AI tools.
// The salted code hashes live in ONE separate file, codes.json (managed with tools/codes.js).
// Each device stores only the salted hash of the code it used (localStorage "nms.access").
// On every load the stored hash is re-checked against codes.json (fetched network-first),
// so a revoked code re-locks that device the next time the device is online.
// Each code also has a ROLE: "tutor" codes see the full edition (AQA past papers + AQA-style papers);
// every other code ("student", the default when a role is missing) sees ONLY the AQA-style original papers.
// There is no grandfathering: a device without a valid stored hash always sees the access screen.
const Access = /* @__PURE__ */ (() => {
  const LS = "nms.access";
  const CACHE = "nms.codesCache";
  const AI_LOCKED_MSG = "AI tools are part of the paid plan — ask your tutor for an unlock code.";
  let level = null; // null = locked, "app" = app only, "full" = app + AI
  let codes = null; // parsed codes.json
  let role = null; // null = locked, "student" or "tutor"
  const enc = new TextEncoder();
  async function sha(s) {
    const buf = await crypto.subtle.digest("SHA-256", enc.encode(s));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  function normalize(code) {
    return String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  }
  const lsGet = (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  };
  const lsSet = (k, v) => {
    try {
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
    } catch (e) {
    }
  };
  function validList(j) {
    return j && typeof j.salt === "string" && Array.isArray(j.codes);
  }
  // Network-first (bypassing the HTTP cache); falls back to the last good copy when offline.
  async function loadCodes() {
    try {
      const r = await fetch("codes.json?t=" + Date.now(), { cache: "no-store" });
      if (r.ok) {
        const j = await r.json();
        if (validList(j)) {
          codes = j;
          lsSet(CACHE, JSON.stringify(j));
          return codes;
        }
      }
    } catch (e) {
    }
    try {
      const j = JSON.parse(lsGet(CACHE) || "null");
      if (validList(j)) codes = j;
    } catch (e) {
    }
    return codes;
  }
  // Active entry whose hash matches, or null.
  function findActive(hash) {
    if (!codes || !hash) return null;
    return codes.codes.find((c) => c && c.hash === hash && c.status !== "revoked" && (c.type === "app" || c.type === "full")) || null;
  }
  async function hashOf(code) {
    if (!codes) return null;
    const n = normalize(code);
    if (n.length < 6) return null;
    return sha(codes.salt + "|code|" + n);
  }
  // Decide the level from the stored hash and the current codes list.
  function evaluate() {
    const saved = lsGet(LS);
    const entry = findActive(saved);
    level = entry ? entry.type : null;
    role = entry ? entry.role === "tutor" ? "tutor" : "student" : null;
    return level;
  }
  async function init() {
    lsSet("nms.aiUnlock", null); // old AI-only key (never released) grants nothing
    await loadCodes();
    return evaluate();
  }
  // Try a code. Returns "full", "app" or null. An APP code never downgrades a FULL device.
  async function tryCode(code) {
    await loadCodes();
    const hsh = await hashOf(code);
    const entry = findActive(hsh);
    if (!entry) {
      evaluate();
      return null;
    }
    // An APP code never downgrades a FULL device, and a student code never replaces a tutor code on a device.
    const r = entry.role === "tutor" ? "tutor" : "student";
    if (level === "full" && entry.type === "app" || role === "tutor" && r === "student") return level;
    lsSet(LS, entry.hash);
    level = entry.type;
    role = r;
    return level;
  }
  // Re-check the stored hash against the latest codes.json (e.g. when the tab becomes visible again).
  async function recheck() {
    const before = level, roleBefore = role;
    await loadCodes();
    evaluate();
    return { before, after: level, roleBefore, roleAfter: role };
  }
  function lockDevice() {
    lsSet(LS, null);
    level = null;
    role = null;
  }
  // A signed-in account (js/account.js) overrides the device code: { level: "app"|"full", role: "student"|"tutor" }.
  let acct = null;
  const lv = () => (acct ? acct.level : level), rl = () => (acct ? acct.role : role);
  const appUnlocked = () => lv() === "app" || lv() === "full";
  const aiUnlocked = () => lv() === "full";
  const setAccount = (a) => { acct = a || null; };
  return { init, tryCode, recheck, lockDevice, appUnlocked, aiUnlocked, setAccount, AI_LOCKED_MSG, get level() {
    return lv();
  }, get role() {
    return rl();
  }, get deviceRole() {
    return role;
  }, get deviceLevel() {
    return level;
  }, isTutor: () => rl() === "tutor" };
})();
// Used by the AI layer.
const AILock = { isUnlocked: () => Access.aiUnlocked(), LOCKED_MSG: Access.AI_LOCKED_MSG };
