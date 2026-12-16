// "AI" badges: shown on AI features (sidebar + buttons), not on AQA-style papers; sparkles no longer used by AQA-style papers.
// NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/aibadge-e2e.js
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
  const port = 9910 + Math.floor(Math.random() * 80);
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
(async () => {
  await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    for (const role of ['tutor', 'student']) {
      const ctx = await browser.createBrowserContext();
      const page = await ctx.newPage();
      await page.setViewport({ width: 1280, height: 900 });
      page.on('dialog', (d) => d.accept());
      await page.goto(BASE, { waitUntil: 'networkidle2' });
      await page.waitForSelector('#acct-email');
      if (role === 'student') { await page.click('#acct-switch'); await page.waitForSelector('#acct-name', { visible: true }); await fill(page, '#acct-name', 'Badge'); await fill(page, '#acct-email', 'badge-' + crypto.randomBytes(3).toString('hex') + '@demo.test'); await fill(page, '#acct-password', crypto.randomBytes(9).toString('hex')); }
      else { await fill(page, '#acct-email', ADMIN); await fill(page, '#acct-password', ADMIN_PW); }
      await page.click('#acct-submit');
      await page.waitForFunction(() => window.__ready === true, { timeout: 90000 });
      await sleep(800);
      await page.evaluate(() => { const m = document.getElementById('modal'); if (m && !m.classList.contains('hidden')) closeModal(); });
      const nav = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('#nav button[data-go]')].map((b) => [b.dataset.go, !!b.querySelector(':scope > .ai-badge')])));
      const aiIds = ['explain', 'solve', 'practice', 'notes', 'tips'].filter((id) => id in nav);
      ok(aiIds.length >= 3 && aiIds.every((id) => nav[id]), role + ': sidebar AI pages have the AI badge (' + aiIds.map((id) => id + '=' + nav[id]).join(', ') + ')');
      ok(nav.originals === false && nav.papers !== true && nav.home !== true, role + ': AQA-style papers (and past papers, Home) have no AI badge');
      const spark = await page.evaluate(() => { const b = document.querySelector('#nav button[data-go="originals"] .ico'); return b ? b.textContent : ''; });
      ok(!spark.includes('✨'), role + ': AQA-style papers sidebar icon is not sparkles');
      await page.evaluate(() => go('originals')); await sleep(1200);
      const op = await page.evaluate(() => ({ h1: (document.querySelector('#main h1') || {}).textContent || '', badges: document.querySelectorAll('#main .ai-badge').length, sparkles: [...document.querySelectorAll('#main .emo[data-i="sparkles"]')].length }));
      ok(!op.h1.includes('✨') && op.badges === 0 && op.sparkles === 0, role + ': AQA-style papers page has no sparkles and no AI badge (h1 "' + op.h1.trim() + '")');
      if ('explain' in nav) {
        await page.evaluate(() => go('explain')); await sleep(1000);
        const btn = await page.evaluate(() => { const b = [...document.querySelectorAll('#main button')].find((x) => /^Explain it$/.test(x.textContent.replace(/AI$/, '').trim())); return b ? !!b.querySelector(':scope > .ai-badge') : null; });
        ok(btn === true, role + ': "Explain it" button has the AI badge');
      }
      await page.evaluate(() => go('settings')); await sleep(1000);
      const hs = await page.evaluate(() => [...document.querySelectorAll('#main h2')].map((x) => x.textContent.trim()));
      ok(await page.evaluate(() => !!document.querySelector('#main .ai-legend .ai-badge')), role + ': Settings shows the AI legend');
    }
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  await browser.close(); if (srv) srv.kill();
  console.log(pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})();
