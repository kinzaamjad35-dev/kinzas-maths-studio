// Welcome tour + How it works page.
// NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/tour-e2e.js
const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const crypto = require('crypto');
const path = require('path');
let BASE, srv, pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function startServer() {
  const port = 9200 + Math.floor(Math.random() * 80);
  BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), AI_PROVIDER: 'mock' };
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
const tourText = (page) => page.evaluate(() => { const l = document.getElementById('tour-layer'); return l ? l.innerText : ''; });
(async () => {
  await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    page.on('dialog', (d) => d.accept());
    const errors = []; page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE + '?tour=1', { waitUntil: 'networkidle2' });
    await page.waitForSelector('#acct-email');
    ok(!!(await page.$('#gate-how')), 'signed-out sign-in card has a "How it works" link');
    await page.click('#gate-how');
    await page.waitForSelector('#how-plans tbody tr', { timeout: 10000 }).catch(() => {});
    const rows = await page.$$eval('#how-plans tbody tr', (rs) => rs.length).catch(() => 0);
    ok(rows >= 4 && !!(await page.$('#how-free')), 'signed-out How it works lists the free plan and ' + rows + ' paid plans');
    await page.click('#how-close');
    await page.click('#acct-switch'); await page.waitForSelector('#acct-name', { visible: true });
    await fill(page, '#acct-name', 'Tour'); await fill(page, '#acct-email', 'tour-' + crypto.randomBytes(3).toString('hex') + '@demo.test'); await fill(page, '#acct-password', crypto.randomBytes(9).toString('hex'));
    await page.click('#acct-submit');
    await page.waitForFunction(() => window.__ready === true, { timeout: 90000 });
    await page.waitForSelector('#tour-layer', { timeout: 10000 }).catch(() => {});
    let t = await tourText(page);
    ok(/1 \/ \d+/.test(t) && /Welcome/.test(t), 'tour appears automatically on first sign-in');
    await page.click('#tour-next'); await sleep(700);
    t = await tourText(page);
    ok(/2 \/ \d+/.test(t), 'Next goes to step 2');
    await page.click('#tour-back'); await sleep(700);
    ok(/1 \/ \d+/.test(await tourText(page)), 'Back returns to step 1');
    const n = Number(((await tourText(page)).match(/1 \/ (\d+)/) || [])[1]);
    ok(n >= 8 && n <= 12, 'tour has 8–12 steps (' + n + ')');
    await page.click('#tour-skip'); await sleep(400);
    ok(!(await page.$('#tour-layer')), 'Skip closes the tour');
    await page.goto(BASE + '?tour=1', { waitUntil: 'networkidle2' });
    await page.waitForFunction(() => window.__ready === true, { timeout: 90000 }); await sleep(2000);
    ok(!(await page.$('#tour-layer')), 'tour does not reappear after reload');
    ok(!!(await page.$('#nav button[data-go="howitworks"]')), 'sidebar has "How it works"');
    await page.evaluate(() => go('settings')); await sleep(900);
    ok(!!(await page.$('#tour-replay')), 'Settings has "Replay welcome tour"');
    await page.$eval('#tour-replay', (b) => b.click()); await sleep(800);
    ok(/1 \/ \d+/.test(await tourText(page)), 'tour can be replayed from Settings');
    await page.click('#tour-skip'); await sleep(300);
    await page.evaluate(() => go('howitworks'));
    await page.waitForSelector('#how-plans tbody tr', { timeout: 10000 }).catch(() => {});
    const r2 = await page.$$eval('#how-plans tbody tr', (rs) => rs.map((r) => r.innerText)).catch(() => []);
    ok(r2.length >= 4 && r2.some((r) => /1 subject/.test(r)) && !!(await page.$('#how-upgrade')) && /Meezan/.test(await page.$eval('#main', (m) => m.innerText)), 'signed-in How it works lists plans, explains Meezan bank transfer, and has Upgrade (' + r2.length + ' plans)');
    await page.click('#how-upgrade'); await sleep(1200);
    ok(await page.evaluate(() => S.screen === 'plans'), 'Upgrade opens the plans screen');
    // phone width
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.evaluate(() => Tour.start(true)); await sleep(600);
    await page.click('#tour-next'); await sleep(1200);
    const ph = await page.evaluate(() => { const c = document.getElementById('tour-card'); if (!c) return null; const r = c.getBoundingClientRect(); return { inView: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight, drawer: document.body.classList.contains('nav-open') }; });
    ok(ph && ph.inView && ph.drawer, 'phone: tour card fits the screen and the sidebar drawer opens for sidebar steps');
    await page.click('#tour-skip');
    ok(errors.length === 0, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  await browser.close(); if (srv) srv.kill();
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
