// Browser test: 🌍 Humanities screen, Religious Studies A (8062) chip beside History and Geography, for a free student and an RS-plan student. Never prints codes/passwords/keys.
const puppeteer = require('puppeteer-core'); const { spawn } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const path = require('path');
const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots'; fs.mkdirSync(SHOTS, { recursive: true });
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex'), PW = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
const S = 'religious-studies-a', CHIP = `#sci-subjects .chip[data-subject="${S}"]`;
const Q = JSON.parse(fs.readFileSync(path.join(__dirname, '..', `data/humanities/${S}/original_questions.json`), 'utf8'));
const FULL = Q.length, S1 = Q.filter((q) => q.set === 1);
let BASE, srv, pass = 0, fail = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function ready(page) { await page.waitForFunction('window.__ready === true', { timeout: 60000 }); await sleep(400); }
const count = (page) => page.$eval('#sci-count', (e) => parseInt(e.textContent, 10));
const imgOk = (el, sel) => el.$eval(sel, (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))).catch(() => false);
async function openRS(page) {
  await page.click('#nav-humanities'); await page.waitForSelector(CHIP, { timeout: 10000 });
  await page.click(CHIP);
  await page.waitForFunction((s) => document.querySelector(`#sci-subjects .chip.on[data-subject="${s}"]`) && document.querySelector('#sci-tab-papers'), { timeout: 10000 }, S);
}
const cardIdx = (page, id) => page.$$eval('.sci-q', (c, id) => c.findIndex((x) => x.dataset.qid === id), id);
(async () => {
  const port = 9600 + Math.floor(Math.random() * 90); BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_PROVIDER: 'mock' }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const errs = [];
  const mk = async (w = 1400, h = 900) => { const c = await browser.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: w, height: h }); p.on('pageerror', (e) => { errs.push(e.message); console.log('  [pageerror]', String(e.message).slice(0, 200)); }); p.on('dialog', (d) => d.accept()); return p; };
  const signUp = async (page, email) => { await page.goto(BASE, { waitUntil: 'networkidle2' }); await page.waitForSelector('#acct-email'); await page.click('#acct-switch'); await page.type('#acct-name', 'RS Student'); await page.type('#acct-email', email); await page.type('#acct-password', PW); await page.click('#acct-submit'); await ready(page); };
  try {
    const page = await mk();
    await signUp(page, `rs-free-${rnd}@preview.kms`);
    await page.click('#nav-humanities'); await page.waitForSelector(CHIP);
    ok((await page.$$('#sci-subjects .chip')).length === 4 && await page.$eval(CHIP, (e) => /🕊️/.test(e.textContent) && /Religious Studies A \(8062\)/.test(e.textContent)) && await page.$('#sci-subjects .chip[data-subject="history"]') && await page.$('#sci-subjects .chip[data-subject="geography"]'), 'Humanities screen: 🕊️ Religious Studies A (8062) chip beside History and Geography');
    ok(await page.$eval('.card', () => /Religious Studies A \(8062\)/.test(document.body.textContent) && /3-mark SPaG grids/.test(document.body.textContent) && /surah:ayah/.test(document.body.textContent)), 'blurb mentions Religious Studies A (8062), surah:ayah references and 3-mark SPaG grids');
    await openRS(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="rs-"]');
    ok(await page.$('#sci-free') && await page.$eval('#sci-free', (e) => /Religious Studies/.test(e.textContent)), 'free student: Free sample banner for Religious Studies A');
    ok((await page.$$('#sci-papers tr[data-paper^="rs-"]')).length === 4, 'papers table lists the 4 RS papers');
    const cells = await page.$$eval('#sci-papers tr[data-paper] td', (t) => t.map((x) => x.textContent).join(' | '));
    ok(/The study of religions: beliefs, teachings and practices/.test(cells) && /Thematic studies/.test(cells), 'paper titles shown (Papers 1 and 2)');
    ok((cells.match(/\| 102 \|/g) || []).length === 2 && (cells.match(/\| 99 \|/g) || []).length === 2, 'mark totals 102 (Paper 1) and 99 (Paper 2) shown');
    ok((cells.match(/1 hour 45 minutes/g) || []).length === 4, 'paper times (1 hour 45 minutes) shown');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 4, 'free student: Set 2 (2 papers × 2 buttons) shows 🔒 Unlock');
    await page.screenshot({ path: path.join(SHOTS, 'rs-01-free-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    ok(await count(page) === S1.length, `free sample: ${S1.length} Set 1 questions (${await count(page)})`);
    ok(await page.$eval('label:has(#sci-unit)', (e) => /^Topic/.test(e.textContent.trim())) && (await page.$$eval('#sci-unit option', (o) => o.length)) === 25, 'filter is by topic (24 areas)');
    ok((await page.$$eval('#sci-paper option', (o) => o.map((x) => x.textContent).join())) === 'Both papers,Paper 1,Paper 2', 'paper filter offers Papers 1 and 2');
    // Christian beliefs: MCQ, Trinity shield, 12-mark + 3 SPaG
    await page.select('#sci-unit', 'CNG'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.units.includes('CNG')).length, 'topic filter: Christian beliefs – the nature of God');
    const ic = await cardIdx(page, 'rs-s01-p1-q01');
    let cards = await page.$$('.sci-q');
    ok(ic >= 0 && await cards[ic].$eval('.qhead', (e) => /27 marks/.test(e.textContent) && /12-mark question \(\+3 SPaG\)/.test(e.textContent) && /Grade 8–9 stretch/.test(e.textContent)), 'Christian beliefs card: 27 marks, 12-mark question (+3 SPaG), Grade 8–9 stretch');
    ok(await imgOk(cards[ic], 'img.qimg'), 'question image loads');
    await (await cards[ic].$('.sci-ms')).click(); await sleep(200);
    ok(await cards[ic].$eval('.opanel:not(.hidden) table.mst', (t) => /01\.1/.test(t.textContent) && /B – Incarnation/.test(t.textContent) && /01\.5/.test(t.textContent) && !/\(01\.1\)/.test(t.textContent)).catch(() => false), 'mark scheme: parts labelled 01.1–01.5, MCQ answer B – Incarnation');
    ok(await cards[ic].$eval('.opanel:not(.hidden) table.mst', (t) => /Level 4 \(10–12 marks\)/.test(t.textContent) && /Level 1 \(1–3 marks\)/.test(t.textContent) && /3 marks: High performance/.test(t.textContent) && /2 marks:/.test(t.textContent) && /1 mark:/.test(t.textContent) && /Indicative content/.test(t.textContent) && t.querySelectorAll('tr.model-ans p').length >= 5).catch(() => false), 'mark scheme: 12-mark levels 1–4, 3-mark SPaG grid, indicative content and Grade 8–9 model essay');
    ok(await cards[ic].$eval('.opanel:not(.hidden) table.mst', (t) => /Content may include/.test(t.textContent) && /sacred writings/.test(t.textContent) && /Genesis 1:1/.test(t.textContent) && t.querySelectorAll('tr.full-ans').length === 2 && t.querySelectorAll('tr.ms-fig img.ms-diagram[data-kind="revision"]').length === 1 && /Revision diagram/.test(t.textContent)).catch(() => false), 'mark scheme: 4/5-mark criteria with "Content may include", sacred-writings mark, full-mark answers and Trinity revision diagram');
    ok(await cards[ic].$eval('img.ms-diagram[data-kind="revision"]', (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))).catch(() => false), 'revision diagram renders');
    await (await cards[ic].$('.sci-model')).click(); await sleep(200);
    ok(await cards[ic].$eval('.opanel:not(.hidden) > .model', (m) => /However/.test(m.textContent) && /In conclusion/.test(m.textContent) && /1 Corinthians 15/.test(m.textContent)).catch(() => false), '⭐ Model answer panel: two-sided essay with scripture and a justified conclusion');
    await page.setViewport({ width: 1400, height: 5000 }); await sleep(300);
    await page.screenshot({ path: path.join(SHOTS, 'rs-02-free-christian-beliefs-ms.png') });
    await page.setViewport({ width: 1400, height: 900 });
    // Islamic practices: Five Pillars diagram
    await page.select('#sci-unit', ''); await page.select('#sci-paper', '1'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.paper.endsWith('p1')).length, 'paper filter: Paper 1');
    const ii = await cardIdx(page, 'rs-s01-p1-q04');
    cards = await page.$$('.sci-q');
    await (await cards[ii].$('.sci-ms')).click(); await sleep(200);
    ok(await cards[ii].$eval('.opanel:not(.hidden) table.mst', (t) => /Level 4 \(10–12 marks\)/.test(t.textContent) && !/SPaG/.test(t.textContent.replace(/Spelling.*$/s, '')) && /Qur'an 2:183/.test(t.textContent) && t.querySelectorAll('img.ms-diagram').length >= 1).catch(() => false), 'Islamic practices: 12-mark levels (no SPaG), Qur\'an surah:ayah reference, Five Pillars diagram');
    // Paper 2 themes
    await page.select('#sci-paper', '2'); await sleep(250);
    const it = await cardIdx(page, 'rs-s01-p2-q01'), id = await cardIdx(page, 'rs-s01-p2-q03');
    cards = await page.$$('.sci-q');
    ok(it >= 0 && await cards[it].$eval('.qhead', (e) => /12-mark question \(\+3 SPaG\)/.test(e.textContent) && /27 marks/.test(e.textContent)) && await cards[id].$eval('.qhead', (e) => /12-mark question/.test(e.textContent) && !/SPaG/.test(e.textContent) && /24 marks/.test(e.textContent)), 'Paper 2: Theme A carries the 3 SPaG marks (27), Theme D does not (24)');
    await (await cards[it].$('.sci-ms')).click(); await sleep(200);
    ok(await cards[it].$eval('.opanel:not(.hidden) table.mst', (t) => /contemporary British society/.test(t.closest('.sci-q').textContent + t.textContent) || /Christianity/.test(t.textContent)).catch(() => false), 'Theme A mark scheme opens (Christianity and another tradition)');
    await page.select('#sci-paper', ''); await page.click('#sci-ext'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.has_extended).length, 'extended-writing filter');
    await page.click('#sci-ext'); await sleep(250);
    await page.$$eval('.sci-q', (c) => c[0].querySelectorAll('button').forEach((b) => /Hint|Explanation|Mistakes/.test(b.textContent) && b.click())); await sleep(250);
    ok(await page.$eval('.sci-q', (c) => /Hint/.test(c.textContent) && c.querySelectorAll('ol.steps li').length === 5 && /Common mistakes/.test(c.textContent)), 'hint, worked explanation (per part) and common mistakes open');
    // RS plan
    const tok = await page.evaluate(() => localStorage.getItem('kms.session'));
    const call = (p, body, t) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) }).then((r) => r.json());
    const AT = (await call('api/auth/login', { email: ADMIN, password: ADMIN_PW }, '')).token;
    const pay = await call('api/payments', { plan: 's1', ai: false, subjects: [S], method: 'bank', txn_id: 'TXN' + rnd }, tok);
    const ov = await fetch(BASE + 'api/admin/overview', { headers: { Authorization: 'Bearer ' + AT } }).then((r) => r.json());
    await call(`api/admin/payments/${ov.payments.find((x) => x.ref === pay.ref).id}/confirm`, { mode: 'activate' }, AT);
    await page.reload({ waitUntil: 'networkidle2' }); await ready(page);
    await openRS(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="rs-"]');
    ok(!(await page.$('#sci-free')), 'RS plan: no free-sample banner');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 0, 'RS plan: no locked papers');
    await page.screenshot({ path: path.join(SHOTS, 'rs-03-plan-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('#sci-count');
    await page.select('#sci-unit', ''); await page.select('#sci-paper', ''); await sleep(200);
    ok(await count(page) === FULL, `RS plan: all ${FULL} questions listed`);
    await page.select('#sci-unit', 'IAN'); await sleep(250);
    const ix = await cardIdx(page, 'rs-s02-p1-q03');
    ok(ix >= 0, 'RS plan: Set 2 Islamic beliefs question present');
    cards = await page.$$('.sci-q'); await (await cards[ix].$('.sci-ms')).click(); await sleep(200);
    ok(await cards[ix].$eval('.opanel:not(.hidden) table.mst', (t) => /Five Roots|Usul ad-Din/.test(t.textContent) && /Level 4 \(10–12 marks\)/.test(t.textContent) && /3 marks: High performance/.test(t.textContent)).catch(() => false), 'RS plan: Set 2 mark scheme (Five Roots, levels, SPaG) opens');
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#subjects'); await sleep(300);
    ok(await page.$eval(`.subj[data-subject="${S}"]`, (e) => !e.classList.contains('soon')).catch(() => false), 'My plan: Religious Studies A listed as available');
    const phone = await mk(390, 844); await signUp(phone, `rs-ph-${rnd}@preview.kms`);
    await phone.evaluate(() => go('humanities')); await phone.waitForSelector(CHIP);
    await phone.click(CHIP); await phone.waitForSelector('#sci-tab-questions');
    await phone.click('#sci-tab-questions'); await phone.waitForSelector('.sci-q'); await sleep(400);
    await phone.$$eval('.sci-q', (c) => c[0].querySelector('.sci-ms').click()); await sleep(300);
    const fit = await phone.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2);
    await phone.screenshot({ path: path.join(SHOTS, 'rs-04-phone.png') });
    ok(fit, 'phone layout: no horizontal overflow (with a mark scheme open)');
    ok(errs.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
