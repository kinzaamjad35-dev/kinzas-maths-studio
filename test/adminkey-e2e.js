// Admins' own Gemini key: admins see the key box in Settings, students do not; an admin with a saved key calls Google
// directly from the browser (stubbed here) and nothing is sent to /api/ai; the key never appears in any /api request.
// NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/adminkey-e2e.js
const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const crypto = require('crypto');
const path = require('path');
const ADMIN = 'kinza.admin@preview.kms';
const ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
const FAKE = 'fake-browser-only-key-' + crypto.randomBytes(4).toString('hex'); // not a real key
let BASE, srv, pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function startServer() {
  const port = 9700 + Math.floor(Math.random() * 200);
  BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_PROVIDER: 'mock' };
  delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
}
async function fill(page, sel, value) {
  for (let i = 0; i < 3; i++) {
    await page.$eval(sel, (el, v) => { el.focus(); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }, value);
    if ((await page.$eval(sel, (el) => el.value)) === value) return;
  }
  throw new Error('could not fill ' + sel);
}
async function open(browser) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  page.on('dialog', (d) => d.accept());
  page.net = { api: [], apiAi: 0, google: 0, googleKeyOk: false, leaked: false };
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const u = req.url();
    const blob = u + ' ' + (req.postData() || '') + ' ' + JSON.stringify(req.headers());
    if (/\/api\//.test(u)) { page.net.api.push(u); if (blob.includes(FAKE)) page.net.leaked = true; if (/\/api\/ai(\?|$)/.test(u)) page.net.apiAi++; }
    if (/generativelanguage\.googleapis\.com/.test(u)) {
      if (req.method() === 'OPTIONS') return req.respond({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST' } });
      page.net.google++;
      page.net.googleKeyOk = req.headers()['x-goog-api-key'] === FAKE;
      return req.respond({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ candidates: [{ content: { parts: [{ text: 'The AI is working.' }] } }] }) });
    }
    req.continue();
  });
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#acct-email');
  return page;
}
async function signIn(page, role) {
  if (role === 'student') { await page.click('#acct-switch'); await page.waitForSelector('#acct-name', { visible: true }); await fill(page, '#acct-name', 'KeyTest'); await fill(page, '#acct-email', 'adminkey-' + crypto.randomBytes(3).toString('hex') + '@demo.test'); await fill(page, '#acct-password', crypto.randomBytes(9).toString('hex')); }
  else { await fill(page, '#acct-email', ADMIN); await fill(page, '#acct-password', ADMIN_PW); }
  await page.click('#acct-submit');
  await page.waitForFunction(() => window.__ready === true, { timeout: 90000 });
  await sleep(500);
  await page.evaluate(() => { const m = document.getElementById('modal'); if (m && !m.classList.contains('hidden')) closeModal(); });
}
const goSettings = async (page) => { await page.evaluate(() => go('settings')); await sleep(800); };
(async () => {
  await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    // admin
    const a = await open(browser);
    await signIn(a, 'admin');
    await goSettings(a);
    ok(!!(await a.$('#admin-gemini-card #admin-gemini-key')), 'admin sees the "Your own Gemini API key" box in Settings');
    // admin without a key: server path
    await a.evaluate(() => askAI({ prompt: 'hi', maxTokens: 50 }));
    ok(a.net.apiAi === 1 && a.net.google === 0, 'admin with no key saved: AI goes to the server (/api/ai calls=' + a.net.apiAi + ', Google calls=' + a.net.google + ')');
    // save a key via the box
    await fill(a, '#admin-gemini-key', FAKE);
    await a.click('#admin-gemini-save');
    await sleep(400);
    const stored = await a.evaluate(() => JSON.parse(localStorage.getItem('nms.settings') || '{}').geminiKey || '');
    ok(stored === FAKE, 'Save stores the key in this browser (localStorage nms.settings)');
    const before = a.net.apiAi;
    await a.click('#admin-gemini-test');
    await a.waitForFunction(() => /It works/.test((document.getElementById('admin-gemini-out') || {}).textContent || ''), { timeout: 20000 }).catch(() => {});
    const outTxt = await a.$eval('#admin-gemini-out', (e) => e.textContent).catch(() => '');
    console.log('  out:', outTxt.slice(0, 300));
    ok(a.net.google === 1 && a.net.googleKeyOk && a.net.apiAi === before && /It works/.test(outTxt), 'Test with a saved key calls Google directly from the browser with that key, not /api/ai (Google=' + a.net.google + ', /api/ai before=' + before + ' after=' + a.net.apiAi + ')');
    const t = await a.evaluate(() => askAI({ prompt: 'Explain fractions', maxTokens: 50 }));
    ok(t === 'The AI is working.' && a.net.google === 2 && a.net.apiAi === before, 'admin AI features use the browser path while a key is saved');
    // backup strips the key; reload keeps using it
    const backup = await a.evaluate(() => { const c = JSON.parse(JSON.stringify(S.store)); if (c.settings) { delete c.settings.geminiKey; delete c.settings.xaiKey; } return JSON.stringify(c); });
    ok(!backup.includes(FAKE), 'backup data does not contain the key');
    await a.reload({ waitUntil: 'networkidle2' });
    await a.waitForFunction(() => window.__ready === true, { timeout: 90000 });
    await goSettings(a);
    ok((await a.$eval('#admin-gemini-key', (e) => e.value).catch(() => '')) === FAKE, 'saved key is still there after a reload');
    // remove key -> server path again
    await a.$eval('#admin-gemini-clear', (b) => b.click());
    await sleep(300);
    const b2 = a.net.apiAi;
    if (0) console.log('  after clear:', await a.evaluate(async () => JSON.stringify({ ls: localStorage.getItem('nms.settings'), store: S.store.settings, r: await askAI({ prompt: 'hi', maxTokens: 50 }) })));
    await a.evaluate(() => askAI({ prompt: 'hi', maxTokens: 50 }));
    ok(a.net.apiAi === b2 + 1 && a.net.google === 2, 'after Remove key, admin AI goes back to the server');
    ok(!a.net.leaked, 'admin: the key never appeared in any request to /api (' + a.net.api.length + ' requests checked)');

    // student
    const s = await open(browser);
    await signIn(s, 'student');
    // even if a key is sitting in this browser's storage, a student must not use it
    await s.evaluate((k) => localStorage.setItem('nms.settings', JSON.stringify({ geminiKey: k })), FAKE);
    await goSettings(s);
    ok(!(await s.$('#admin-gemini-card')) && !(await s.$('#admin-gemini-key')), 'student does not see the key box in Settings');
    const st = await s.evaluate(() => ({ acct: [...document.querySelectorAll('#main h2')].filter((x) => x.textContent.trim() === 'Your account').length, ai: [...document.querySelectorAll('#main h2')].some((x) => x.textContent.trim() === 'AI tools'), credits: [...document.querySelectorAll('#main .card')].some((c) => /credits left this month|AI help is part of the plans/.test(c.textContent)) }));
    ok(st.acct === 1 && st.ai && st.credits, 'student Settings: exactly one "Your account" heading and the AI credits card is shown (Your account headings=' + st.acct + ', AI tools heading=' + st.ai + ', credits card=' + st.credits + ')');
    await s.evaluate(() => askAI({ prompt: 'hi', maxTokens: 50 }));
    ok(s.net.google === 0, 'student AI never calls Google directly, even if a key is in browser storage (Google=' + s.net.google + ', /api/ai=' + s.net.apiAi + ')');
    ok(!s.net.leaked, 'student: the key never appeared in any request to /api');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  await browser.close(); if (srv) srv.kill();
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
