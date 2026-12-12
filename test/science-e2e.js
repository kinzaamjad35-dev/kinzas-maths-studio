// Browser test: Science screen (Biology) for a free student and a Biology-plan student. Never prints codes/passwords/keys.
const puppeteer = require('puppeteer-core'); const { spawn } = require('child_process'); const crypto = require('crypto'); const fs = require('fs'); const path = require('path');
const SHOTS = process.env.SHOTS || '/workspace/nms-accounts-shots'; fs.mkdirSync(SHOTS, { recursive: true });
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex'), PW = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
const FULL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/science/biology/original_questions.json'), 'utf8')).length;
let BASE, srv, pass = 0, fail = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function ready(page) { await page.waitForFunction('window.__ready === true', { timeout: 60000 }); await sleep(400); }
(async () => {
  const port = 8900 + Math.floor(Math.random() * 90); BASE = 'http://127.0.0.1:' + port + '/';
  const env = { ...process.env, PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, AI_PROVIDER: 'mock' }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
  srv = spawn('node', ['dev/serve.mjs'], { cwd: path.join(__dirname, '..'), env, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => /dev server/.test(d) && r()));
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const mk = async (w = 1400, h = 900) => { const c = await browser.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: w, height: h }); p.on('pageerror', (e) => console.log('  [pageerror]', String(e.message).slice(0, 200))); p.on('dialog', (d) => d.accept()); return p; };
  const signUp = async (page, email) => { await page.goto(BASE, { waitUntil: 'networkidle2' }); await page.waitForSelector('#acct-email'); await page.click('#acct-switch'); await page.type('#acct-name', 'Sci'); await page.type('#acct-email', email); await page.type('#acct-password', PW); await page.click('#acct-submit'); await ready(page); };
  try {
    const page = await mk();
    await signUp(page, `sci-free-${rnd}@preview.kms`);
    ok(await page.$('#nav-science'), 'nav: Science entry for a signed-in student');
    await page.click('#nav-science'); await page.waitForSelector('#sci-papers', { timeout: 10000 });
    ok(await page.$('#sci-free'), 'free student: Free sample banner on Biology');
    ok((await page.$$('#sci-papers tr[data-paper]')).length === 8, 'papers table lists all 8 papers');
    const locks = await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length);
    ok(locks === 8, 'free student: 4 locked papers × 2 buttons show 🔒 Unlock');
    await page.screenshot({ path: path.join(SHOTS, 'sci-01-free-papers.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    const n = await page.$$eval('.sci-q', (x) => x.length); ok(n > 5, `questions tab shows cards (${n})`);
    await page.click('.sci-q .sci-ms'); await sleep(300);
    ok(await page.$eval('.sci-q .opanel:not(.hidden) table.mst', (t) => t.rows.length > 1).catch(() => false), 'mark scheme opens');
    const imgOk = await page.$eval('.sci-q img.qimg', (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))); ok(imgOk, 'question image loads for a sample question');
    await page.select('#sci-tier', 'Higher'); await page.click('#sci-ext'); await sleep(300);
    const cnt = await page.$eval('#sci-count', (e) => e.textContent); ok(/\d+ question/.test(cnt) && (await page.$$eval('.sci-q', (x) => x.length)) > 0, 'filters: Higher + 6-mark only → ' + cnt.trim());
    await page.screenshot({ path: path.join(SHOTS, 'sci-02-free-questions.png') });
    await page.click('#nav button[data-go="account"]'); await page.waitForSelector('#subjects'); await sleep(300);
    ok(await page.$eval('.subj[data-subject="biology"]', (e) => !e.classList.contains('soon')) && await page.$eval('.subj[data-subject="chemistry"]', (e) => !e.classList.contains('soon')) && (await page.$eval('.subj[data-subject="physics"]', (e) => !e.classList.contains('soon'))), 'My plan: Biology, Chemistry and Physics all selectable');
    await page.screenshot({ path: path.join(SHOTS, 'sci-03-my-plan-subjects.png') });
    // pay for Biology via API (admin confirms) then reload
    const tok = await page.evaluate(() => localStorage.getItem('kms.session'));
    const call = (p, body, t) => fetch(BASE + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) }).then((r) => r.json());
    const AT = (await call('api/auth/login', { email: ADMIN, password: ADMIN_PW }, '')).token;
    const pay = await call('api/payments', { plan: 's1', ai: false, subjects: ['biology'], method: 'bank', txn_id: 'TXN' + rnd }, tok);
    const ov = await fetch(BASE + 'api/admin/overview', { headers: { Authorization: 'Bearer ' + AT } }).then((r) => r.json());
    await call(`api/admin/payments/${ov.payments.find((x) => x.ref === pay.ref).id}/confirm`, { mode: 'activate' }, AT);
    await page.reload({ waitUntil: 'networkidle2' }); await ready(page);
    await page.click('#nav-science'); await page.waitForSelector('#sci-papers');
    ok(!(await page.$('#sci-free')), 'Biology plan: no free-sample banner');
    ok((await page.$$eval('#sci-papers button', (b) => b.filter((x) => x.textContent.includes('🔒')).length)) === 0, 'Biology plan: no locked papers');
    await page.click('#sci-tab-questions'); await page.waitForSelector('#sci-count');
    ok(new RegExp('^' + FULL + ' question').test(await page.$eval('#sci-count', (e) => e.textContent.trim())), `Biology plan: all ${FULL} questions listed`);
    // Maths still works for this account (free sample)
    await page.click('#nav button[data-go="originals"]'); await sleep(800);
    ok(await page.$('#free-banner'), 'Maths: still the free sample for a Biology-only plan');
    await page.screenshot({ path: path.join(SHOTS, 'sci-04-biology-plan-questions.png') });
    // Chemistry: chip switches subject; still locked for a Biology-only plan
    await page.click('#nav-science'); await page.waitForSelector('#sci-subjects');
    ok((await page.$$('#sci-subjects .chip')).length === 5 && !!(await page.$('#sci-subjects .chip[data-subject="combined-trilogy"]')) && !!(await page.$('#sci-subjects .chip[data-subject="combined-synergy"]')), 'subject selector shows Biology, Chemistry, Physics, Combined Science: Trilogy and Combined Science: Synergy');
    await page.click('#sci-subjects .chip[data-subject="chemistry"]'); await page.waitForSelector('#sci-free', { timeout: 10000 });
    ok(await page.$('#sci-free'), 'Biology-only plan: Chemistry shows the Free sample banner');
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers');
    ok((await page.$$eval('#sci-papers tr[data-paper]', (r) => r.length)) === 8, 'Chemistry papers table lists 8 papers');
    await page.screenshot({ path: path.join(SHOTS, 'sci-04b-chemistry-free.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    ok(await page.$eval('.sci-q img.qimg', (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))), 'Chemistry sample question image loads');
    // Physics: same checks
    await page.click('#sci-subjects .chip[data-subject="physics"]'); await page.waitForSelector('#sci-free', { timeout: 10000 });
    ok(await page.$('#sci-free'), 'Biology-only plan: Physics shows the Free sample banner');
    await page.click('#sci-tab-papers'); await page.waitForSelector('#sci-papers');
    ok((await page.$$eval('#sci-papers tr[data-paper]', (r) => r.length)) === 8, 'Physics papers table lists 8 papers');
    await page.screenshot({ path: path.join(SHOTS, 'sci-04c-physics-free.png') });
    await page.click('#sci-tab-questions'); await page.waitForSelector('.sci-q');
    ok(await page.$eval('.sci-q img.qimg', (i) => new Promise((r) => (i.complete ? r(i.naturalWidth > 100) : (i.onload = () => r(i.naturalWidth > 100), i.onerror = () => r(false))))), 'Physics sample question image loads');
    const phone = await mk(390, 844); await signUp(phone, `sci-ph-${rnd}@preview.kms`);
    await phone.evaluate(() => go('science')); await phone.waitForSelector('#sci-papers'); await sleep(300);
    await phone.screenshot({ path: path.join(SHOTS, 'sci-05-phone.png') });
    ok(true, 'phone layout rendered');
  } catch (e) { fail++; console.log('FAIL exception', e.stack); }
  console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
