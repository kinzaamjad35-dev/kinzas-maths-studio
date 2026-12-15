// Browser end-to-end test of the accounts site (Puppeteer). Never prints codes, passwords or keys.
// Local: NODE_PATH=/workspace/ailock/tools/node_modules:server/node_modules node test/accounts-e2e.js
// Preview: BASE=https://… ADMIN_EMAILS=… DEMO_ADMIN_PASSWORD=… node test/accounts-e2e.js
const puppeteer = require('puppeteer-core');
const { spawn } = require('child_process');
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots';
fs.mkdirSync(SHOTS, { recursive: true });
const TAG = process.env.TAG || 'local';
const ADMINS = process.env.ADMIN_EMAILS || 'kinza.admin@preview.kms,nimrah.admin@preview.kms';
const ADMIN = ADMINS.split(',')[0];
const ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
const CODES_FILE = process.env.CODES || '/workspace/private/maths-studio-unlock-codes.txt';
const CODES = fs.existsSync(CODES_FILE) ? fs.readFileSync(CODES_FILE, 'utf8') : '';
const plainCode = (id) => (CODES.match(new RegExp('^' + id + '\\. (\\S+)', 'm')) || [])[1];
const FULL_N = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'original_questions.json'), 'utf8')).length;
let BASE = process.env.BASE, srv;
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; console.log('PASS', msg); } else { fail++; console.log('FAIL', msg); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rnd = crypto.randomBytes(3).toString('hex');
const PW = crypto.randomBytes(9).toString('hex');

async function startServer() {
  const port = 8600 + Math.floor(Math.random() * 300);
  BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMINS, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_MONTHLY_CAP_USD: '5', SITE_BANNER: 'demo' };
  delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
}
async function newPage(browser, w = 1400, hgt = 900) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: w, height: hgt });
  page.on('pageerror', (e) => console.log('  [pageerror]', String(e.message).slice(0, 200)));
  page.on('dialog', (d) => d.accept());
  return page;
}
const shot = (page, name) => page.screenshot({ path: path.join(SHOTS, `${TAG}-${name}.png`) });
async function ready(page) { await page.waitForFunction(() => window.__ready === true, { timeout: 60000 }); await sleep(400); await page.evaluate(() => { const m = document.getElementById('modal'); if (m && !m.classList.contains('hidden')) closeModal(); }); }
async function signUp(page, email, name) {
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#acct-email');
  await page.click('#acct-switch');
  await page.type('#acct-name', name);
  await page.type('#acct-email', email);
  await page.type('#acct-password', PW);
  await page.click('#acct-submit');
  await ready(page);
}
async function signIn(page, email, pw) {
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#acct-email');
  await page.type('#acct-email', email);
  await page.type('#acct-password', pw);
  await page.click('#acct-submit');
  await ready(page);
}
const navLabels = (page) => page.$$eval('#nav button', (bs) => bs.map((b) => b.lastChild.textContent.trim()));
const ev = (page, fn, ...a) => page.evaluate(fn, ...a);
const api = (page, p, body) => page.evaluate((p, body) => Account.apiJson(p, body ? { method: 'POST', body } : undefined).then((j) => ({ ok: true, j }), (e) => ({ ok: false, code: e.code, status: e.status })), p, body);

