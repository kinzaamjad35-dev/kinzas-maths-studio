// Wave 3 study tools — browser E2E (Puppeteer): AI photo marking (mock AI), parent report + WhatsApp link, tutor dashboard + homework.
// NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/study3-e2e.js · never prints passwords or keys.
const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots';
fs.mkdirSync(SHOTS, { recursive: true });
const ADMINS = 'kinza.admin@preview.kms,nimrah.admin@preview.kms';
const ADMIN = ADMINS.split(',')[0];
const ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
let BASE, srv, pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; console.log('PASS', msg); } else { fail++; console.log('FAIL', msg); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = crypto.randomBytes(3).toString('hex');
const PW = crypto.randomBytes(9).toString('hex');
async function startServer() {
  const port = 9400 + Math.floor(Math.random() * 300);
  BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMINS, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_MONTHLY_CAP_USD: '5' };
  delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
}
async function newPage(browser) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  page.errors = [];
  page.on('pageerror', (e) => { page.errors.push(e.message); console.log('  [pageerror]', String(e.message).slice(0, 200)); });
  page.on('dialog', (d) => d.accept());
  return page;
}
const shot = (page, name) => page.screenshot({ path: path.join(SHOTS, 'study3-' + name + '.png') });
async function ready(page) { await page.waitForFunction(() => window.__ready === true, { timeout: 60000 }); await sleep(400); await page.evaluate(() => { const m = document.getElementById('modal'); if (m && !m.classList.contains('hidden')) closeModal(); }); }
async function signUp(page, email, name) {
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#acct-email');
  await page.click('#acct-switch');
  await page.type('#acct-name', name); await page.type('#acct-email', email); await page.type('#acct-password', PW);
  await page.click('#acct-submit'); await ready(page);
}
async function signIn(page, email, pw) {
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#acct-email');
  await page.type('#acct-email', email); await page.type('#acct-password', pw);
  await page.click('#acct-submit'); await ready(page);
}
const api = (page, p, body) => page.evaluate((p, body) => Account.apiJson(p, body ? { method: 'POST', body } : undefined).then((j) => ({ ok: true, j }), (e) => ({ ok: false, code: e.code, status: e.status })), p, body);
const settle = (page) => page.waitForFunction(() => { const m = document.getElementById('main'); return m && m.dataset.ready === '1'; }, { timeout: 20000 });
async function tab(page, k) { await page.evaluate(() => { document.getElementById('main').dataset.ready = ''; }); await page.click('#study-tabs [data-tab="' + k + '"]'); await settle(page); }

