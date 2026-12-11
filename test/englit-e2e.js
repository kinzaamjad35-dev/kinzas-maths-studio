// Browser test: English screen → English Literature (8702) for a free student and a Literature-plan student. Never prints codes/passwords/keys.
const puppeteer = require('puppeteer-core'); const { spawn } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const path = require('path');
const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots'; fs.mkdirSync(SHOTS, { recursive: true });
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex'), PW = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
const FULL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/english/english-lit/original_questions.json'), 'utf8')).length;
let BASE, srv, pass = 0, fail = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function ready(page) { await page.waitForFunction('window.__ready === true', { timeout: 60000 }); await sleep(400); }
const imgLoads = (page, sel) => page.$eval(sel, (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false)))));
const count = (page) => page.$eval('#sci-count', (e) => parseInt(e.textContent, 10));
async function openLit(page) {
  await page.click('#nav-english'); await page.waitForSelector('#sci-subjects .chip[data-subject="english-lit"]', { timeout: 10000 });
  await page.click('#sci-subjects .chip[data-subject="english-lit"]');
  await page.waitForFunction(() => document.querySelector('#sci-subjects .chip.on[data-subject="english-lit"]') && document.querySelector('#sci-tab-papers'), { timeout: 10000 });
}
(async () => {
  const port = 8900 + Math.floor(Math.random() * 90); BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_PROVIDER: 'mock' }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const errs = [];
  const mk = async (w = 1400, h = 900) => { const c = await browser.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: w, height: h }); p.on('pageerror', (e) => { errs.push(e.message); console.log('  [pageerror]', String(e.message).slice(0, 200)); }); p.on('dialog', (d) => d.accept()); return p; };
  const signUp = async (page, email) => { await page.goto(BASE, { waitUntil: 'networkidle2' }); await page.waitForSelector('#acct-email'); await page.click('#acct-switch'); await page.type('#acct-name', 'Lit'); await page.type('#acct-email', email); await page.type('#acct-password', PW); await page.click('#acct-submit'); await ready(page); };
  try {
    const page = await mk();
    await signUp(page, `lit-free-${rnd}@preview.kms`);
    await openLit(page);
    ok((await page.$$('#sci-subjects .chip')).length === 2 && await page.$eval('#sci-subjects .chip.on', (e) => /English Literature \(8702\)/.test(e.textContent)), 'English screen: Literature (8702) chip selected next to Language');
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper]');
    ok(await page.$('#sci-free') && await page.$eval('#sci-free', (e) => /English Literature/.test(e.textContent)), 'free student: Free sample banner for English Literature');
    ok((await page.$$('#sci-papers tr[data-paper^="lit-"]')).length === 4, 'papers table lists the 4 Literature papers');
    const cells = await page.$$eval('#sci-papers tr[data-paper] td', (t) => t.map((x) => x.textContent).join(' | '));
    ok(/Shakespeare and the 19th-century novel/.test(cells) && /Modern texts and poetry/.test(cells) && /\b64\b/.test(cells) && /\b96\b/.test(cells), 'paper titles and totals (64 / 96) shown');
    ok(/Section A: Shakespeare \(34\)/.test(cells) && /Section C: Unseen poetry \(32\)/.test(cells), 'sections and their marks shown');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 4, 'free student: Set 2 (2 papers × 2 buttons) shows 🔒 Unlock');
    await page.screenshot({ path: path.join(SHOTS, 'lit-01-free-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    ok(await count(page) === 12, `free sample: 12 Set 1 questions (${await count(page)})`);
    ok(await page.$eval('label:has(#sci-unit)', (e) => /^Text/.test(e.textContent.trim())), 'filter is by text (Macbeth, Jekyll and Hyde, …)');
    await page.select('#sci-unit', 'MAC'); await sleep(250);
    ok(await count(page) === 1 && await page.$eval('.sci-q .qhead b', (e) => e.textContent === 'Question 01'), 'text filter: Macbeth → Question 01');
    ok(await imgLoads(page, '.sci-q img.qimg'), 'question image (extract + task) loads');
    await page.click('.sci-q .sci-src'); await sleep(300);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) .srcview', (e) => /Extract for Question 01/.test(e.textContent) && e.querySelectorAll('.sl').length > 20 && /Vaulting ambition/.test(e.textContent)).catch(() => false), 'Source panel shows the numbered Macbeth extract');
    await page.click('.sci-q .sci-ms'); await sleep(200);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) table.mst', (t) => /Level 6/.test(t.textContent) && /AO4 — spelling, punctuation and grammar/.test(t.textContent) && /Indicative content/.test(t.textContent)).catch(() => false), 'mark scheme: six-level AO1–AO3 grid, AO4 grid and indicative content');
    await page.click('.sci-q .sci-model'); await sleep(200);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) .model', (e) => e.querySelectorAll('p').length >= 5).catch(() => false), 'Grade 8–9 model essay opens');
    await page.setViewport({ width: 1400, height: 3600 }); await sleep(300);
    await page.screenshot({ path: path.join(SHOTS, 'lit-02-free-macbeth-card.png') });
    await page.setViewport({ width: 1400, height: 900 });
    await page.select('#sci-unit', 'U2'); await sleep(250);
    ok(await count(page) === 1 && await page.$eval('.sci-q .qhead b', (e) => e.textContent === 'Question 27.2'), 'text filter: unseen comparison → Question 27.2');
    await page.click('.sci-q .sci-src'); await sleep(300);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) .srcview', (e) => /Night Shift/.test(e.textContent) && /Four O’Clock Loaves/.test(e.textContent) && e.querySelectorAll('.srclines.poem').length === 2).catch(() => false), '27.2 shows both original unseen poems');
    await page.click('.sci-q .sci-ms'); await sleep(200);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) table.mst', (t) => /AO2 — comparing the poets/.test(t.textContent) && /Level 4/.test(t.textContent)).catch(() => false), '27.2 mark scheme: AO2 8-mark grid');
    await page.screenshot({ path: path.join(SHOTS, 'lit-03-free-unseen.png') });
    await page.select('#sci-unit', 'AIC'); await sleep(250);
    ok(await count(page) === 2 && !(await page.$('.sci-q .sci-src')), 'An Inspector Calls: 2 closed-book prompts, no printed text');
    await page.select('#sci-unit', ''); await page.select('#sci-paper', '2'); await sleep(250);
    ok(await count(page) === 8, 'paper filter: Paper 2 → 8 sample questions');
    // pay for English Literature via API (admin confirms) then reload
    const tok = await page.evaluate(() => localStorage.getItem('kms.session'));
    const call = (p, body, t) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) }).then((r) => r.json());
    const AT = (await call('api/auth/login', { email: ADMIN, password: ADMIN_PW }, '')).token;
    const pay = await call('api/payments', { plan: 's1', ai: false, subjects: ['english-lit'], method: 'bank', txn_id: 'TXN' + rnd }, tok);
    const ov = await fetch(BASE + 'api/admin/overview', { headers: { Authorization: 'Bearer ' + AT } }).then((r) => r.json());
    await call(`api/admin/payments/${ov.payments.find((x) => x.ref === pay.ref).id}/confirm`, { mode: 'activate' }, AT);
    await page.reload({ waitUntil: 'networkidle2' }); await ready(page);
    await openLit(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="lit-"]');
    ok(!(await page.$('#sci-free')), 'Literature plan: no free-sample banner');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 0, 'Literature plan: no locked papers');
    await page.screenshot({ path: path.join(SHOTS, 'lit-04-plan-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('#sci-count');
    await page.select('#sci-unit', ''); await page.select('#sci-paper', ''); await sleep(200);
    ok(await count(page) === FULL, `Literature plan: all ${FULL} questions listed`);
    await page.select('#sci-unit', 'PC'); await sleep(250);
    const s2 = await page.$$eval('.sci-q', (c) => c.findIndex((x) => /lit-s02-2/.test(x.dataset.qid)));
    ok(s2 >= 0, 'Literature plan: Set 2 Power and conflict question present');
    const cards = await page.$$('.sci-q'); await (await cards[s2].$('.sci-src')).click(); await sleep(200);
    ok(await cards[s2].$eval('.opanel:not(.hidden) .srcview', (e) => /Exposure/.test(e.textContent) && /But nothing happens/.test(e.textContent)).catch(() => false), 'Literature plan: Set 2 anthology poem (Exposure) opens');
    // English Language still on its free sample for a Literature-only plan
    await page.click('#sci-subjects .chip[data-subject="english-lang"]');
    await page.waitForFunction(() => document.querySelector('#sci-subjects .chip.on[data-subject="english-lang"]') && document.querySelector('#sci-free'), { timeout: 10000 }).then(() => ok(true, 'English Language: still the free sample for a Literature-only plan'), () => ok(false, 'English Language: still the free sample for a Literature-only plan'));
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#subjects'); await sleep(300);
    ok(await page.$eval('.subj[data-subject="english-lit"]', (e) => !e.classList.contains('soon')), 'My plan: English Literature listed as available');
    const phone = await mk(390, 844); await signUp(phone, `lit-ph-${rnd}@preview.kms`);
    await phone.evaluate(() => go('english')); await phone.waitForSelector('#sci-subjects .chip[data-subject="english-lit"]');
    await phone.click('#sci-subjects .chip[data-subject="english-lit"]'); await phone.waitForFunction(() => document.querySelector('#sci-subjects .chip.on[data-subject="english-lit"]') && document.querySelector('#sci-tab-papers'));
    await phone.click('#sci-tab-questions'); await phone.waitForSelector('.sci-q'); await sleep(400);
    await phone.screenshot({ path: path.join(SHOTS, 'lit-05-phone.png') });
    ok(true, 'phone layout rendered');
    ok(errs.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
