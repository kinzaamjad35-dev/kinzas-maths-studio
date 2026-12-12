// Browser test: 🏃 Practical & PE screen with the new 🛠️ Design and Technology (8552) chip beside Physical Education, for a free student and a D&T-plan student. Never prints codes/passwords/keys.
const puppeteer = require('puppeteer-core'); const { spawn } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const path = require('path');
const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots'; fs.mkdirSync(SHOTS, { recursive: true });
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex'), PW = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
const S = 'design-technology', CHIP = `#sci-subjects .chip[data-subject="${S}"]`, PECHIP = '#sci-subjects .chip[data-subject="physical-education"]';
const Q = JSON.parse(fs.readFileSync(path.join(__dirname, '..', `data/practical/${S}/original_questions.json`), 'utf8'));
const FULL = Q.length, S1 = Q.filter((q) => q.set === 1);
let BASE, srv, pass = 0, fail = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function ready(page) { await page.waitForFunction('window.__ready === true', { timeout: 60000 }); await sleep(400); }
const count = (page) => page.$eval('#sci-count', (e) => parseInt(e.textContent, 10));
const imgOk = (el, sel) => el.$eval(sel, (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))).catch(() => false);
async function openDT(page) {
  await page.click('#nav-practical'); await page.waitForSelector(CHIP, { timeout: 10000 });
  await page.click(CHIP);
  await page.waitForFunction((s) => document.querySelector(`#sci-subjects .chip.on[data-subject="${s}"]`) && document.querySelector('#sci-tab-papers'), { timeout: 10000 }, S);
}
const cardIdx = (page, id) => page.$$eval('.sci-q', (c, id) => c.findIndex((x) => x.dataset.qid === id), id);
const msText = (card) => card.$eval('.opanel:not(.hidden) table.mst', (t) => t.textContent).catch(() => '');
(async () => {
  const port = 9500 + Math.floor(Math.random() * 90); BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_PROVIDER: 'mock' }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const errs = [];
  const mk = async (w = 1400, h = 900) => { const c = await browser.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: w, height: h }); p.on('pageerror', (e) => { errs.push(e.message); console.log('  [pageerror]', String(e.message).slice(0, 200)); }); p.on('dialog', (d) => d.accept()); return p; };
  const signUp = async (page, email) => { await page.goto(BASE, { waitUntil: 'networkidle2' }); await page.waitForSelector('#acct-email'); await page.click('#acct-switch'); await page.type('#acct-name', 'DT Student'); await page.type('#acct-email', email); await page.type('#acct-password', PW); await page.click('#acct-submit'); await ready(page); };
  try {
    const page = await mk();
    await signUp(page, `dt-free-${rnd}@preview.kms`);
    await page.click('#nav-practical'); await page.waitForSelector(CHIP);
    ok((await page.$$('#sci-subjects .chip')).length === 3 && await page.$(PECHIP) && await page.$eval(CHIP, (e) => /🛠️/.test(e.textContent) && /Design and Technology \(8552\)/.test(e.textContent)), 'Practical & PE screen: 🏃 Physical Education, 🛠️ Design and Technology (8552) and Food Preparation and Nutrition chips');
    ok(await page.evaluate(() => /Design and Technology \(8552\)/.test(document.body.textContent) && /AO3\/AO4/.test(document.body.textContent) && /12-mark/.test(document.body.textContent)), 'blurb mentions Design and Technology (8552), AO3/AO4 levels and 12-mark questions');
    await openDT(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="dt-"]');
    ok(await page.$('#sci-free') && await page.$eval('#sci-free', (e) => /Design and Technology/.test(e.textContent) && /Original Mock Set 1 \(1 paper\)/.test(e.textContent)), 'free student: Free sample banner for Design and Technology (Set 1, 1 paper)');
    ok((await page.$$('#sci-papers tr[data-paper^="dt-"]')).length === 3, 'papers table lists the 3 D&T papers');
    const cells = await page.$$eval('#sci-papers tr[data-paper] td', (t) => t.map((x) => x.textContent).join(' | '));
    ok((cells.match(/Written paper: core technical, specialist technical, and designing and making principles/g) || []).length === 3, 'paper titles shown (written paper)');
    ok((cells.match(/\| 100 \|/g) || []).length === 3, 'mark totals of 100 shown for all 3 papers');
    ok((cells.match(/2 hours/g) || []).length === 3, 'paper times (2 hours) shown');
    ok(!/Foundation|Higher/.test(cells), 'untiered: no Foundation/Higher tiers');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 4, 'free student: Sets 2–3 (2 papers × 2 buttons) show 🔒 Unlock');
    await page.screenshot({ path: path.join(SHOTS, 'dt-01-free-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    ok(await count(page) === S1.length && S1.length === 13, `free sample: ${S1.length} Set 1 questions (${await count(page)})`);
    ok(await page.$eval('label:has(#sci-unit)', (e) => /^Topic/.test(e.textContent.trim())) && (await page.$$eval('#sci-unit option', (o) => o.length)) === 27, 'filter is by topic (26 areas)');
    ok(!(await page.$('#sci-tier')), 'no tier filter (untiered)');
    ok((await page.$$eval('#sci-paper option', (o) => o.map((x) => x.textContent).join())) === 'All papers,Paper 1', 'paper filter: one written paper');
    ok(await page.$eval('label:has(#sci-ext)', (e) => /6-, 8- and 12-mark extended questions only/.test(e.textContent)), 'extended filter label: 6-, 8- and 12-mark extended questions only');
    // Section A: gear train
    await page.select('#sci-unit', 'MEC'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.units.includes('MEC')).length, 'topic filter: mechanical devices');
    const ig = await cardIdx(page, 'dt-s01-p1-q02');
    let cards = await page.$$('.sci-q');
    ok(ig >= 0 && await cards[ig].$eval('.qhead', (e) => /5 marks/.test(e.textContent) && !/SPaG/.test(e.textContent)), 'gear train card: 5 marks, no SPaG');
    ok(await imgOk(cards[ig], 'img.qimg'), 'question image (gear train figure) loads');
    await (await cards[ig].$('.sci-ms')).click(); await sleep(200);
    let t = await msText(cards[ig]);
    ok(/02\.1/.test(t) && /60 ÷ 20/.test(t) && /3 : 1/.test(t) && /100 rpm/.test(t) && /same direction/i.test(t), 'mark scheme: gear ratio 3 : 1, 100 rpm, same direction');
    // Section C: 12-mark evaluation
    await page.select('#sci-unit', ''); await sleep(200);
    const ie = await cardIdx(page, 'dt-s01-p1-q13');
    cards = await page.$$('.sci-q');
    ok(ie >= 0 && await cards[ie].$eval('.qhead', (e) => /12 marks/.test(e.textContent) && /12-mark question/.test(e.textContent)), 'evaluation card: 12 marks, 12-mark question');
    await (await cards[ie].$('.sci-ms')).click(); await sleep(200);
    t = await msText(cards[ie]);
    ok(/Levels of response — 12 marks/.test(t) && /Level 4/.test(t) && /10–12/.test(t) && /Indicative content/.test(t) && /AO3/.test(t) && /AO4/.test(t), 'mark scheme: 12-mark levels 1–4 with AO3/AO4 and indicative content');
    ok(await cards[ie].$eval('.opanel:not(.hidden) table.mst', (x) => x.querySelectorAll('tr.model-ans p').length >= 4).catch(() => false), 'mark scheme: Grade 8–9 model answer');
    await (await cards[ie].$('.sci-model')).click(); await sleep(200);
    ok(await cards[ie].$eval('.opanel:not(.hidden) > .model', (m) => /Hoot/.test(m.textContent) && /Overall|In conclusion/.test(m.textContent)).catch(() => false), '⭐ Model answer panel: Hoot bird box evaluation with a conclusion');
    await page.setViewport({ width: 1400, height: 5000 }); await sleep(300);
    await page.screenshot({ path: path.join(SHOTS, 'dt-02-free-evaluation-ms.png') });
    await page.setViewport({ width: 1400, height: 900 });
    // working drawing
    await page.select('#sci-unit', 'COM'); await sleep(250);
    const iw = await cardIdx(page, 'dt-s01-p1-q10');
    cards = await page.$$('.sci-q');
    ok(iw >= 0, 'working drawing question present under communication of design ideas');
    await (await cards[iw].$('.sci-ms')).click(); await sleep(200);
    t = await msText(cards[iw]);
    ok(/Plan/.test(t) && /35 mm/.test(t) && /310/.test(t), 'working drawing mark scheme: plan, 35 mm and 310 cm³');
    await page.select('#sci-unit', ''); await page.click('#sci-ext'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.has_extended).length && S1.filter((q) => q.has_extended).length === 3, 'extended filter: the 8-, 6- and 12-mark questions');
    await page.click('#sci-ext'); await sleep(250);
    await page.$$eval('.sci-q', (c) => c[0].querySelectorAll('button').forEach((b) => /Hint|Explanation|Mistakes/.test(b.textContent) && b.click())); await sleep(250);
    const firstParts = await page.$eval('.sci-q', (c) => c.dataset.qid).then((id) => Q.find((q) => q.id === id).parts.length);
    ok(await page.$eval('.sci-q', (c, n) => /Hint/.test(c.textContent) && c.querySelectorAll('ol.steps li').length === n && /Common mistakes/.test(c.textContent), firstParts), 'hint, worked explanation (per part) and common mistakes open');
    // PE chip still works on the same screen
    await page.click(PECHIP); await page.waitForFunction(() => document.querySelector('#sci-subjects .chip.on[data-subject="physical-education"]') && document.querySelector('#sci-tab-papers'), { timeout: 10000 });
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="pe-"]');
    ok((await page.$$('#sci-papers tr[data-paper^="pe-"]')).length === 4 && !(await page.$('#sci-papers tr[data-paper^="dt-"]')), 'switching to Physical Education shows its 4 papers only');
    // D&T plan
    const tok = await page.evaluate(() => localStorage.getItem('kms.session'));
    const call = (p, body, tk) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(body) }).then((r) => r.json());
    const AT = (await call('api/auth/login', { email: ADMIN, password: ADMIN_PW }, '')).token;
    const pay = await call('api/payments', { plan: 's1', ai: false, subjects: [S], method: 'bank', txn_id: 'TXN' + rnd }, tok);
    const ov = await fetch(BASE + 'api/admin/overview', { headers: { Authorization: 'Bearer ' + AT } }).then((r) => r.json());
    await call(`api/admin/payments/${ov.payments.find((x) => x.ref === pay.ref).id}/confirm`, { mode: 'activate' }, AT);
    await page.reload({ waitUntil: 'networkidle2' }); await ready(page);
    await openDT(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="dt-"]');
    ok(!(await page.$('#sci-free')), 'D&T plan: no free-sample banner');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 0, 'D&T plan: no locked papers');
    await page.screenshot({ path: path.join(SHOTS, 'dt-03-plan-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('#sci-count');
    await page.select('#sci-unit', ''); await page.select('#sci-paper', ''); await sleep(200);
    ok(await count(page) === FULL, `D&T plan: all ${FULL} questions listed`);
    await page.select('#sci-unit', 'COM'); await sleep(250);
    const i3 = await cardIdx(page, 'dt-s03-p1-q10');
    ok(i3 >= 0, 'D&T plan: Set 3 shelf bracket drawing question present');
    cards = await page.$$('.sci-q'); await (await cards[i3].$('.sci-ms')).click(); await sleep(200);
    t = await msText(cards[i3]);
    ok(/Third angle/.test(t) && /140 ÷ 5/.test(t) && /28 mm/.test(t) && /8,300/.test(t), 'Set 3 mark scheme: third angle, 140 ÷ 5 = 28 mm, 8,300 mm²');
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#subjects'); await sleep(300);
    ok(await page.$eval(`.subj[data-subject="${S}"]`, (e) => !e.classList.contains('soon')).catch(() => false), 'My plan: Design and Technology listed as available');
    const phone = await mk(390, 844); await signUp(phone, `dt-ph-${rnd}@preview.kms`);
    await phone.evaluate(() => go('practical')); await phone.waitForSelector(CHIP);
    await phone.click(CHIP); await phone.waitForFunction((s) => document.querySelector(`#sci-subjects .chip.on[data-subject="${s}"]`) && document.querySelector('#sci-tab-questions'), {}, S);
    await phone.click('#sci-tab-questions'); await phone.waitForSelector('.sci-q'); await sleep(400);
    await phone.$$eval('.sci-q', (c) => c[0].querySelector('.sci-ms').click()); await sleep(300);
    const fit = await phone.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2);
    await phone.screenshot({ path: path.join(SHOTS, 'dt-04-phone.png') });
    ok(fit, 'phone layout: no horizontal overflow (with a mark scheme open)');
    ok(errs.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