const FULL = new Map(JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'original_questions.json'), 'utf8')).map((x) => [x.id, x]));
const partsOf = (x) => (x.parts && x.parts.length ? x.parts : [{ marks: x.marks, answer: x.answer }]);
async function fillRight(page, sel) {
  const keys = await page.$$eval(sel + ' .mock-in', (els) => els.map((e) => e.dataset.k));
  for (const k of keys) { const [qid, i] = k.split('|'); const p = partsOf(FULL.get(qid))[Number(i)]; await page.$eval(sel + ' .mock-in[data-k="' + k + '"]', (e, v) => { e.value = v; }, String(p.answer ?? '')); }
  return keys.length;
}
(async () => {
  await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    const sEmail = 'w3s-' + rnd + '@demo.test', tEmail = 'w3t-' + rnd + '@demo.test';
    const s = await newPage(browser), t = await newPage(browser), a = await newPage(browser);
    await signUp(s, sEmail, 'Zara Ahmed');
    await signUp(t, tEmail, 'Tutor Three');
    await signIn(a, ADMIN, ADMIN_PW);
    const sid = (await api(s, 'me')).j.user.id, tid = (await api(t, 'me')).j.user.id;
    await api(a, 'admin/users/' + encodeURIComponent(sid), { plan: 's1', subjects: ['maths'], ai: true, expires_at: new Date(Date.now() + 30 * 864e5).toISOString() });
    await api(a, 'admin/users/' + encodeURIComponent(tid), { plan: 'tutor', subjects: ['*'], role: 'tutor', expires_at: null });
    await s.reload({ waitUntil: 'networkidle2' }); await ready(s);
    await s.evaluate(() => go('study')); await settle(s);
    // (4) photo marking
    await tab(s, 'practice');
    ok(await s.$('#photo-mark') !== null, 'Practice has a "Mark my working" photo button');
    const pic = path.join(SHOTS, 'study3-photo-input.png');
    await s.screenshot({ path: pic, clip: { x: 0, y: 0, width: 600, height: 400 } });
    const input = await s.$('#photo-file');
    await input.uploadFile(pic);
    await s.waitForSelector('#photo-result', { timeout: 30000 });
    const pr = await s.$eval('#photo-result', (e) => e.textContent);
    ok(/Photo marking: 1 \//.test(pr) && (await s.$$('#photo-result .photo-step')).length === 2, 'photo is marked step by step (mock AI)');
    ok(/396 AI credits left/.test(pr), 'photo marking used 4 credits');
    await shot(s, 'w3-01-photo');
    // (7) parent report
    await tab(s, 'report');
    await s.click('#report-create'); await s.waitForSelector('#report-url');
    const url = await s.$eval('#report-url', (e) => e.value);
    const wa = await s.$eval('#report-wa', (e) => e.href);
    ok(/report\.html#[A-Za-z0-9_-]{32}$/.test(url), 'parent link made (token in the URL fragment)');
    ok(wa.startsWith('https://wa.me/?text=') && decodeURIComponent(wa.split('text=')[1]).includes(url), 'WhatsApp share link has the report link prefilled');
    await shot(s, 'w3-02-report-link');
    const parent = await newPage(browser);
    await parent.goto(url, { waitUntil: 'networkidle2' }); await parent.waitForSelector('#report-name, #report-error');
    const txt = await parent.$eval('#report', (e) => e.textContent);
    ok(/Zara's week/.test(txt) && !txt.includes('Ahmed') && !txt.includes(sEmail), 'parent opens the report without logging in: first name only, no email');
    ok(/questions this week/.test(txt) && /day streak/.test(txt), 'report shows the week and the streak');
    await shot(parent, 'w3-03-parent-report');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('.report-revoke'); await settle(s);
    ok(/switched off/.test(await s.$eval('#report-links', (e) => e.textContent)), 'student switches the link off');
    await parent.reload({ waitUntil: 'networkidle2' }); await parent.waitForSelector('#report-error');
    ok(/not valid|switched off/.test(await parent.$eval('#report-error', (e) => e.textContent)), 'switched-off link no longer opens');
    // (8) tutor dashboard + homework
    await api(s, 'study/share', { tutor_email: tEmail });
    await t.reload({ waitUntil: 'networkidle2' }); await ready(t);
    await t.evaluate(() => go('study')); await settle(t);
    await tab(t, 'dashboard');
    const row = await t.$eval('#dash-table tr[data-id="' + sid + '"]', (e) => e.textContent);
    ok(/Zara Ahmed/.test(row) && /🔥 1/.test(row), 'tutor dashboard lists the student with streak');
    await t.click('#dash-table tr[data-id="' + sid + '"] .dash-assign'); await t.waitForSelector('#assign-go');
    await t.$eval('#assign-topic', (e) => { e.value = ''; });
    await t.$eval('#assign-title', (e) => { e.value = 'Weekend practice'; });
    await t.$eval('#assign-count', (e) => { e.value = '3'; });
    await t.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await t.click('#assign-go'); await settle(t);
    ok(/Weekend practice · set/.test(await t.$eval('#tutor-hw', (e) => e.textContent)), 'tutor sets homework from the dashboard');
    await shot(t, 'w3-04-dashboard');
    await s.reload({ waitUntil: 'networkidle2' }); await ready(s);
    await s.evaluate(() => go('study')); await settle(s);
    await tab(s, 'homework');
    ok(/Weekend practice · 3 questions/.test(await s.$eval('#hw-list', (e) => e.textContent)), 'student sees the homework');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('.hw-open'); await settle(s);
    ok((await s.$$('#hw-qs .mock-q')).length === 3, 'homework opens with 3 questions');
    await fillRight(s, '#hw-qs');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#hw-submit'); await settle(s);
    ok(/Score: (\d+) \/ \1/.test(await s.$eval('#hw-result', (e) => e.textContent)), 'student hands in and sees full marks');
    await shot(s, 'w3-05-homework');
    await t.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await t.click('#study-tabs [data-tab="dashboard"]'); await settle(t);
    ok(/Weekend practice · done · (\d+)\/\1/.test(await t.$eval('#tutor-hw', (e) => e.textContent)), 'result flows back to the tutor dashboard');
    ok(/1 done/.test(await t.$eval('#dash-table tr[data-id="' + sid + '"]', (e) => e.textContent)), 'dashboard row shows homework done');
    ok(s.errors.length === 0 && t.errors.length === 0 && parent.errors.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e && e.stack); }
  await browser.close();
  if (srv) srv.kill();
  console.log('\n' + pass + ' passed, ' + fail + ' failed · screenshots in ' + SHOTS);
  process.exit(fail ? 1 : 0);
})();
