// Every subject bank in the browser (Puppeteer): Questions-by-topic cards show the question (image or its text), never a broken image,
// for a free student and for a tutor; the hint ladder shows a loading line, then its steps.
// Local: NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/content-e2e.js
// Live check: LIVE=https://…/ ADM_EMAIL=… ADM_PW=… node test/content-e2e.js   (never prints passwords or keys)
const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const crypto = require('crypto');
const path = require('path');
const ADMIN = process.env.ADM_EMAIL || 'kinza.admin@preview.kms';
const ADMIN_PW = process.env.ADM_PW || process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
let BASE = process.env.LIVE || '', srv, pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; console.log('PASS', msg); } else { fail++; console.log('FAIL', msg); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function startServer() {
  const port = 9100 + Math.floor(Math.random() * 300);
  BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW };
  delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
}
async function signIn(browser, signup) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('dialog', (d) => d.accept());
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#acct-email');
  if (signup) { await page.click('#acct-switch'); await page.type('#acct-name', 'Sweep'); await page.type('#acct-email', 'sweep-' + crypto.randomBytes(3).toString('hex') + '@demo.test'); await page.type('#acct-password', crypto.randomBytes(9).toString('hex')); }
  else { await page.type('#acct-email', ADMIN); await page.type('#acct-password', ADMIN_PW); }
  await page.click('#acct-submit');
  await page.waitForFunction(() => window.__ready === true, { timeout: 90000 }); await sleep(500);
  await page.evaluate(() => { const m = document.getElementById('modal'); if (m && !m.classList.contains('hidden')) closeModal(); });
  return page;
}
async function sweep(page, who) {
  const subs = await page.evaluate(() => Object.keys(Banks.GROUP_OF).filter((s) => s !== 'maths'));
  const bad = [];
  let cards = 0, imgs = 0, texts = 0;
  for (const s of subs) {
    await page.evaluate((s) => Banks.open(s), s);
    await page.waitForSelector('#sci-tab-questions', { timeout: 60000 });
    await page.click('#sci-tab-questions');
    await page.waitForSelector('.sci-q', { timeout: 60000 }).catch(() => {});
    // load every image now (they are lazy), then wait for each to finish
    await page.evaluate(() => document.querySelectorAll('img.qimg').forEach((i) => { i.loading = 'eager'; }));
    await page.waitForFunction(() => [...document.querySelectorAll('img.qimg')].every((i) => i.complete), { timeout: 60000 }).catch(() => {});
    await sleep(200);
    const r = await page.evaluate(() => [...document.querySelectorAll('.sci-q')].map((c) => {
      const im = [...c.querySelectorAll('.qbody img.qimg')], tx = c.querySelector('.qbody .qtext');
      return { id: c.dataset.qid, n: im.length, okImgs: im.filter((i) => i.complete && i.naturalWidth > 0).length, broken: im.filter((i) => i.complete && i.naturalWidth === 0).length, text: tx ? tx.textContent.trim().length : 0 };
    }));
    if (!r.length) bad.push(s + ': no question cards');
    for (const c of r) { cards++; imgs += c.okImgs; if (c.text) texts++; if (c.broken || (c.okImgs === 0 && c.text < 8)) bad.push(s + ' ' + c.id + ' (' + c.broken + ' broken, ' + c.okImgs + ' ok, text ' + c.text + ')'); }
  }
  ok(bad.length === 0, who + ': ' + subs.length + ' subjects, ' + cards + ' question cards all show the question (' + imgs + ' images loaded, ' + texts + ' as text)' + (bad.length ? ' — ' + bad.length + ' bad, e.g. ' + bad.slice(0, 4).join(' | ') : ''));
  return subs.length;
}
(async () => {
  if (!BASE) await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    const s = await signIn(browser, true);
    const n = await sweep(s, 'free student');
    ok(n === 29, 'all 29 subject banks reachable (plus Maths)');
    // Chemistry C3, Higher — the reported view
    await s.evaluate(() => Banks.open('chemistry')); await s.waitForSelector('#sci-tab-questions'); await s.click('#sci-tab-questions'); await s.waitForSelector('.sci-q');
    await s.select('#sci-unit', 'C3').catch(() => {}); await s.select('#sci-tier', 'Higher').catch(() => {}); await sleep(500);
    await s.evaluate(() => document.querySelectorAll('img.qimg').forEach((i) => { i.loading = 'eager'; }));
    await s.waitForFunction(() => [...document.querySelectorAll('img.qimg')].every((i) => i.complete), { timeout: 30000 }).catch(() => {});
    const c3 = await s.evaluate(() => [...document.querySelectorAll('.sci-q')].map((c) => [...c.querySelectorAll('img.qimg')].every((i) => i.naturalWidth > 0) && c.querySelectorAll('img.qimg').length > 0));
    ok(c3.length > 0 && c3.every(Boolean), 'Chemistry C3 Higher (free sample): every question image shows (' + c3.length + ' questions)');
    // hint ladder: loading line, then the three steps
    await s.evaluate(() => go('study')); await s.waitForFunction(() => document.getElementById('main').dataset.ready === '1', { timeout: 60000 });
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; document.querySelector('#study-tabs [data-tab="practice"]').click(); });
    await s.waitForFunction(() => document.getElementById('main').dataset.ready === '1', { timeout: 60000 });
    await s.evaluate(() => document.getElementById('hint-solution').click());
    const sawLoading = await s.evaluate(() => !!document.querySelector('#hint-ladder .hint-loading'));
    await s.waitForFunction(() => document.querySelectorAll('#hint-ladder .hint-step').length === 3, { timeout: 30000 }).catch(() => {});
    const st = await s.evaluate(() => ({ n: document.querySelectorAll('#hint-ladder .hint-step').length, loading: !!document.querySelector('#hint-ladder .hint-loading'), text: document.getElementById('hint-ladder').textContent }));
    ok(sawLoading, 'hint ladder shows a loading line straight away');
    ok(st.n === 3 && !st.loading && /Worked solution/.test(st.text), 'then the nudge, strategy and worked solution (loading line gone)');
    ok(s.errors.length === 0, 'no page errors (student)' + (s.errors.length ? ': ' + s.errors[0] : ''));
    const a = await signIn(browser, false);
    await sweep(a, 'tutor');
    // Sign out is in the sidebar's Account section and works
    for (const [pg, who] of [[s, 'student'], [a, 'tutor']]) {
      const vis = await pg.evaluate(() => { const b = document.getElementById('nav-signout'); if (!b) return false; const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0 && /Sign out/.test(b.textContent); });
      ok(vis, 'Sign out button is in the sidebar Account section (' + who + ')');
    }
    await s.evaluate(() => document.getElementById('nav-signout').click());
    await s.waitForSelector('#acct-email', { visible: true, timeout: 30000 }).catch(() => {});
    ok(await s.evaluate(() => !!document.querySelector('#acct-email') && !document.getElementById('nav-signout')), 'clicking Sign out returns to the sign-in screen');
    ok(a.errors.length === 0, 'no page errors (tutor)' + (a.errors.length ? ': ' + a.errors[0] : ''));
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  await browser.close(); if (srv) srv.kill();
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
