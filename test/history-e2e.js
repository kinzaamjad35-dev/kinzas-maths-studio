// Browser test: 🌍 Humanities screen, History (8145) chip beside Geography, for a free student and a History-plan student. Never prints codes/passwords/keys.
const puppeteer = require('puppeteer-core'); const { spawn } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const path = require('path');
const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots'; fs.mkdirSync(SHOTS, { recursive: true });
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex'), PW = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
const Q = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/humanities/history/original_questions.json'), 'utf8'));
const FULL = Q.length, S1 = Q.filter((q) => q.set === 1);
let BASE, srv, pass = 0, fail = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function ready(page) { await page.waitForFunction('window.__ready === true', { timeout: 60000 }); await sleep(400); }
const count = (page) => page.$eval('#sci-count', (e) => parseInt(e.textContent, 10));
const imgOk = (el, sel) => el.$eval(sel, (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))).catch(() => false);
async function openHis(page) {
  await page.click('#nav-humanities'); await page.waitForSelector('#sci-subjects .chip[data-subject="history"]', { timeout: 10000 });
  await page.click('#sci-subjects .chip[data-subject="history"]');
  await page.waitForFunction(() => document.querySelector('#sci-subjects .chip.on[data-subject="history"]') && document.querySelector('#sci-tab-papers'), { timeout: 10000 });
}
const cardIdx = (page, id) => page.$$eval('.sci-q', (c, id) => c.findIndex((x) => x.dataset.qid === id), id);
(async () => {
  const port = 9500 + Math.floor(Math.random() * 90); BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_PROVIDER: 'mock' }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const errs = [];
  const mk = async (w = 1400, h = 900) => { const c = await browser.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: w, height: h }); p.on('pageerror', (e) => { errs.push(e.message); console.log('  [pageerror]', String(e.message).slice(0, 200)); }); p.on('dialog', (d) => d.accept()); return p; };
  const signUp = async (page, email) => { await page.goto(BASE, { waitUntil: 'networkidle2' }); await page.waitForSelector('#acct-email'); await page.click('#acct-switch'); await page.type('#acct-name', 'Historian'); await page.type('#acct-email', email); await page.type('#acct-password', PW); await page.click('#acct-submit'); await ready(page); };
  try {
    const page = await mk();
    await signUp(page, `his-free-${rnd}@preview.kms`);
    ok(await page.$eval('#nav-humanities', (e) => /🌍/.test(e.textContent) && /Humanities/.test(e.textContent)).catch(() => false), 'nav: 🌍 Humanities button');
    await page.click('#nav-humanities'); await page.waitForSelector('#sci-subjects .chip[data-subject="history"]');
    ok((await page.$$('#sci-subjects .chip')).length === 4 && await page.$eval('#sci-subjects .chip[data-subject="history"]', (e) => /📜/.test(e.textContent) && /History \(8145\)/.test(e.textContent)) && await page.$eval('#sci-subjects .chip[data-subject="geography"]', (e) => /Geography \(8035\)/.test(e.textContent)), 'Humanities screen: 📜 History (8145) and 🌍 Geography (8035) chips');
    await page.waitForSelector('.card', { timeout: 10000 });
    ok(await page.$eval('.card', () => /History \(8145\)/.test(document.body.textContent) && /fictional historians/.test(document.body.textContent) && /4-mark SPaG/.test(document.body.textContent)), 'blurb mentions History (8145), fictional historians and 4-mark SPaG');
    await openHis(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="his-"]');
    ok(await page.$('#sci-free') && await page.$eval('#sci-free', (e) => /History/.test(e.textContent)), 'free student: Free sample banner for History');
    ok((await page.$$('#sci-papers tr[data-paper^="his-"]')).length === 4, 'papers table lists the 4 History papers');
    const cells = await page.$$eval('#sci-papers tr[data-paper] td', (t) => t.map((x) => x.textContent).join(' | '));
    ok(/Understanding the modern world/.test(cells) && /Shaping the nation/.test(cells), 'paper titles shown (Papers 1 and 2)');
    ok((cells.match(/\| 84 \|/g) || []).length === 4, 'mark totals 84 shown for all 4 papers');
    ok((cells.match(/2 hours/g) || []).length === 4, 'paper times (2 hours) shown');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 4, 'free student: Set 2 (2 papers × 2 buttons) shows 🔒 Unlock');
    await page.screenshot({ path: path.join(SHOTS, 'his-01-free-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    ok(await count(page) === S1.length, `free sample: ${S1.length} Set 1 question groups (${await count(page)})`);
    ok(await page.$eval('label:has(#sci-unit)', (e) => /^Topic/.test(e.textContent.trim())) && (await page.$$eval('#sci-unit option', (o) => o.length)) === 15, 'filter is by topic (14 areas)');
    ok((await page.$$eval('#sci-paper option', (o) => o.map((x) => x.textContent).join())) === 'Both papers,Paper 1,Paper 2', 'paper filter offers Papers 1 and 2');
    ok(await page.$('#sci-ext'), 'History shows an extended-writing filter');
    // interpretations card (Questions 01–03)
    await page.select('#sci-unit', 'GDM'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.units.includes('GDM')).length, 'topic filter: Germany, the growth of democracy');
    const ii = await cardIdx(page, 'his-s01-p1-q01');
    let cards = await page.$$('.sci-q');
    ok(ii >= 0 && await cards[ii].$eval('.qhead', (e) => /Resource: Interpretations A and B: the Stresemann years/.test(e.textContent) && /8-mark question/.test(e.textContent)), 'interpretations card: resource tag and 8-mark question tag');
    ok(await imgOk(cards[ii], 'img.qimg'), 'question image (interpretations) loads');
    await (await cards[ii].$('.sci-ms')).click(); await sleep(200);
    ok(await cards[ii].$eval('.opanel:not(.hidden) table.mst', (t) => /(^|\D)01(\D|$)/.test(t.textContent) && !/\(01\)/.test(t.textContent) && /Level 2 \(3–4 marks\)/.test(t.textContent) && /Level 4 \(7–8 marks\)/.test(t.textContent) && /Halstead/.test(t.textContent)).catch(() => false), 'mark scheme: questions labelled 01–03 (no brackets), 4- and 8-mark level grids');
    await page.setViewport({ width: 1400, height: 3000 }); await sleep(300);
    await page.screenshot({ path: path.join(SHOTS, 'his-02-free-interpretations.png') });
    await page.setViewport({ width: 1400, height: 900 });
    // 16 + 4 SPaG essay with timeline
    await page.select('#sci-unit', ''); await page.select('#sci-paper', '1'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.paper.endsWith('p1')).length, 'paper filter: Paper 1');
    const ie = await cardIdx(page, 'his-s01-p1-q10');
    cards = await page.$$('.sci-q');
    ok(ie >= 0 && await cards[ie].$eval('.qhead', (e) => /16-mark question \(\+4 SPaG\)/.test(e.textContent) && /Grade 8–9 stretch/.test(e.textContent)), 'essay card tags: 16-mark question (+4 SPaG), Grade 8–9 stretch');
    await (await cards[ie].$('.sci-ms')).click(); await sleep(200);
    ok(await cards[ie].$eval('.opanel:not(.hidden) table.mst', (t) => /Level 4 \(13–16 marks\)/.test(t.textContent) && /SPaG/.test(t.textContent) && /4 marks: High performance/.test(t.textContent) && /Level 2 \(2–3 marks\)/.test(t.textContent) && /1 mark: Threshold|Level 1 \(1/.test(t.textContent) && /Indicative content/.test(t.textContent) && /Nazi–Soviet Pact/.test(t.textContent) && t.querySelectorAll('tr.ms-fig img.ms-diagram[data-kind="timeline"]').length === 1 && t.querySelectorAll('tr.model-ans').length === 1 && t.querySelectorAll('tr.model-ans p').length >= 5).catch(() => false), 'mark scheme: 16-mark level grid, 4-mark SPaG grid, indicative content, chronology and Grade 8–9 model essay');
    await (await cards[ie].$('.sci-model')).click(); await sleep(200);
    ok(await cards[ie].$eval('.opanel:not(.hidden) > .model', (m) => /However/.test(m.textContent) && /Overall|In conclusion/.test(m.textContent) && m.querySelectorAll('p').length >= 5).catch(() => false), '⭐ Model answer panel: two-sided Grade 8–9 essay with a judgement');
    await page.setViewport({ width: 1400, height: 4000 }); await sleep(300);
    await page.screenshot({ path: path.join(SHOTS, 'his-03-free-essay-ms.png') });
    await page.setViewport({ width: 1400, height: 900 });
    // Paper 2: Health factor essay (+4 SPaG) and the Armada
    await page.select('#sci-paper', '2'); await sleep(250);
    const ih = await cardIdx(page, 'his-s01-p2-q04');
    cards = await page.$$('.sci-q');
    ok(ih >= 0 && await cards[ih].$eval('.qhead', (e) => /16-mark question \(\+4 SPaG\)/.test(e.textContent)), 'Paper 2 Health essay: 16-mark question (+4 SPaG)');
    await page.select('#sci-paper', ''); await page.click('#sci-ext'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.has_extended).length, 'extended-writing filter');
    await page.click('#sci-ext'); await sleep(250);
    await page.$$eval('.sci-q', (c) => c[0].querySelectorAll('button').forEach((b) => /Hint|Explanation|Mistakes/.test(b.textContent) && b.click())); await sleep(250);
    ok(await page.$eval('.sci-q', (c) => /Hint/.test(c.textContent) && c.querySelectorAll('ol.steps li').length >= 3 && /Common mistakes/.test(c.textContent)), 'hint, worked explanation (per part) and common mistakes open');
    // History plan
    const tok = await page.evaluate(() => localStorage.getItem('kms.session'));
    const call = (p, body, t) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) }).then((r) => r.json());
    const AT = (await call('api/auth/login', { email: ADMIN, password: ADMIN_PW }, '')).token;
    const pay = await call('api/payments', { plan: 's1', ai: false, subjects: ['history'], method: 'bank', txn_id: 'TXN' + rnd }, tok);
    const ov = await fetch(BASE + 'api/admin/overview', { headers: { Authorization: 'Bearer ' + AT } }).then((r) => r.json());
    await call(`api/admin/payments/${ov.payments.find((x) => x.ref === pay.ref).id}/confirm`, { mode: 'activate' }, AT);
    await page.reload({ waitUntil: 'networkidle2' }); await ready(page);
    await openHis(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="his-"]');
    ok(!(await page.$('#sci-free')), 'History plan: no free-sample banner');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 0, 'History plan: no locked papers');
    await page.screenshot({ path: path.join(SHOTS, 'his-04-plan-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('#sci-count');
    await page.select('#sci-unit', ''); await page.select('#sci-paper', ''); await sleep(200);
    ok(await count(page) === FULL, `History plan: all ${FULL} question groups listed`);
    await page.select('#sci-unit', 'EHE'); await sleep(250);
    const ix = await cardIdx(page, 'his-s02-p2-q08');
    ok(ix >= 0, 'History plan: Set 2 historic-environment question (Hardwick Hall) present');
    cards = await page.$$('.sci-q'); await (await cards[ix].$('.sci-ms')).click(); await sleep(200);
    ok(await cards[ix].$eval('.opanel:not(.hidden) table.mst', (t) => /Hardwick Hall/.test(t.textContent) && /Level 4 \(13–16 marks\)/.test(t.textContent) && /1597/.test(t.textContent)).catch(() => false), 'History plan: Set 2 Hardwick Hall mark scheme opens');
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#subjects'); await sleep(300);
    ok(await page.$eval('.subj[data-subject="history"]', (e) => !e.classList.contains('soon')).catch(() => false), 'My plan: History listed as available');
    const phone = await mk(390, 844); await signUp(phone, `his-ph-${rnd}@preview.kms`);
    await phone.evaluate(() => go('humanities')); await phone.waitForSelector('#sci-subjects .chip[data-subject="history"]');
    await phone.click('#sci-subjects .chip[data-subject="history"]'); await phone.waitForSelector('#sci-tab-questions');
    await phone.click('#sci-tab-questions'); await phone.waitForSelector('.sci-q'); await sleep(400);
    const fit = await phone.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2);
    await phone.screenshot({ path: path.join(SHOTS, 'his-05-phone.png') });
    ok(fit, 'phone layout: no horizontal overflow');
    ok(errs.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
