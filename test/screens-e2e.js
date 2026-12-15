// Every sidebar screen, for the tutor and for a student: no "Sorry, something went wrong" box and no page errors.
// Also: a sidebar click made while the content is still loading waits and then opens that screen (tutor "AQA-style papers" race).
// NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/screens-e2e.js
const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const crypto = require('crypto');
const path = require('path');
const ADMIN = 'kinza.admin@preview.kms';
const ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
let BASE, srv, pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function startServer() {
  const port = 9300 + Math.floor(Math.random() * 300);
  BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW };
  delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
}
async function open(browser, { width = 1400, slowContent = 0 } = {}) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width, height: 900 });
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('dialog', (d) => d.accept());
  // slow the content API down from inside the page, so the sidebar shows before the data arrives
  if (slowContent) await page.evaluateOnNewDocument((ms) => { const f = window.fetch; window.fetch = async (...a) => { if (/\/api\/content\//.test(String(a[0]))) await new Promise((r) => setTimeout(r, ms)); return f(...a); }; }, slowContent);
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForSelector('#acct-email');
  return page;
}
// Fill a field directly and check it holds exactly that value (keystroke typing occasionally dropped characters
// into the wrong field under load, which made the sign-in fail with "Email or password is not right.").
async function fill(page, sel, value) {
  for (let i = 0; i < 3; i++) {
    await page.$eval(sel, (el, v) => { el.focus(); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }, value);
    if ((await page.$eval(sel, (el) => el.value)) === value) return;
  }
  throw new Error('could not fill ' + sel);
}
async function signIn(page, role) {
  if (role === 'student') { await page.click('#acct-switch'); await page.waitForSelector('#acct-name', { visible: true }); await fill(page, '#acct-name', 'Screens'); await fill(page, '#acct-email', 'screens-' + crypto.randomBytes(3).toString('hex') + '@demo.test'); await fill(page, '#acct-password', crypto.randomBytes(9).toString('hex')); }
  else { await fill(page, '#acct-email', ADMIN); await fill(page, '#acct-password', ADMIN_PW); }
  await page.click('#acct-submit');
}
const problem = (page) => page.evaluate(() => { const t = document.getElementById('main').innerText; const m = t.match(/something went wrong[^\n]*/i); return m ? m[0] : (t.trim() ? '' : 'empty screen'); });
async function sweep(browser, role) {
  const page = await open(browser);
  await signIn(page, role);
  await page.waitForFunction(() => window.__ready === true, { timeout: 90000 }); await sleep(500);
  await page.evaluate(() => { const m = document.getElementById('modal'); if (m && !m.classList.contains('hidden')) closeModal(); });
  const ids = await page.evaluate(() => [...document.querySelectorAll('#nav button[data-go]')].map((b) => b.dataset.go));
  const bad = [];
  for (const id of ids) {
    await page.evaluate((id) => document.querySelector('#nav button[data-go="' + id + '"]').click(), id);
    await sleep(id === 'study' || id === 'admin' ? 2500 : 1500);
    const p = await problem(page);
    if (p) bad.push(id + ': ' + p);
    // study tabs too
    if (id === 'study') for (const tab of await page.evaluate(() => [...document.querySelectorAll('#study-tabs [data-tab]')].map((b) => b.dataset.tab))) {
      await page.evaluate((t) => document.querySelector('#study-tabs [data-tab="' + t + '"]').click(), tab); await sleep(1500);
      const q = await problem(page); if (q) bad.push('study/' + tab + ': ' + q);
    }
  }
  ok(ids.length >= 15 && bad.length === 0, role + ': all ' + ids.length + ' sidebar screens open without an error box' + (bad.length ? ' — ' + bad.join(' | ') : ''));
  ok(page.errors.length === 0, role + ': no page errors' + (page.errors.length ? ' — ' + page.errors.slice(0, 3).join(' | ') : ''));
  if (role === 'tutor') ok(ids.includes('originals') && ids.includes('papers') && ids.includes('admin'), 'tutor sidebar includes AQA-style papers, AQA original papers and Admin');
}
(async () => {
  await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    await sweep(browser, 'tutor');
    await sweep(browser, 'student');
    // race: click a sidebar screen before the content has loaded
    for (const target of ['originals', 'papers', 'science']) {
      const page = await open(browser, { slowContent: 3000 });
      await signIn(page, 'tutor');
      await page.waitForSelector('#nav button[data-go="' + target + '"]', { timeout: 60000 });
      const early = await page.evaluate(() => window.__ready !== true);
      await page.evaluate((t) => document.querySelector('#nav button[data-go="' + t + '"]').click(), target);
      await sleep(300);
      const during = await problem(page);
      await page.waitForFunction(() => window.__ready === true, { timeout: 90000 }); await sleep(1200);
      const after = await problem(page);
      const screen = await page.evaluate(() => S.screen);
      ok(early && !during && !after && screen === target, 'tutor clicks "' + target + '" while loading: no error box, and that screen opens once loaded (screen=' + screen + ')' + (during || after ? ' — ' + (during || after) : ''));
    }
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  await browser.close(); if (srv) srv.kill();
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
