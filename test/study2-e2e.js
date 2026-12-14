// Wave 2 study tools — browser E2E (Puppeteer): timed mock + predicted grade, warm-up + streak, flashcards, Urdu toggle, reason picker, tutor subject chips.
// NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/study2-e2e.js · never prints passwords or keys.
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
const shot = (page, name) => page.screenshot({ path: path.join(SHOTS, 'study2-' + name + '.png') });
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
    const sEmail = 'w2s-' + rnd + '@demo.test', tEmail = 'w2t-' + rnd + '@demo.test';
    const s = await newPage(browser);
    await signUp(s, sEmail, 'Wave Two');
    await s.click('#nav-study'); await settle(s);
    await s.waitForSelector('#streak-pill');
    ok(/0-day streak/.test(await s.$eval('#streak-pill', (e) => e.textContent)), 'streak pill shows 0 days for a new student');
    // practice: reason picker + Urdu gating
    await tab(s, 'practice');
    ok((await s.$$eval('#mistake-reason option', (o) => o.map((x) => x.value))).join() === 'concept,method,careless,misread,time,other', 'Practice has a reason picker for wrong answers');
    await s.click('#urdu-toggle'); await s.waitForSelector('#hint-ladder .study-locked');
    ok(/with AI/.test(await s.$eval('#hint-ladder .study-locked', (e) => e.textContent)), 'Urdu toggle shows the AI plan lock on Free');
    const qid = await s.$eval('#study-q', (e) => e.dataset.q);
    await s.select('#mistake-reason', 'careless');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#mark-wrong'); await settle(s);
    await tab(s, 'mistakes');
    ok(/careless/.test(await s.$eval('#mistake-list .mistake[data-id]', (e) => e.textContent)), 'the picked reason is saved with the mistake');
    // timed mock
    await tab(s, 'mock');
    const opts = await s.$$eval('#mock-paper option', (o) => o.map((x) => ({ v: x.value, d: x.disabled })));
    ok(opts.filter((o) => !o.d).length === 6 && opts.some((o) => o.d), 'mock picker: free set open, the rest locked');
    await s.select('#mock-paper', 'orig-s01-1F');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#mock-start'); await settle(s);
    ok(/^(89|90):\d\d$/.test(await s.$eval('#mock-clock', (e) => e.textContent)), 'mock clock counts down from 90 minutes');
    const n = await fillRight(s, '#study-body');
    ok(n >= 30, 'mock shows every answer box (' + n + ')');
    await shot(s, 'w2-01-mock');
    await s.click('#mock-submit'); await s.waitForSelector('#mock-result');
    ok((await s.$$('.mock-row.right')).length >= 25, 'short answers auto-marked right');
    if (await s.$('#mock-finish')) {
      await s.$$eval('.self-in', (els) => els.forEach((e) => { e.value = e.max; }));
      await s.click('#mock-finish');
    }
    await s.waitForSelector('#mock-grade');
    const g = await s.$eval('#mock-grade', (e) => e.textContent);
    ok(/Predicted grade: 5/.test(g) && /8300\/1F/.test(g) && /June 2024/.test(g), 'full marks on 1F → predicted grade 5 from AQA 8300/1F June 2024 boundaries');
    ok((await s.$eval('#mock-grade a', (e) => e.href)).includes('filestore.aqa.org.uk'), 'grade links to the AQA boundaries document');
    await shot(s, 'w2-02-mock-grade');
    // warm-up
    await tab(s, 'warmup');
    ok((await s.$$('#warmup-qs .mock-q')).length === 10, 'daily warm-up shows 10 questions');
    await fillRight(s, '#warmup-qs');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#warmup-submit'); await settle(s);
    ok(/10 \/ 10/.test(await s.$eval('#warmup-done', (e) => e.textContent)), 'warm-up marked 10/10 and locked for today');
    await sleep(500);
    ok(/1-day streak/.test(await s.$eval('#streak-pill', (e) => e.textContent)), 'streak pill now shows 1 day');
    await shot(s, 'w2-03-warmup');
    // flashcards
    await tab(s, 'flash');
    ok(/8 cards · 8 due/.test(await s.$eval('#flash-summary', (e) => e.textContent)) && (await s.$('.study-locked')) !== null, 'free flashcards: 8 cards and an unlock banner');
    await s.click('#flash-flip');
    ok(await s.$eval('.flash-back', (e) => !e.classList.contains('hidden') && !!e.querySelector('.katex')), 'flip shows the formula rendered with KaTeX');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#flash-ok'); await settle(s);
    ok(/7 due/.test(await s.$eval('#flash-summary', (e) => e.textContent)), '"I knew it" schedules the card (7 due)');
    await shot(s, 'w2-04-flashcards');
    // AI plan → Urdu explanation
    const t = await newPage(browser);
    await signUp(t, tEmail, 'Tutor Two');
    const tid = (await api(t, 'me')).j.user.id, sid = (await api(s, 'me')).j.user.id;
    const a = await newPage(browser);
    await signIn(a, ADMIN, ADMIN_PW);
    await api(a, 'admin/users/' + encodeURIComponent(tid), { plan: 'tutor', subjects: ['*'], role: 'tutor', expires_at: null });
    await api(a, 'admin/users/' + encodeURIComponent(sid), { plan: 's1', subjects: ['maths'], ai: true, expires_at: new Date(Date.now() + 30 * 864e5).toISOString() });
    await s.reload({ waitUntil: 'networkidle2' }); await ready(s);
    await s.evaluate(() => go('study')); await settle(s);
    await tab(s, 'practice');
    await s.click('#urdu-toggle'); await s.waitForSelector('#urdu-box');
    ok(await s.$eval('#urdu-box', (e) => e.getAttribute('dir') === 'rtl' && e.getAttribute('lang') === 'ur'), 'Urdu explanation shows right-to-left with lang="ur" on a plan with AI');
    await shot(s, 'w2-05-urdu');
    // tutor subject chips = the student's subjects
    await api(s, 'study/share', { tutor_email: tEmail });
    await t.reload({ waitUntil: 'networkidle2' }); await ready(t);
    await t.evaluate(() => go('study')); await settle(t);
    const own = (await t.$$('#study-subjects .chip')).length;
    await t.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await t.select('#study-student', sid); await settle(t);
    const chips = await t.$$eval('#study-subjects .chip', (c) => c.map((x) => x.dataset.s));
    ok(own > 20 && chips.join() === 'maths', "tutor viewing the student sees only the student's subjects (" + own + ' → ' + chips.length + ')');
    await tab(t, 'mock');
    ok(/orig-s01-1F · done · 80\/80 · grade 5/.test(await t.$eval('#mock-history', (e) => e.textContent)), "tutor sees the student's mock result and grade");
    await shot(t, 'w2-06-tutor');
    ok(s.errors.length === 0 && t.errors.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e && e.stack); }
  await browser.close();
  if (srv) srv.kill();
  console.log('\n' + pass + ' passed, ' + fail + ' failed · screenshots in ' + SHOTS);
  process.exit(fail ? 1 : 0);
})();
