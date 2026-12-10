const AI = /* @__PURE__ */ (() => {
  const PROVIDERS = {
    gemini: { label: "Google Gemini", models: ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"], fallback: "gemini-3.5-flash-lite", base: "https://generativelanguage.googleapis.com/v1beta" },
    xai: { label: "xAI Grok", models: ["grok-4.7", "grok-4.3"], fallback: "grok-4.3", base: "https://api.x.ai/v1" }
  };
  function err(code, message) {
    const e = new Error(message);
    e.code = code;
    return e;
  }
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  async function post(url, headers, body, timeoutMs) {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), timeoutMs || 12e4);
    let res;
    try {
      res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body), signal: ctl.signal });
    } catch (e) {
      clearTimeout(t);
      if (e.name === "AbortError") throw err("TIMEOUT", "The AI took too long to answer. Please try again.");
      throw err("OFFLINE", "Could not reach the AI service. Please check your internet connection.");
    }
    clearTimeout(t);
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch (e) {
    }
    return { status: res.status, json, text, headers: res.headers };
  }
  function classify(status, json, text, provider) {
    const msg = json && json.error && (json.error.message || json.error) || text || "";
    const m = String(msg).slice(0, 300);
    if (status === 429 || /RESOURCE_EXHAUSTED|rate limit|quota/i.test(m)) return err("RATE_LIMIT", "The AI is busy or its usage limit has been reached for the moment. Wait a minute and try again.");
    if (status === 400 && /api key|API_KEY/i.test(m) || status === 401 || status === 403) return err("BAD_KEY", "The AI key saved in Settings was not accepted. Check it in Settings.");
    if (status === 404) return err("BAD_MODEL", "That AI model is not available for your key. Open Settings and choose a different model.");
    if (status >= 500) return err("SERVER", "The AI service is having problems right now. Please try again in a few minutes.");
    return err("ERR", "The AI request failed (" + status + "): " + m);
  }
  function retryDelayMs(json) {
    try {
      const d = (json.error.details || []).find((x) => x.retryDelay);
      if (d) return Math.min(3e4, parseFloat(d.retryDelay) * 1e3);
    } catch (e) {
    }
    return 4e3;
  }
  async function callGemini(s, model, req) {
    const base = s.geminiBase || PROVIDERS.gemini.base;
    const parts = [{ text: req.prompt }];
    for (const im of req.images || []) parts.push({ inline_data: { mime_type: im.mime, data: im.base64 } });
    const body = { contents: [{ role: "user", parts }], generationConfig: { temperature: req.temperature ?? 0.6, maxOutputTokens: req.maxTokens || 8192 } };
    if (req.system) body.systemInstruction = { parts: [{ text: req.system }] };
    if (req.json) body.generationConfig.responseMimeType = "application/json";
    const r = await post(`${base}/models/${encodeURIComponent(model)}:generateContent`, { "x-goog-api-key": s.geminiKey }, body, req.timeoutMs);
    if (r.status !== 200) {
      const e = classify(r.status, r.json, r.text, "gemini");
      e.retryMs = retryDelayMs(r.json);
      throw e;
    }
    const c = r.json && r.json.candidates && r.json.candidates[0];
    if (!c) {
      const fb = r.json && r.json.promptFeedback;
      throw err("EMPTY", "The AI returned no answer" + (fb && fb.blockReason ? " (blocked: " + fb.blockReason + ")" : "") + ". Try rewording.");
    }
    const text = (c.content && c.content.parts || []).map((p) => p.text || "").join("");
    if (!text) throw err("EMPTY", "The AI returned an empty answer. Please try again.");
    return text;
  }
  async function callXai(s, model, req) {
    const base = s.xaiBase || PROVIDERS.xai.base;
    const content = [{ type: "text", text: req.prompt }];
    for (const im of req.images || []) content.push({ type: "image_url", image_url: { url: `data:${im.mime};base64,${im.base64}`, detail: "high" } });
    const messages = [];
    if (req.system) messages.push({ role: "system", content: req.system });
    messages.push({ role: "user", content: req.images && req.images.length ? content : req.prompt });
    const body = { model, messages, temperature: req.temperature ?? 0.6, max_tokens: req.maxTokens || 8192 };
    if (req.json) body.response_format = { type: "json_object" };
    const r = await post(`${base}/chat/completions`, { Authorization: "Bearer " + s.xaiKey }, body, req.timeoutMs);
    if (r.status !== 200) {
      const e = classify(r.status, r.json, r.text, "xai");
      e.retryMs = 3e3;
      throw e;
    }
    const text = r.json && r.json.choices && r.json.choices[0] && r.json.choices[0].message && r.json.choices[0].message.content;
    if (!text) throw err("EMPTY", "The AI returned an empty answer. Please try again.");
    return text;
  }
  async function callAI(settings, req) {
    // Paid-plan lock: never call the AI (and never use a saved key) on a device that has not been unlocked.
    if (typeof AILock === "undefined" || !AILock.isUnlocked()) throw err("LOCKED", "AI tools are part of the paid plan — ask your tutor for an unlock code.");
    const provider = settings.provider || "gemini";
    const P = PROVIDERS[provider];
    if (!P) throw err("ERR", "Unknown AI provider");
    const key = provider === "gemini" ? settings.geminiKey : settings.xaiKey;
    if (!key) throw err("NO_KEY", "No AI key is saved on this device yet. Add it in Settings.");
    let model = (provider === "gemini" ? settings.geminiModel : settings.xaiModel) || P.models[0];
    const fn = provider === "gemini" ? callGemini : callXai;
    let lastErr, usedFallback = false;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const text = await fn(settings, model, req);
        return { text, provider, model, usedFallback };
      } catch (e) {
        lastErr = e;
        if (e.code === "RATE_LIMIT") {
          if (attempt === 0) {
            await sleep(e.retryMs || 4e3);
            continue;
          }
          if (!usedFallback && settings.autoFallback !== false && P.fallback && P.fallback !== model) {
            model = P.fallback;
            usedFallback = true;
            continue;
          }
          break;
        }
        if (e.code === "SERVER" || e.code === "TIMEOUT") {
          if (attempt < 1) {
            await sleep(2500);
            continue;
          }
        }
        break;
      }
    }
    throw lastErr;
  }
  return { callAI, PROVIDERS };
})();
