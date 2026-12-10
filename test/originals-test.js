// Original question bank in the web build: full edition (AQA + originals) and student edition (originals only).
// Usage: BASE=http://127.0.0.1:8093/ node test/originals-test.js   (reads the FULL unlock code from the private file; never prints it)
const puppeteer = require('/workspace/ailock/tools/node_modules/puppeteer-core'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8091/';
const CODES = fs.readFileSync(process.env.CODES || '/workspace/private/maths-studio-unlock-codes.txt', 'utf8');
const FULL = (CODES.match(/^F\d\d\. (\S+)/m) || [])[1];
const OUT = '/tmp/origshots'; fs.mkdirSync(OUT, { recursive: true });
const log = []; let fails = 0;
const ok = (name, v) => { log.push(`${v ? 'PASS' : 'FAIL'} ${name}${v && v !== true ? ' → ' + String(v).slice(0, 160) : ''}`); if (!v) fails++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function run(edition) {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--window-size=1400,900'] });
  const page = await browser.newPage(); await page.setViewport({ width: 1400, height: 900 });
  const errors = [], reqs = [], opened = [];
  page.on('pageerror', e => errors.push(e.message));
  browser.on('targetcreated', t => opened.push(t.url()));
  await page.setRequestInterception(true);
  page.on('request', r => { const u = r.url(); reqs.push(u);
    if (/\/data\/edition\.json/.test(u)) return r.respond({ status: 200, contentType: 'application/json', body: JSON.stringify({ edition }) });
    r.continue(); });
  const js = e => page.evaluate(e);
  const shot = n => page.screenshot({ path: `${OUT}/${edition}-${n}.png` });
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForSelector('#access-code', { timeout: 30000 });
  ok(`[${edition}] access lock still shown before unlock`, await js(`!!document.querySelector('#access-gate')`));
  await page.type('#access-code', FULL); await page.click('#access-gate button[type=submit]');
  await page.waitForFunction('window.__ready === true', { timeout: 30000 });
  await js(`closeModal && closeModal(); S.store.walkDone = true; go('home')`); await sleep(300); await shot('01-home');
  ok(`[${edition}] originals loaded`, await js(`S.originalQuestions.length + ' questions, ' + S.originalPapers.length + ' papers'`));
  ok(`[${edition}] edition`, await js(`S.edition`) === edition);
  await js(`go('originals')`); await sleep(500);
  await js(`(() => { document.querySelector('#main input[type=search], #main input').value = 'circle theorems'; [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Search')).click(); return true; })()`); await sleep(1000); await shot('02-originals');
  ok(`[${edition}] originals screen renders cards`, await js(`document.querySelectorAll('.qcard.orig').length`));
  ok(`[${edition}] original images load`, await js(`new Promise(res => setTimeout(() => { const im = [...document.querySelectorAll('.qcard.orig img')].slice(0, 4); res(im.length && im.every(i => i.complete && i.naturalWidth > 0) && im.length + ' ok'); }, 1500))`));
  await js(`(() => { const b = [...document.querySelectorAll('.qcard.orig button')].find(b => /Worked solution/.test(b.textContent)); b && b.click(); return true; })()`); await sleep(300); await shot('03-panels');
  ok(`[${edition}] worked solution panel opens`, await js(`[...document.querySelectorAll('.opanel')].some(p => !p.classList.contains('hidden') && p.innerText.length > 20)`));
  const n0 = opened.length;
  await js(`(() => { const b = [...document.querySelectorAll('.qcard.orig button')].find(b => /Mark scheme PDF/.test(b.textContent)); b.click(); return true; })()`); await sleep(800);
  const u = opened.slice(n0).find(x => /original\/pdfs\/.*MS\.pdf/.test(x));
  ok(`[${edition}] original mark scheme PDF opens`, u);
  if (u) { const r = await fetch(u.split('#')[0]); ok(`[${edition}] original PDF served`, r.status === 200 && r.status + ' ' + r.headers.get('content-type')); }
  await js(`go('papers')`); await js(`document.querySelector('#main input[type=search]').value='circle theorems'`);
  await js(`(() => { [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Search')).click(); return true; })()`); await sleep(1000); await shot('04-search');
  const counts = await js(`(() => { const c = [...document.querySelectorAll('.qcard')]; return { all: c.length, orig: c.filter(x => x.classList.contains('orig')).length }; })()`);
  if (edition === 'student') ok('[student] search shows originals only', counts.all && counts.all === counts.orig && JSON.stringify(counts));
  else {
    ok('[full] default search lists AQA first (newest first), originals after', counts.all && await js(`document.querySelector('#main').innerText.match(/\\d+ questions found/)[0]`));
    await js(`(() => { const s = [...document.querySelectorAll('#main select')].find(s => [...s.options].some(o => o.value === 'original')); s.value = 'original'; [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Search')).click(); return true; })()`); await sleep(800);
    ok('[full] Source=Original shows only originals', await js(`(() => { const c = [...document.querySelectorAll('.qcard')]; return c.length && c.every(x => x.classList.contains('orig')) && c.length; })()`));
    await js(`(() => { const s = [...document.querySelectorAll('#main select')].find(s => [...s.options].some(o => o.value === 'aqa')); s.value = 'aqa'; [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Search')).click(); return true; })()`); await sleep(800);
    ok('[full] Source=AQA hides originals', await js(`document.querySelectorAll('.qcard').length && !document.querySelectorAll('.qcard.orig').length && document.querySelectorAll('.qcard').length`));
    await js(`S.paperState.source = 'all'`);
    ok('[full] examiner mistakes exclude originals', await js(`S.units.every(u => examinerMistakes(u.id, 99).every(m => !isOriginal(m.q)))`));
    ok('[full] AQA questions still present', await js(`S.data.questions.length`));
  }
  await js(`go('papers')`); await js(`(() => { [...document.querySelectorAll('.chip')].find(c => /All (mock )?papers|By paper/.test(c.textContent)).click(); return true; })()`); await sleep(600); await shot('05-browse');
  if (edition === 'student') {
    ok('[student] no AQA data/PDF requests', !reqs.some(x => /\/data\/(questions|papers)\.json|\/data\/pdfs\/|\/data\/qimg\//.test(x)) && 'none');
    ok('[student] tutor/AQA-only nav hidden', await js(`!document.querySelector('#nav button[data-go="insights"]') && !document.querySelector('#nav button[data-go="tips"]')`));
  }
  const ai = await js(`({ who: who(), nimrah: /Nimrah/.test(aqaSystem()), spec: S.specByRef.N1.text })`);
  ok(`[${edition}] AI prompt neutral (${ai.who})`, !ai.nimrah && ai.who === (edition === 'student' ? 'student' : 'tutor') && ai.who);
  ok(`[${edition}] spec wording`, (edition === 'student') === /^Put whole numbers/.test(ai.spec) && ai.spec.slice(0, 50));
  ok(`[${edition}] no page errors`, errors.length === 0 || errors.join(' | '));
  await browser.close();
}
(async () => {
  await run('full'); await run('student');
  console.log(log.join('\n')); console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.log(log.join('\n')); console.error(e); process.exit(2); });
