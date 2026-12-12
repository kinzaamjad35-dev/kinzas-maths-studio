// Browser test: 🏃 Practical & PE screen with the new 🍳 Food Preparation and Nutrition (8585) chip beside Design and Technology and Physical Education, for a free student and a Food-plan student. Never prints codes/passwords/keys.
const puppeteer = require('puppeteer-core'); const { spawn } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const path = require('path');
const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots'; fs.mkdirSync(SHOTS, { recursive: true });
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex'), PW = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
const S = 'food-nutrition', CHIP = `#sci-subjects .chip[data-subject="${S}"]`, PECHIP = '#sci-subjects .chip[data-subject="physical-education"]', DTCHIP = '#sci-subjects .chip[data-subject="design-technology"]';
const Q = JSON.parse(fs.readFileSync(path.join(__dirname, '..', `data/practical/${S}/original_questions.json`), 'utf8'));
const FULL = Q.length, S1 = Q.filter((q) => q.set === 1);
let BASE, srv, pass = 0, fail = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function ready(page) { await page.waitForFunction('window.__ready === true', { timeout: 60000 }); await sleep(400); }
const count = (page) => page.$eval('#sci-count', (e) => parseInt(e.textContent, 10));
const imgOk = (el, sel) => el.$eval(sel, (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))).catch(() => false);
async function openFood(page) {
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
  const signUp = async (page, email) => { await page.goto(BASE, { waitUntil: 'networkidle2' }); await page.waitForSelector('#acct-email'); await page.click('#acct-switch'); await page.type('#acct-name', 'Food Student'); await page.type('#acct-email', email); await page.type('#acct-password', PW); await page.click('#acct-submit'); await ready(page); };
  try {
    const page = await mk();
    await signUp(page, `food-free-${rnd}@preview.kms`);
    await page.click('#nav-practical'); await page.waitForSelector(CHIP);
    ok((await page.$$('#sci-subjects .chip')).length === 3 && await page.$(PECHIP) && await page.$(DTCHIP) && await page.$eval(CHIP, (e) => /🍳/.test(e.textContent) && /Food Preparation and Nutrition \(8585\)/.test(e.textContent)), 'Practical & PE screen: Physical Education, Design and Technology and 🍳 Food Preparation and Nutrition (8585) chips');
    ok(await page.evaluate(() => /Food Preparation and Nutrition \(8585\)/.test(document.body.textContent) && /AO1\/AO2\/AO4/.test(document.body.textContent) && /12-mark/.test(document.body.textContent)), 'blurb mentions Food Preparation and Nutrition (8585), AO1/AO2/AO4 levels and 12-mark questions');
    await openFood(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="food-"]');
    ok(await page.$('#sci-free') && await page.$eval('#sci-free', (e) => /Food Preparation and Nutrition/.test(e.textContent) && /Original Mock Set 1 \(1 paper\)/.test(e.textContent)), 'free student: Free sample banner for Food Preparation and Nutrition (Set 1, 1 paper)');
    ok((await page.$$('#sci-papers tr[data-paper^="food-"]')).length === 3, 'papers table lists the 3 Food papers');
    const cells = await page.$$eval('#sci-papers tr[data-paper] td', (t) => t.map((x) => x.textContent).join(' | '));
    ok((cells.match(/Food preparation and nutrition/g) || []).length >= 3, 'paper titles shown (food preparation and nutrition)');
    ok((cells.match(/\| 100 \|/g) || []).length === 3, 'mark totals of 100 shown for all 3 papers');
    ok((cells.match(/1 hour 45 minutes/g) || []).length === 3, 'paper times (1 hour 45 minutes) shown');
    ok(!/Foundation|Higher/.test(cells), 'untiered: no Foundation/Higher tiers');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 4, 'free student: Sets 2–3 (2 papers × 2 buttons) show 🔒 Unlock');
    await page.screenshot({ path: path.join(SHOTS, 'food-01-free-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    ok(await count(page) === S1.length && S1.length === 6, `free sample: ${S1.length} Set 1 questions (${await count(page)})`);
    ok(await page.$eval('label:has(#sci-unit)', (e) => /^Topic/.test(e.textContent.trim())) && (await page.$$eval('#sci-unit option', (o) => o.length)) === 33, 'filter is by topic (32 areas)');
    ok(!(await page.$('#sci-tier')), 'no tier filter (untiered)');
    ok((await page.$$eval('#sci-paper option', (o) => o.map((x) => x.textContent).join())) === 'All papers,Paper 1', 'paper filter: one written paper');
    ok(await page.$eval('label:has(#sci-ext)', (e) => /6-, 8- and 12-mark extended questions only/.test(e.textContent)), 'extended filter label: 6-, 8- and 12-mark extended questions only');
    // Section B: food safety (thermometer + bacterial growth)
    await page.select('#sci-unit', 'BAC'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.units.includes('BAC')).length, 'topic filter: bacterial contamination');
    const ig = await cardIdx(page, 'food-s01-p1-q04');
    let cards = await page.$$('.sci-q');
    ok(ig >= 0 && await cards[ig].$eval('.qhead', (e) => /16 marks/.test(e.textContent) && /6-mark question/.test(e.textContent) && !/SPaG/.test(e.textContent)), 'food safety card: 16 marks, 6-mark question, no SPaG');
    ok(await imgOk(cards[ig], 'img.qimg'), 'question image (thermometer figure) loads');
    await (await cards[ig].$('.sci-ms')).click(); await sleep(200);
    let t = await msText(cards[ig]);
    ok(/04\.1/.test(t) && /75 °C/.test(t) && /danger zone/.test(t) && /180 ÷ 20 = 9/.test(t) && /512 bacteria/.test(t), 'mark scheme: 75 °C, danger zone, 180 ÷ 20 = 9 divisions, 512 bacteria');
    // Section C: 12-mark evaluation
    await page.select('#sci-unit', ''); await sleep(200);
    const ie = await cardIdx(page, 'food-s01-p1-q06');
    cards = await page.$$('.sci-q');
    ok(ie >= 0 && await cards[ie].$eval('.qhead', (e) => /16 marks/.test(e.textContent) && /12-mark question/.test(e.textContent)), 'provenance card: 16 marks, 12-mark question');
    await (await cards[ie].$('.sci-ms')).click(); await sleep(200);
    t = await msText(cards[ie]);
    ok(/Levels of response — 12 marks/.test(t) && /Level 4/.test(t) && /10–12/.test(t) && /Indicative content/.test(t) && /AO1/.test(t) && /AO2/.test(t) && /AO4/.test(t), 'mark scheme: 12-mark levels 1–4 with AO1/AO2/AO4 and indicative content');
    ok(await cards[ie].$eval('.opanel:not(.hidden) table.mst', (x) => x.querySelectorAll('tr.model-ans p').length >= 4).catch(() => false), 'mark scheme: Grade 8–9 model answer');
    await (await cards[ie].$('.sci-model')).click(); await sleep(200);
    ok(await cards[ie].$eval('.opanel:not(.hidden) > .model', (m) => /Hana/.test(m.textContent) && /Overall|In conclusion/.test(m.textContent)).catch(() => false), '⭐ Model answer panel: Hana strawberry dessert evaluation with a conclusion');
    await page.setViewport({ width: 1400, height: 5000 }); await sleep(300);
    await page.screenshot({ path: path.join(SHOTS, 'food-02-free-evaluation-ms.png') });
    await page.setViewport({ width: 1400, height: 900 });
    // nutrition label
    await page.select('#sci-unit', 'LAB'); await sleep(250);
    const iw = await cardIdx(page, 'food-s01-p1-q05');
    cards = await page.$$('.sci-q');
    ok(iw >= 0, 'lasagne label question present under food labelling');
    await (await cards[iw].$('.sci-ms')).click(); await sleep(200);
    t = await msText(cards[iw]);
    ok(/3\.4 × 250 ÷ 100/.test(t) && /8\.5 g/.test(t) && /28\.4 g/.test(t) && /Hindu/.test(t), 'label mark scheme: 3.4 × 250 ÷ 100 = 8.5 g, 28.4 g fat per portion, Hindu adaptation');
    await page.select('#sci-unit', ''); await page.click('#sci-ext'); await sleep(250);
    ok(await count(page) === S1.filter((q) => q.has_extended).length && S1.filter((q) => q.has_extended).length === 4, 'extended filter: the 6-, 8-, 6- and 12-mark questions');
    await page.click('#sci-ext'); await sleep(250);
    await page.$$eval('.sci-q', (c) => c[0].querySelectorAll('button').forEach((b) => /Hint|Explanation|Mistakes/.test(b.textContent) && b.click())); await sleep(250);
    const firstParts = await page.$eval('.sci-q', (c) => c.dataset.qid).then((id) => Q.find((q) => q.id === id).parts.length);
    ok(await page.$eval('.sci-q', (c, n) => /Hint/.test(c.textContent) && c.querySelectorAll('ol.steps li').length === n && /Common mistakes/.test(c.textContent), firstParts), 'hint, worked explanation (per part) and common mistakes open');
    // PE chip still works on the same screen
    await page.click(PECHIP); await page.waitForFunction(() => document.querySelector('#sci-subjects .chip.on[data-subject="physical-education"]') && document.querySelector('#sci-tab-papers'), { timeout: 10000 });
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="pe-"]');
    ok((await page.$$('#sci-papers tr[data-paper^="pe-"]')).length === 4 && !(await page.$('#sci-papers tr[data-paper^="food-"]')), 'switching to Physical Education shows its 4 papers only');
    // Food plan
    const tok = await page.evaluate(() => localStorage.getItem('kms.session'));
    const call = (p, body, tk) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(body) }).then((r) => r.json());
    const AT = (await call('api/auth/login', { email: ADMIN, password: ADMIN_PW }, '')).token;
    const pay = await call('api/payments', { plan: 's1', ai: false, subjects: [S], method: 'bank', txn_id: 'TXN' + rnd }, tok);
    const ov = await fetch(BASE + 'api/admin/overview', { headers: { Authorization: 'Bearer ' + AT } }).then((r) => r.json());
    await call(`api/admin/payments/${ov.payments.find((x) => x.ref === pay.ref).id}/confirm`, { mode: 'activate' }, AT);
    await page.reload({ waitUntil: 'networkidle2' }); await ready(page);
    await openFood(page);
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers tr[data-paper^="food-"]');
    ok(!(await page.$('#sci-free')), 'Food plan: no free-sample banner');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 0, 'Food plan: no locked papers');
    await page.screenshot({ path: path.join(SHOTS, 'food-03-plan-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('#sci-count');
    await page.select('#sci-unit', ''); await page.select('#sci-paper', ''); await sleep(200);
    ok(await count(page) === FULL, `Food plan: all ${FULL} questions listed`);
    await page.select('#sci-unit', 'BAC'); await sleep(250);
    const i3 = await cardIdx(page, 'food-s03-p1-q04');
    ok(i3 >= 0, 'Food plan: Set 3 Hillcrest burgers food safety question present');
    cards = await page.$$('.sci-q'); await (await cards[i3].$('.sci-ms')).click(); await sleep(200);
    t = await msText(cards[i3]);
    ok(/−18 °C/.test(t) && /100 ÷ 20 = 5/.test(t) && /200 × 2⁵/.test(t) && /6400 bacteria/.test(t), 'Set 3 mark scheme: −18 °C freezer, 100 ÷ 20 = 5 divisions, 200 × 2⁵ = 6400 bacteria');
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#subjects'); await sleep(300);
    ok(await page.$eval(`.subj[data-subject="${S}"]`, (e) => !e.classList.contains('soon')).catch(() => false), 'My plan: Design and Technology listed as available');
    const phone = await mk(390, 844); await signUp(phone, `food-ph-${rnd}@preview.kms`);
    await phone.evaluate(() => go('practical')); await phone.waitForSelector(CHIP);
    await phone.click(CHIP); await phone.waitForFunction((s) => document.querySelector(`#sci-subjects .chip.on[data-subject="${s}"]`) && document.querySelector('#sci-tab-questions'), {}, S);
    await phone.click('#sci-tab-questions'); await phone.waitForSelector('.sci-q'); await sleep(400);
    await phone.$$eval('.sci-q', (c) => c[0].querySelector('.sci-ms').click()); await sleep(300);
    const fit = await phone.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2);
    await phone.screenshot({ path: path.join(SHOTS, 'food-04-phone.png') });
    ok(fit, 'phone layout: no horizontal overflow (with a mark scheme open)');
    ok(errs.length === 0, 'no page errors');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