(async () => {
  if (!BASE) await startServer();
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  try {
    // 1. sign-in screen (desktop + phone)
    let page = await newPage(browser);
    await page.goto(BASE, { waitUntil: 'networkidle2' });
    await page.waitForSelector('#acct-email');
    ok(await page.$('#acct-google') && await page.$('#legacy-details'), 'sign-in screen: Google, email/password and old access code');
    await shot(page, 'acct-01-signin');
    const phone = await newPage(browser, 390, 844);
    await phone.goto(BASE, { waitUntil: 'networkidle2' }); await phone.waitForSelector('#acct-email');
    await shot(phone, 'acct-01b-signin-phone');
    // 2. sign up → free tier
    const email = `e2e-student-${rnd}@preview.kms`;
    const aqaReq = [];
    page.on('response', (r) => { if (/content\/(questions|papers|spec)\.json|\/data\/pdfs\/|\/data\/qimg\//.test(r.url()) && r.status() === 200) aqaReq.push(r.url()); });
    await signUp(page, email, 'Ayesha');
    ok(await page.$('#free-banner'), 'free tier: "Free sample" banner with Unlock');
    ok((await ev(page, () => document.getElementById('ai-status').textContent)).includes('not in plan'), 'free tier: AI not in plan');
    const nFree = await ev(page, () => S.originalQuestions.length);
    ok(nFree > 50 && nFree < FULL_N / 3, `free tier gets a sample (${nFree} of ${FULL_N} questions)`);
    const labels = await navLabels(page);
    ok(!labels.includes('AQA original papers') && labels.includes('My plan') && !labels.includes('Admin'), 'student view: no AQA originals, no Admin');
    await shot(page, 'acct-02-free-home');
    await page.click('#nav button[data-go="originals"]'); await sleep(700);
    const chip = await page.$$eval('button, .chip', (bs) => { const b = bs.find((x) => /All mock papers|By paper/.test(x.textContent)); if (b) { b.click(); return true; } return false; });
    await sleep(600);
    await shot(page, 'acct-03-locked-papers');
    ok((await ev(page, () => document.body.innerText.includes('🔒'))), 'locked mock papers shown with 🔒');
    const lockedQP = await ev(page, () => S.originalPapers.find((p) => p.locked).files.QP);
    await ev(page, (f) => api.openPdf(f), lockedQP);
    await page.waitForSelector('#unlock-go', { timeout: 8000 }).catch(() => null);
    await page.bringToFront();
    ok(await page.$('#unlock-go'), 'opening a locked paper shows the Unlock prompt');
    await shot(page, 'acct-04-unlock-prompt');
    ok((await api(page, 'content/questions.json')).status === 403, 'student cannot fetch AQA questions (server says 403)');
    // 3. Unlock → plans → pay
    await page.click('#unlock-go');
    await page.waitForSelector('#plan-grid .plan');
    await page.click('#with-ai');
    await page.waitForFunction(() => /2,500/.test((document.getElementById('quote-amount') || {}).textContent || ''), { timeout: 8000 });
    ok(true, 'plans: 1 subject + AI quoted at Rs 2,500');
    await shot(page, 'acct-05-plans');
    await page.click('#pay-next');
    await page.waitForSelector('#txn-id');
    const payTabs = await ev(page, () => ({ on: [...document.querySelectorAll('#pay-instr')].length ? (document.querySelector('.tab.on[data-m]') || {}).dataset?.m : null, tabs: [...document.querySelectorAll('.tab[data-m]')].map((b) => b.dataset.m), instr: (document.getElementById('pay-instr') || {}).textContent || '' }));
    ok(payTabs.on === 'bank' && /^Bank transfer/.test(payTabs.instr), 'Pay screen opens on Bank transfer by default (got ' + payTabs.on + ')');
    ok(!payTabs.tabs.includes('jazzcash'), 'JazzCash tab hidden while no JazzCash number is configured (placeholder)');
    await page.type('#txn-id', 'JC' + rnd + '991');
    await shot(page, 'acct-06-pay');
    await page.click('#pay-submit');
    await page.waitForSelector('#pay-ref');
    const ref = await ev(page, () => document.getElementById('pay-ref').textContent);
    ok(/^KMS-/.test(ref), 'payment sent for confirmation with a reference');
    await shot(page, 'acct-07-paid');
    // 4. admin confirms
    const admin = await newPage(browser);
    await signIn(admin, ADMIN, ADMIN_PW);
    const aLabels = await navLabels(admin);
    ok(aLabels.includes('Admin') && aLabels.includes('AQA original papers') && aLabels.includes('AQA-style papers'), 'admin/tutor view: Admin + AQA original papers + AQA-style papers');
    ok((await api(admin, 'content/questions.json')).ok, 'tutor can fetch AQA questions');
    await admin.click('#nav button[data-go="admin"]');
    await admin.waitForSelector(`.pay-row[data-ref="${ref}"]`, { timeout: 15000 }).catch(async (e) => { await shot(admin, 'debug-admin'); console.log(await admin.evaluate(() => document.getElementById('main').innerText.slice(0, 500))); throw e; });
    await shot(admin, 'acct-08-admin-payments');
    await admin.click(`.pay-row[data-ref="${ref}"] .confirm-activate`);
    await admin.waitForFunction((r) => !document.querySelector(`.pay-row[data-ref="${r}"]`) && document.querySelector('.admin-tabs'), { timeout: 15000 }, ref).catch(() => null);
    ok(!(await admin.$(`.pay-row[data-ref="${ref}"]`)), 'admin confirmed the payment');
    // 5. student is unlocked
    await page.goto(BASE, { waitUntil: 'networkidle2' }); await ready(page);
    ok(!(await page.$('#free-banner')), 'after confirmation: free banner gone');
    ok((await ev(page, () => S.originalQuestions.length)) === FULL_N, 'after confirmation: every question available');
    ok(/400 credits/.test(await ev(page, () => document.getElementById('ai-status').textContent)), 'AI pill shows 400 credits');
    const op = await ev(page, (f) => api.openPdf(f), lockedQP);
    ok(op && op.ok, 'previously locked paper now opens');
    await sleep(800);
    for (const pg of await page.browserContext().pages()) if (pg !== page) await pg.close().catch(() => {});
    await page.bringToFront();
    // 6. AI credits through the server proxy
    const r1 = await ev(page, () => api.ai({ prompt: 'Explain equivalent fractions simply.' }));
    ok(r1.ok && /mock|Demo/i.test(r1.text) || (r1.ok && process.env.REAL_AI), 'AI answer comes from the server proxy');
    const r2 = await ev(page, () => api.ai({ prompt: 'Mark my working', images: [{ mime: 'image/png', base64: 'iVBORw0KGgo=' }] }));
    ok(r2.ok && /395 credits/.test(await ev(page, () => document.getElementById('ai-status').textContent)), 'credits deducted: 1 for a question + 4 for photo marking → 395');
    ok(!(await ev(page, () => document.documentElement.outerHTML)).match(/AIza[0-9A-Za-z_-]{20,}/), 'no API key anywhere in the page');
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#my-plan'); await sleep(500);
    await shot(page, 'acct-09-my-plan');
    // credits run out → AI paused
    const uid = await ev(page, () => Account.me.user.id);
    await api(admin, 'admin/users/' + encodeURIComponent(uid), { bonus_credits: -395 });
    const r3 = await ev(page, () => api.ai({ prompt: 'one more' }));
    ok(!r3.ok && r3.code === 'NO_CREDITS', 'credits at 0 → AI paused until next month');
    await page.click('#nav button[data-go="explain"]'); await sleep(500);
    const box = await ev(page, async () => { const d = document.createElement('div'); document.getElementById('main').prepend(d); await askAI({ prompt: 'x' }, d); return d.innerText; });
    ok(/credits/i.test(box), 'the app shows the "credits used up" message with See plans');
    await shot(page, 'acct-10-credits-out');
    await api(admin, 'admin/users/' + encodeURIComponent(uid), { bonus_credits: 0 });
    // global cap
    await api(admin, 'admin/settings', { settings: { ai_cap_usd: 0.00001 } });
    const r4 = await ev(page, () => api.ai({ prompt: 'cap test' }));
    ok(!r4.ok && r4.code === 'CAP', 'global monthly cap enforced on the server');
    await api(admin, 'admin/settings', { settings: { ai_cap_usd: 10 } });
    // 7. unlock-code path
    const p2 = await newPage(browser);
    await signUp(p2, `e2e-student2-${rnd}@preview.kms`, 'Bilal');
    await p2.click('#nav button[data-go="account"]'); await p2.waitForSelector('.unlock-btn');
    await shot(p2, 'acct-11-subjects');
    await p2.click('.subj[data-subject="maths"] .unlock-btn');
    await p2.waitForSelector('#pay-next', { timeout: 8000 });
    await p2.click('#pay-next'); await p2.waitForSelector('#txn-id');
    await p2.click('.tab[data-m="bank"]');
    await p2.type('#txn-id', 'BK' + rnd + '1234');
    await p2.click('#pay-submit'); await p2.waitForSelector('#pay-ref');
    const ref2 = await ev(p2, () => document.getElementById('pay-ref').textContent);
    await admin.goto(BASE, { waitUntil: 'networkidle2' }); await ready(admin);
    await admin.click('#nav button[data-go="admin"]');
    await admin.waitForSelector(`.pay-row[data-ref="${ref2}"]`, { timeout: 15000 });
    await admin.click(`.pay-row[data-ref="${ref2}"] .confirm-code`);
    await admin.waitForSelector('#new-code');
    const code = await ev(admin, () => document.getElementById('new-code').value);
    ok(code && code.length >= 10, 'admin confirmed with a single-use unlock code (code not printed)');
    await admin.evaluate(() => { document.getElementById('new-code').value = '•••••-•••••'; });
    await shot(admin, 'acct-12-admin-code-masked');
    await admin.evaluate(() => closeModal());
    await p2.click('#nav button[data-go="account"]'); await p2.waitForSelector('#redeem-code');
    await p2.type('#redeem-code', code);
    await p2.click('#redeem-btn');
    await p2.waitForNavigation({ waitUntil: 'networkidle2', timeout: 15000 }).catch(() => null);
    await ready(p2);
    if ((await ev(p2, () => Account.me.ent.plan)) !== 's1') console.log('  note: plan after redeem =', await ev(p2, () => Account.me.ent.plan), '| redeem msg:', await ev(p2, () => (document.querySelector('#redeem-code') || {}).value ? 'still on page' : 'reloaded'));
    ok((await ev(p2, () => Account.me.ent.plan)) === 's1' && (await ev(p2, () => S.originalQuestions.length)) === FULL_N, 'student redeemed the code → Maths unlocked');
    const again = await api(page, 'redeem', { code });
    ok(!again.ok && again.status === 409, 'the same code cannot be used twice');
    // 8. admin money + users
    await admin.goto(BASE, { waitUntil: 'networkidle2' }); await ready(admin);
    await admin.click('#nav button[data-go="admin"]'); await admin.waitForSelector('.admin-tabs');
    await admin.click('.tab[data-tab="money"]'); await admin.waitForSelector('#money-table');
    const money = await ev(admin, () => document.getElementById('money-table').innerText);
    const s1row = await ev(admin, () => [...document.querySelectorAll('#money-table tr')].map((tr) => [...tr.children].map((td) => td.textContent)).find((r) => r[0] === '1 subject'));
    ok(s1row && Number(s1row[1]) >= 2 && /Rs [1-9]/.test(s1row[4]) && /Rs [0-9]/.test(s1row[5]), 'admin: revenue vs AI cost per plan');
    ok(await admin.$('#usage-table'), 'admin: AI use per student');
    await shot(admin, 'acct-13-admin-money');
    await admin.click('.tab[data-tab="plans"]'); await admin.waitForSelector('#plans-table'); await shot(admin, 'acct-14-admin-prices');
    await admin.click('.tab[data-tab="users"]'); await admin.waitForSelector('.user-row'); await shot(admin, 'acct-15-admin-users');
    // thin-margin warning
    await api(admin, 'admin/settings', { settings: { margin_warn_pct: 0.0001 } });
    await admin.click('.tab[data-tab="money"]'); await admin.waitForSelector('#money-table');
    ok(await admin.$('#margin-warn'), 'thin-margin warning appears');
    await shot(admin, 'acct-16-margin-warning');
    await api(admin, 'admin/settings', { settings: { margin_warn_pct: 60 } });
    // 9. old access codes still work on the new site
    if (plainCode('F05') && plainCode('A03')) {
      const lg = await newPage(browser);
      await lg.goto(BASE, { waitUntil: 'networkidle2' }); await lg.waitForSelector('#legacy-details');
      await lg.click('#legacy-details summary');
      await lg.type('#access-code', plainCode('F05'));
      await lg.keyboard.press('Enter');
      await ready(lg);
      ok((await ev(lg, () => S.originalQuestions.length)) === FULL_N && (await ev(lg, () => S.edition)) === 'student', 'old student code F05 still works (all AQA-style questions, student edition)');
      ok((await api(lg, 'content/questions.json')).status === 403, 'old student code cannot fetch AQA');
      await shot(lg, 'acct-17-legacy-code');
      const lt = await newPage(browser);
      await lt.goto(BASE, { waitUntil: 'networkidle2' }); await lt.waitForSelector('#legacy-details');
      await lt.click('#legacy-details summary');
      await lt.type('#access-code', plainCode('F02'));
      await lt.keyboard.press('Enter');
      await ready(lt);
      ok((await ev(lt, () => S.edition)) === 'full' && (await navLabels(lt)).includes('AQA original papers'), 'old tutor code F02 still gets the tutor edition');
    } else console.log('SKIP legacy code check (codes file not available)');
  } catch (e) { fail++; console.log('FAIL exception', e && e.stack); }
  await browser.close();
  if (srv) srv.kill();
  console.log(`\n${pass} passed, ${fail} failed · screenshots in ${SHOTS}`);
  process.exit(fail ? 1 : 0);
})();
