// Browser test: English screen (English Language 8700) for a free student and an English-plan student. Never prints codes/passwords/keys.
const puppeteer = require('puppeteer-core'); const { spawn } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const path = require('path');
const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots'; fs.mkdirSync(SHOTS, { recursive: true });
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex'), PW = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
const FULL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/english/english-lang/original_questions.json'), 'utf8')).length;
let BASE, srv, pass = 0, fail = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function ready(page) { await page.waitForFunction('window.__ready === true', { timeout: 60000 }); await sleep(400); }
const imgLoads = (page, sel) => page.$eval(sel, (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false)))));
(async () => {
  const port = 8900 + Math.floor(Math.random() * 90); BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_PROVIDER: 'mock' }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const errs = [];
  const mk = async (w = 1400, h = 900) => { const c = await browser.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: w, height: h }); p.on('pageerror', (e) => { errs.push(e.message); console.log('  [pageerror]', String(e.message).slice(0, 200)); }); p.on('dialog', (d) => d.accept()); return p; };
  const signUp = async (page, email) => { await page.goto(BASE, { waitUntil: 'networkidle2' }); await page.waitForSelector('#acct-email'); await page.click('#acct-switch'); await page.type('#acct-name', 'Eng'); await page.type('#acct-email', email); await page.type('#acct-password', PW); await page.click('#acct-submit'); await ready(page); };
  try {
    const page = await mk();
    await signUp(page, `eng-free-${rnd}@preview.kms`);
    ok(await page.$('#nav-english') && await page.$('#nav-science'), 'nav: English and Science entries for a signed-in student');
    await page.click('#nav-english'); await page.waitForSelector('#sci-papers', { timeout: 10000 });
    ok(await page.$eval('h1', (e) => /English/.test(e.textContent)), 'English screen heading');
    ok((await page.$$('#sci-subjects .chip')).length === 2 && await page.$('#sci-subjects .chip[data-subject="english-lang"].on') && await page.$('#sci-subjects .chip[data-subject="english-lit"]'), 'subject selector: English Language (8700, selected) and English Literature (8702) chips');
    ok(await page.$('#sci-free'), 'free student: Free sample banner on English Language');
    ok((await page.$$('#sci-papers tr[data-paper]')).length === 4, 'papers table lists all 4 papers');
    const heads = await page.$$eval('#sci-papers th', (t) => t.map((x) => x.textContent));
    ok(!heads.includes('Tier') && heads.includes('Sections'), 'untiered layout: no Tier column, Sections shown');
    ok(await page.$$eval('#sci-papers tr[data-paper] td', (t) => t.some((x) => /Explorations in Creative Reading and Writing/.test(x.textContent)) && t.some((x) => /Writers' Viewpoints and Perspectives/.test(x.textContent))), 'paper titles shown');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 4, 'free student: Set 2 (2 papers × 2 buttons) shows 🔒 Unlock');
    await page.screenshot({ path: path.join(SHOTS, 'eng-01-free-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    const n = await page.$$eval('.sci-q', (x) => x.length); ok(n === 10, `free sample: 10 question cards (Set 1) (${n})`);
    ok(await imgLoads(page, '.sci-q img.qimg'), 'question image loads for a sample question');
    await page.click('.sci-q .sci-src'); await sleep(300);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) .srclines', (e) => e.querySelectorAll('.sl').length > 30 && e.querySelectorAll('.sl.hl').length > 3).catch(() => false), 'Source panel shows numbered lines with the question\'s lines highlighted');
    await page.click('.sci-q .sci-ms'); await sleep(200);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) table.mst', (t) => t.rows.length > 4).catch(() => false), 'Q1 mark scheme opens');
    await page.click('.sci-q .sci-model'); await sleep(200);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) .model', (e) => e.querySelectorAll('p').length >= 4).catch(() => false), 'Grade 8–9 model answer opens');
    await page.screenshot({ path: path.join(SHOTS, 'eng-02-free-question-panels.png') });
    await page.select('#sci-unit', 'R2'); await sleep(250);
    ok(/^2 question/.test(await page.$eval('#sci-count', (e) => e.textContent.trim())), 'skill filter: Language analysis (AO2) → 2 sample questions');
    await page.click('.sci-q .sci-ms'); await sleep(200);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) .lvbox', (e) => /Level 4/.test(e.textContent)).catch(() => false), 'level-based mark scheme shows Level 4 descriptor');
    await page.select('#sci-unit', ''); await page.select('#sci-paper', '2'); await sleep(250);
    ok(/^5 question/.test(await page.$eval('#sci-count', (e) => e.textContent.trim())), 'paper filter: Paper 2 → 5 sample questions');
    await page.select('#sci-paper', ''); await page.select('#sci-unit', 'W1'); await sleep(250);
    await page.click('.sci-q .sci-ms'); await sleep(200);
    ok(await page.$eval('.sci-q .opanel:not(.hidden)', (e) => /AO5 — content and organisation/.test(e.textContent) && /AO6 — technical accuracy/.test(e.textContent)).catch(() => false), 'writing mark scheme: AO5 and AO6 grids');
    await page.screenshot({ path: path.join(SHOTS, 'eng-03-free-writing-ms.png') });
    await page.click('.sci-q .sci-model'); await sleep(200);
    await page.setViewport({ width: 1400, height: 3200 }); await sleep(300);
    await page.screenshot({ path: path.join(SHOTS, 'eng-03b-writing-card.png') });
    await page.setViewport({ width: 1400, height: 900 });
    // My plan: English selectable alongside Maths and the sciences
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#subjects'); await sleep(300);
    ok(await page.$eval('.subj[data-subject="english-lang"]', (e) => !e.classList.contains('soon')) && await page.$eval('.subj[data-subject="physics"]', (e) => !e.classList.contains('soon')), 'My plan: English Language selectable (with the sciences)');
    ok(await page.$eval('.subj[data-subject="english-lit"]', (e) => !e.classList.contains('soon')), 'My plan: English Literature selectable too');
    // pay for English Language via API (admin confirms) then reload
    const tok = await page.evaluate(() => localStorage.getItem('kms.session'));
    const call = (p, body, t) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) }).then((r) => r.json());
    const AT = (await call('api/auth/login', { email: ADMIN, password: ADMIN_PW }, '')).token;
    const pay = await call('api/payments', { plan: 's1', ai: false, subjects: ['english-lang'], method: 'bank', txn_id: 'TXN' + rnd }, tok);
    const ov = await fetch(BASE + 'api/admin/overview', { headers: { Authorization: 'Bearer ' + AT } }).then((r) => r.json());
    await call(`api/admin/payments/${ov.payments.find((x) => x.ref === pay.ref).id}/confirm`, { mode: 'activate' }, AT);
    await page.reload({ waitUntil: 'networkidle2' }); await ready(page);
    await page.click('#nav-english'); await page.waitForSelector('#sci-tab-papers');
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers');
    ok(!(await page.$('#sci-free')), 'English plan: no free-sample banner');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 0, 'English plan: no locked papers');
    await page.screenshot({ path: path.join(SHOTS, 'eng-04-plan-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('#sci-count');
    await page.select('#sci-unit', ''); await sleep(200);
    ok(new RegExp('^' + FULL + ' question').test(await page.$eval('#sci-count', (e) => e.textContent.trim())), `English plan: all ${FULL} questions listed`);
    // Set 2 question: source panel now available
    const s2 = await page.$$eval('.sci-q', (c) => c.findIndex((x) => /eng-s02/.test(x.dataset.qid)));
    ok(s2 >= 0, 'English plan: Set 2 questions present');
    const cards = await page.$$('.sci-q');
    const btn = await cards[s2].$('.sci-src'); if (btn) { await btn.click(); await sleep(200); }
    ok(await cards[s2].$eval('.opanel:not(.hidden) .srclines', (e) => e.querySelectorAll('.sl').length > 20).catch(() => false), 'English plan: Set 2 source text opens');
    // Science untouched
    await page.click('#nav-science'); await page.waitForSelector('#sci-tab-papers');
    ok((await page.$$('#sci-subjects .chip')).length === 5 && await page.$('#sci-free'), 'Science screen: 5 chips (incl. Combined Science: Trilogy and Synergy), still free sample for an English-only plan');
    await page.click('#nav button[data-go="originals"]'); await sleep(800);
    ok(await page.$('#free-banner'), 'Maths: still the free sample for an English-only plan');
    const phone = await mk(390, 844); await signUp(phone, `eng-ph-${rnd}@preview.kms`);
    await phone.evaluate(() => go('english')); await phone.waitForSelector('#sci-papers'); await sleep(300);
    await phone.screenshot({ path: path.join(SHOTS, 'eng-05-phone.png') });
    ok(true, 'phone layout rendered');
    ok(errs.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
