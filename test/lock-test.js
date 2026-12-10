// Access-lock + AI-lock tests (headless Chrome). Reads codes from the private file; never prints them.
const puppeteer = require('/workspace/ailock/tools/node_modules/puppeteer-core'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8091/';
const CODES = fs.readFileSync(process.env.CODES || '/workspace/private/maths-studio-unlock-codes.txt', 'utf8');
const APP = (CODES.match(/^A\d\d\. (\S+)/m) || [])[1];
const FULL = (CODES.match(/^F\d\d\. (\S+)/m) || [])[1];
const OUT = '/tmp/lockshots'; fs.mkdirSync(OUT, { recursive: true });
const log = []; let fails = 0;
const check = (name, ok, extra = '') => { log.push(`${ok ? 'PASS' : 'FAIL'} ${name}${extra ? ' → ' + extra : ''}`); if (!ok) fails++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--window-size=1280,860'] });
  const aiCalls = [];
  async function newDevice() {
    const ctx = await browser.createBrowserContext();
    const page = await ctx.newPage(); await page.setViewport({ width: 1280, height: 860 });
    await page.setRequestInterception(true);
    const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    page.on('request', req => {
      const u = req.url();
      if (!/generativelanguage\.googleapis\.com|api\.x\.ai/.test(u)) return req.continue();
      if (req.method() === 'OPTIONS') return req.respond({ status: 204, headers: CORS });
      aiCalls.push(u);
      return req.respond({ status: 200, headers: CORS, contentType: 'application/json', body: JSON.stringify(u.includes('x.ai') ? { choices: [{ message: { content: 'mock' } }] } : { candidates: [{ content: { parts: [{ text: 'mock' }] } }] }) });
    });
    return { ctx, page };
  }
  const enterGate = async (page, code) => {
    await page.waitForSelector('#access-code');
    await page.$eval('#access-code', el => el.value = '');
    await page.type('#access-code', code);
    await page.click('#access-gate button[type=submit]');
    await sleep(700);
  };
  const gateVisible = page => page.evaluate(() => !!document.querySelector('#access-gate') && getComputedStyle(document.querySelector('#sidebar')).visibility === 'hidden');

  // 1 Fresh device: locked
  const { page } = await newDevice();
  await page.goto(BASE, { waitUntil: 'load' }); await sleep(1200);
  check('fresh device shows access screen', await gateVisible(page));
  check('fresh device: app data not loaded', await page.evaluate(() => !window.__ready && (!window.S || !S.data)));
  const gateText = await page.evaluate(() => document.body.innerText);
  check('access screen heading', /Enter your access code/.test(gateText));
  check('no questions/content in DOM while locked', await page.evaluate(() => document.querySelectorAll('.qcard, .tile').length === 0));
  await page.screenshot({ path: OUT + '/01-gate.png' });

  // 2 Wrong code
  await enterGate(page, 'MA-XXXX-XXXX');
  check('wrong code fails', await gateVisible(page) && /didn't work/.test(await page.evaluate(() => document.querySelector('.gate-msg').textContent)));
  await page.screenshot({ path: OUT + '/02-gate-wrong.png' });

  // 3 Returning device that used the old app (has saved settings/key, walkthrough done) — no grandfathering
  await page.evaluate(() => { localStorage.setItem('nms.settings', JSON.stringify({ provider: 'gemini', geminiKey: 'saved-key-from-before' })); localStorage.setItem('nms.aiUnlock', 'anything'); });
  await page.reload({ waitUntil: 'load' }); await sleep(1500);
  check('returning device with old data still hits access screen', await gateVisible(page));

  // 4 APP code unlocks app but not AI
  await enterGate(page, APP.toLowerCase().replace(/-/g, ' ')); // also tests normalisation (lowercase, spaces)
  await page.waitForFunction('window.__ready === true', { timeout: 30000 });
  check('APP code unlocks the app (lowercase/spaces accepted)', !(await gateVisible(page)) && await page.evaluate(() => S.allQuestions.length > 0));
  await page.evaluate(() => { closeModal(); S.store.walkDone = true; go('home'); });
  check('sidebar pill says AI: locked (APP code)', (await page.$eval('#ai-status', e => e.textContent)) === 'AI: locked', await page.$eval('#ai-status', e => e.textContent));
  const greet = await page.$eval('#main h1', e => e.textContent);
  check('fresh device home greeting is "Hello 👋"', greet === 'Hello 👋', greet);
  check('home has no "switch on the AI helper" banner', !(await page.evaluate(() => /switch on the AI helper|Set up AI/.test(document.querySelector('#main').innerText))));
  await page.screenshot({ path: OUT + '/03-home-app-code.png' });
  // AI call blocked even though a key is saved
  let before = aiCalls.length;
  const r1 = await page.evaluate(() => api.ai({ prompt: 'hi' }));
  const r2 = await page.evaluate(() => AI.callAI(JSON.parse(localStorage.getItem('nms.settings')), { prompt: 'hi' }).then(() => 'called', e => e.code));
  check('api.ai() refuses while AI locked', r1 && r1.ok === false && r1.code === 'LOCKED');
  check('AI.callAI() refuses while AI locked', r2 === 'LOCKED', String(r2));
  await page.evaluate(() => { go('solve'); });
  await page.evaluate(() => { document.querySelector('#main textarea').value = '2+2'; });
  await page.evaluate(() => { [...document.querySelectorAll('#main .btn')].find(b => /Solve/.test(b.textContent)).click(); });
  await sleep(800);
  check('Solve screen shows locked message', /AI tools are part of the paid plan/.test(await page.$eval('#main', e => e.innerText)));
  check('no AI network request made while locked', aiCalls.length === before, `${aiCalls.length - before} calls`);
  await page.screenshot({ path: OUT + '/04-solve-locked.png' });
  // settings while AI locked
  await page.evaluate(() => go('settings'));
  const st = await page.$eval('#main', e => e.innerText);
  check('Settings (AI locked): shows locked message + unlock box', /AI tools are locked/.test(st) && /ask your tutor for an unlock code/.test(st) && !!(await page.$('#main input[placeholder="Enter your unlock code"]')));
  check('Settings (AI locked): no key field', (await page.$$('#main input[type=password]')).length === 0);
  check('Settings has "Your name" field', /Your name/.test(st) && /What should we call you\?/.test(st));
  await page.screenshot({ path: OUT + '/05-settings-ai-locked.png' });
  // wrong AI unlock code, then APP code in AI unlock box
  const tryAi = async (code) => { await page.$eval('#main input[placeholder="Enter your unlock code"]', (e, c) => e.value = c, code); await page.evaluate(() => [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Unlock AI tools')).click()); await sleep(600); };
  await tryAi('MF-0000-0000');
  check('wrong AI unlock code fails', /didn't work/.test(await page.$eval('#main', e => e.innerText)) && (await page.evaluate(() => Access.aiUnlocked())) === false);
  await tryAi(APP);
  check('APP code does not unlock AI', (await page.evaluate(() => Access.aiUnlocked())) === false);
  // FULL code in settings unlocks AI
  await tryAi(FULL);
  // F01 is a TUTOR code and A01 a STUDENT code: switching role reloads the page into the tutor (full) view
  await page.waitForFunction('window.__ready === true', { timeout: 30000 }); await sleep(500);
  check('student → tutor code switches to the full edition', (await page.evaluate(() => Access.role + '/' + S.edition)) === 'tutor/full');
  await page.evaluate(() => { closeModal(); S.store.walkDone = true; go('settings'); }); await sleep(300);
  check('FULL code in Settings unlocks AI', (await page.evaluate(() => Access.aiUnlocked())) === true);
  check('sidebar pill no longer locked', (await page.$eval('#ai-status', e => e.textContent)) !== 'AI: locked', await page.$eval('#ai-status', e => e.textContent));
  const st2 = await page.$eval('#main', e => e.innerText);
  check('Settings (AI unlocked): plain key + model + Save, no instructions', (await page.$$eval('#main input[type=password]', a => a.filter(x => x.offsetParent !== null).length)) === 1 && /💾 Save/.test(st2) && !/AI Studio|Create API key|AIza|free/i.test(st2));
  await page.screenshot({ path: OUT + '/06-settings-ai-unlocked.png' });
  before = aiCalls.length;
  const r3 = await page.evaluate(() => api.ai({ prompt: 'hi' }));
  check('AI call works after FULL unlock (saved key used)', r3 && r3.ok === true && aiCalls.length === before + 1, JSON.stringify(r3).slice(0, 80));

  // name
  await page.evaluate(() => { const i = [...document.querySelectorAll('#main input[type=text]')].find(x => x.placeholder.includes('first name')); i.value = 'Kinza'; [...document.querySelectorAll('#main .btn')].find(b => b.textContent === 'Save name').click(); go('home'); });
  const g2 = await page.$eval('#main h1', e => e.textContent);
  check('setting name to Kinza → "Hello Kinza 👋"', g2 === 'Hello Kinza 👋', g2);
  await page.reload({ waitUntil: 'load' }); await page.waitForFunction('window.__ready === true', { timeout: 30000 });
  await page.evaluate(() => { closeModal(); go('home'); });
  check('name + unlock persist after reload', (await page.$eval('#main h1', e => e.textContent)) === 'Hello Kinza 👋' && (await page.evaluate(() => Access.aiUnlocked())));

  // 5 Fresh device with FULL code at the gate
  const d2 = await newDevice();
  await d2.page.goto(BASE, { waitUntil: 'load' });
  await enterGate(d2.page, FULL);
  await d2.page.waitForFunction('window.__ready === true', { timeout: 30000 });
  check('FULL code at access screen unlocks app + AI', !(await gateVisible(d2.page)) && (await d2.page.evaluate(() => Access.aiUnlocked())));
  await d2.page.evaluate(() => { S.store.walkDone = false; });
  await d2.page.reload({ waitUntil: 'load' }); await d2.page.waitForFunction('window.__ready === true', { timeout: 30000 }); await sleep(500);
  const tour = await d2.page.$eval('#modal', e => e.innerText);
  check('welcome tour: name prompt, no key-making step', /What should we call you\?/.test(tour) && !/AI Studio|API key|free/i.test(tour));
  await d2.page.type('#modal input[type=text]', 'Ayesha');
  await d2.page.evaluate(() => [...document.querySelectorAll('#modal .btn')].find(b => b.textContent.includes('Next')).click()); await sleep(300);
  const tour2 = await d2.page.$eval('#modal', e => e.innerText);
  check('tour step 2 has no key instructions', !/AI Studio|API key|free key/i.test(tour2));
  await d2.page.evaluate(() => { closeModal(); go('home'); });
  check('name from tour prompt used on home', (await d2.page.$eval('#main h1', e => e.textContent)) === 'Hello Ayesha 👋');
  await d2.page.screenshot({ path: OUT + '/07-home-named.png' });

  // 6 Fresh device with APP code at gate → AI locked
  const d3 = await newDevice();
  await d3.page.goto(BASE, { waitUntil: 'load' });
  await enterGate(d3.page, APP);
  await d3.page.waitForFunction('window.__ready === true', { timeout: 30000 });
  check('APP code at access screen: app open, AI locked', !(await gateVisible(d3.page)) && (await d3.page.evaluate(() => Access.aiUnlocked())) === false);

  // 7 Tampered localStorage token
  const d4 = await newDevice();
  await d4.page.goto(BASE, { waitUntil: 'load' });
  await d4.page.evaluate(() => localStorage.setItem('nms.access', 'full'));
  await d4.page.reload({ waitUntil: 'load' }); await sleep(1200);
  check('bogus nms.access value does not unlock', await gateVisible(d4.page));

  await browser.close();
})().catch(e => { console.log(log.join('\n')); console.log('ERROR in part 1', e); process.exit(1); });

// ---- Revocation tests (uses a COPY of the site so the real codes.json is untouched) ----
(async () => {
  const { execSync, spawn } = require('child_process');
  const os = require('os');
  const dir = fs.mkdtempSync(os.tmpdir() + '/revoke-');
  const site = dir + '/site';
  execSync(`mkdir -p ${site} && cd ${require('path').resolve(__dirname, '..')} && git ls-files -co --exclude-standard | grep -v '^test/' | tar cf - -T - | tar xf - -C ${site}`);
  const priv = dir + '/priv.txt'; fs.copyFileSync('/workspace/private/maths-studio-unlock-codes.txt', priv); fs.chmodSync(priv, 0o600);
  const env = { ...process.env, CODES_JSON: site + '/codes.json', PRIVATE_CODES: priv };
  const tool = (...a) => execSync(`node ${require('path').resolve(__dirname, '../tools/codes.js')} ${a.join(' ')}`, { env, encoding: 'utf8' });
  const ids = fs.readFileSync(priv, 'utf8').split('\n').map(l => l.match(/^([AF]\d\d)\.\s+(\S+)/)).filter(Boolean);
  const APP2 = ids.find(m => m[1] === 'A02')[2], FULL3 = ids.find(m => m[1] === 'F03')[2];
  const srv = spawn('python3', ['-m', 'http.server', '8092', '--directory', site], { stdio: 'ignore' });
  await sleep(1200);
  const URL2 = 'http://127.0.0.1:8092/';
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const dev = async () => { const ctx = await browser.createBrowserContext(); const p = await ctx.newPage(); return p; };
  const unlockAtGate = async (p, code) => { await p.waitForSelector('#access-code'); await p.type('#access-code', code); await p.click('#access-gate button[type=submit]'); await sleep(900); };
  const locked = p => p.evaluate(() => !!document.querySelector('#access-gate'));

  const a = await dev(); await a.goto(URL2); await unlockAtGate(a, APP2);
  const f = await dev(); await f.goto(URL2); await unlockAtGate(f, FULL3);
  const other = await dev(); await other.goto(URL2); await unlockAtGate(other, FULL);
  check('revoke test: APP device A02 unlocked', !(await locked(a)) && (await a.evaluate(() => Access.level)) === 'app');
  check('revoke test: FULL device F03 unlocked with AI', (await f.evaluate(() => Access.level)) === 'full');

  tool('revoke', '--id', 'A02');
  await a.reload(); await sleep(1500);
  check('revoking A02 re-locks the device that used it', await locked(a));
  check('device using another code (F01) stays unlocked', !(await (async () => { await other.reload(); await sleep(1500); return locked(other); })()));
  check('FULL device F03 not affected by A02 revocation', !(await (async () => { await f.reload(); await sleep(1500); return locked(f); })()) && (await f.evaluate(() => Access.level)) === 'full');

  tool('revoke', '--id', 'F03');
  await f.reload(); await sleep(1500);
  check('revoking F03 re-locks the FULL device that used it', await locked(f));

  // offline: revocation list cannot be fetched -> last known list used
  const b = await dev(); await b.goto(URL2); await unlockAtGate(b, APP);
  check('offline test: device with A01 unlocked', !(await locked(b)));
  tool('revoke', '--id', 'A01');
  await b.setOfflineMode(true);
  await b.reload().catch(() => {}); await sleep(2500);
  const offLocked = await locked(b);
  await b.setOfflineMode(false);
  await b.reload(); await sleep(1800);
  check('after coming back online, revoked A01 device is locked', await locked(b), `offline stayed unlocked: ${!offLocked}`);

  // rotate gives a new working code
  const out = tool('rotate', '--id', 'F04');
  const newId = (out.match(/replacement code: (\S+)/) || [])[1];
  const newCode = (fs.readFileSync(priv, 'utf8').split('\n').find(l => l.startsWith(newId + '.')) || '').split(/\s+/)[1];
  const c = await dev(); await c.goto(URL2); await unlockAtGate(c, newCode);
  check('rotate: replacement code unlocks app + AI', (await c.evaluate(() => Access.level)) === 'full');

  srv.kill(); await browser.close();
  fs.rmSync(dir, { recursive: true, force: true });
  console.log(log.join('\n'));
  console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.log(log.join('\n')); console.log('ERROR', e); process.exit(1); });
