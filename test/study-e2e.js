// Wave 1 study tools — browser E2E (Puppeteer): My study screen, heatmap, hint ladder, Mistake Book, study plan, tutor sharing.
// NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/study-e2e.js · never prints passwords or keys.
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
const shot = (page, name) => page.screenshot({ path: path.join(SHOTS, 'study-' + name + '.png') });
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

(async () => {
  await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    const sEmail = 'study-' + rnd + '@demo.test', tEmail = 'tutor-' + rnd + '@demo.test';
    const s = await newPage(browser);
    await signUp(s, sEmail, 'Study Student');
    ok(await s.$('#nav-study') !== null, 'signed-in student has a "My study" nav entry');
    await s.click('#nav-study'); await settle(s);
    const cells = await s.$$eval('#heatmap .heat-cell', (b) => b.map((x) => x.className));
    ok(cells.length >= 20 && cells.every((c) => /rag-grey/.test(c)), 'heatmap renders every topic grey for a new student (' + cells.length + ')');
    await shot(s, '01-heatmap-new');
    // practice + hint ladder
    await tab(s, 'practice');
    ok(await s.$('#study-q') !== null, 'practice shows a question');
    await s.click('#hint-next'); await s.waitForSelector('#hint-ladder .hint-step');
    ok((await s.$$('#hint-ladder .hint-step')).length === 1, 'hint ladder: first click shows step 1 only');
    await s.click('#hint-next'); await s.waitForFunction(() => document.querySelectorAll('#hint-ladder .hint-step').length === 2);
    ok(true, 'hint ladder: second click adds step 2');
    await s.click('#hint-solution'); await s.waitForFunction(() => document.querySelectorAll('#hint-ladder .hint-step').length === 3);
    ok(/Worked solution/.test(await s.$eval('#hint-ladder', (e) => e.textContent)), 'hint ladder: worked solution shown');
    await s.click('#hint-ai'); await s.waitForSelector('#hint-ladder .study-locked');
    ok(/with AI/.test(await s.$eval('#hint-ladder .study-locked', (e) => e.textContent)), 'AI coach rung shows the plan lock on Free');
    await shot(s, '02-hint-ladder');
    const qid = await s.$eval('#study-q', (e) => e.dataset.q);
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#mark-wrong'); await settle(s);
    // Mistake Book
    await tab(s, 'mistakes');
    const ids = await s.$$eval('#mistake-list .mistake b', (b) => b.map((x) => x.textContent));
    ok(ids.length === 1 && ids[0] === qid, 'wrong answer appears in the Mistake Book');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#mistake-list .review-ok'); await settle(s);
    ok(/box 2/.test(await s.$eval('#mistake-list .mistake', (e) => e.textContent)), 'review "Got it now" moves it to box 2');
    await shot(s, '03-mistake-book');
    await tab(s, 'heatmap');
    ok((await s.$$('#heatmap .heat-cell.rag-red')).length === 1, 'heatmap: the missed topic is now red');
    // study plan
    await tab(s, 'plan');
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#plan-make'); await settle(s);
    ok((await s.$$('#plan-weeks .plan-week')).length === 1 && (await s.$('.study-locked')) !== null, 'free study plan: one-week preview with an unlock banner');
    ok(/✏️/.test(await s.$eval('#plan-weeks', (e) => e.textContent)), 'plan lists practice sessions');
    await shot(s, '04-plan-free');
    // admin makes a tutor account and upgrades the student to Maths + AI
    const t = await newPage(browser);
    await signUp(t, tEmail, 'Tutor');
    const tid = (await api(t, 'me')).j.user.id, sid = (await api(s, 'me')).j.user.id;
    const a = await newPage(browser);
    await signIn(a, ADMIN, ADMIN_PW);
    ok((await api(a, 'admin/users/' + encodeURIComponent(tid), { plan: 'tutor', subjects: ['*'], role: 'tutor', expires_at: null })).ok, 'admin makes the tutor account');
    ok((await api(a, 'admin/users/' + encodeURIComponent(sid), { plan: 's1', subjects: ['maths'], ai: true, expires_at: new Date(Date.now() + 30 * 864e5).toISOString() })).ok, 'admin gives the student Maths + AI');
    await s.reload({ waitUntil: 'networkidle2' }); await ready(s);
    await s.evaluate(() => go('study')); await settle(s);
    await tab(s, 'plan');
    await s.evaluate(() => { document.getElementById('plan-exam').value = new Date(Date.now() + 5 * 7 * 864e5).toISOString().slice(0, 10); document.getElementById('main').dataset.ready = ''; });
    await s.click('#plan-make'); await settle(s);
    ok((await s.$$('#plan-weeks .plan-week')).length === 5 && (await s.$('.study-locked')) === null, 'paid study plan: five weeks to the exam, no lock');
    ok(/📝/.test(await s.$eval('#plan-weeks', (e) => e.textContent)), 'paid plan ends with a timed mock');
    await shot(s, '05-plan-paid');
    await tab(s, 'practice');
    await s.click('#hint-ai'); await s.waitForFunction(() => document.querySelector('#hint-ladder .hint-step[data-level="4"]'));
    ok(true, 'AI coach rung answers on a plan with AI (mock)');
    // share with tutor through the UI
    await tab(s, 'share');
    await s.type('#share-email', tEmail);
    await s.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await s.click('#share-go'); await settle(s);
    ok((await s.$eval('#my-tutors', (e) => e.textContent)).includes(tEmail), 'student shares with the tutor');
    await t.reload({ waitUntil: 'networkidle2' }); await ready(t);
    await t.evaluate(() => go('study')); await settle(t);
    ok((await t.$$eval('#study-student option', (o) => o.map((x) => x.value))).includes(sid), 'tutor sees the student in the picker');
    await t.evaluate(() => { document.getElementById('main').dataset.ready = ''; });
    await t.select('#study-student', sid); await settle(t);
    ok((await t.$$('#heatmap .heat-cell.rag-red')).length === 1, "tutor sees the student's red topic");
    await tab(t, 'mistakes');
    ok((await t.$$('#mistake-list .mistake')).length === 1 && (await t.$('#mistake-list .review-ok')) === null, "tutor sees the Mistake Book read-only");
    await shot(t, '06-tutor-view');
    ok(s.errors.length === 0 && t.errors.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e && e.stack); }
  await browser.close();
  if (srv) srv.kill();
  console.log('\n' + pass + ' passed, ' + fail + ' failed · screenshots in ' + SHOTS);
  process.exit(fail ? 1 : 0);
})();
