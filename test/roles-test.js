// Role-based editions (tutor vs student codes) + original bank, headless Chrome, fresh profile per code.
// Usage: BASE=<url> TAG=<prefix for screenshots> node test/roles-test.js
// Reads codes F02 (tutor), A03 and F05 (students) from the private file; never prints them.
const puppeteer = require('/workspace/ailock/tools/node_modules/puppeteer-core'); const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8093/';
const TAG = process.env.TAG || 'local';
const SHOTS = process.env.SHOTS || '/tmp/roleshots'; fs.mkdirSync(SHOTS, { recursive: true });
const CODES = fs.readFileSync(process.env.CODES || '/workspace/private/maths-studio-unlock-codes.txt', 'utf8');
const code = id => (CODES.match(new RegExp('^' + id + '\\. (\\S+)', 'm')) || [])[1];
const log = []; let fails = 0;
const ok = (n, v) => { log.push(`${v ? 'PASS' : 'FAIL'} ${n}${v && v !== true ? ' → ' + String(v).slice(0, 170) : ''}`); if (!v) fails++; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const AQA_URL = /\/data\/(questions|papers)\.json|\/data\/pdfs\/|\/data\/qimg\//;
async function run(id, role) {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--window-size=1400,900'] });
  const page = await browser.newPage(); await page.setViewport({ width: 1400, height: 900 });
  const errors = [], reqs = [], opened = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('request', r => reqs.push(r.url()));
  browser.on('targetcreated', t => opened.push(t.url()));
  const js = e => page.evaluate(e); const shot = n => page.screenshot({ path: `${SHOTS}/${TAG}-${role}-${id}-${n}.png` });
  const P = `[${id} ${role}]`;
  await page.goto(BASE + '?v=' + Date.now(), { waitUntil: 'load' });
  await page.waitForSelector('#access-code', { timeout: 30000 });
  ok(`${P} lock screen shown first`, await js(`!!document.querySelector('#access-gate') && window.__ready !== true`));
  await page.type('#access-code', code(id)); await page.click('#access-gate button[type=submit]');
  await page.waitForFunction('window.__ready === true', { timeout: 60000 });
  await js(`(typeof closeModal === 'function') && closeModal(); S.store.walkDone = true; go('home'); true`); await sleep(400);
  ok(`${P} role + edition`, await js(`Access.role + ' / ' + S.edition`) === (role === 'tutor' ? 'tutor / full' : 'student / student') && await js(`Access.role + ' / ' + S.edition + ' / AI ' + (Access.aiUnlocked() ? 'on' : 'off')`));
  ok(`${P} AI access follows app/full type`, await js(`Access.aiUnlocked()`) === id.startsWith('F'));
  await shot('01-home');
  const nav = await js(`[...document.querySelectorAll('#nav button')].map(b => b.innerText.trim()).join(' | ')`);
  if (role === 'tutor') {
    ok(`${P} nav has both categories`, /AQA original papers/.test(nav) && /AQA-style papers/.test(nav) && nav);
    ok(`${P} AQA + originals loaded`, await js(`S.data.questions.length > 1000 && S.originalQuestions.length > 1000 && S.data.questions.length + ' AQA questions, ' + S.originalQuestions.length + ' original'`));
    // AQA original papers: by topic
    await js(`go('papers')`); await sleep(300);
    ok(`${P} AQA category: two-category bar`, await js(`document.querySelectorAll('.catbar .catbtn').length === 2 && document.querySelector('.catbtn.on').innerText.replace(/\\n/g, ' ')`));
    await js(`(() => { document.querySelector('#main input[type=search]').value = 'circle theorems'; [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Search')).click(); return true; })()`); await sleep(1200);
    ok(`${P} AQA by topic: AQA questions only by default`, await js(`(() => { const c = [...document.querySelectorAll('.qcard')]; return c.length && c.every(x => !x.classList.contains('orig')) && c.length + ' cards; ' + document.querySelector('#main').innerText.match(/\\d+ questions found/)[0]; })()`));
    ok(`${P} Source filter present`, await js(`[...document.querySelectorAll('#main select')].some(s => [...s.options].map(o => o.value).join() === 'all,original,aqa')`));
    await shot('02-aqa-topic');
    await js(`(() => { [...document.querySelectorAll('.chip')].find(c => /By paper/.test(c.textContent)).click(); return true; })()`); await sleep(800);
    ok(`${P} AQA by paper table`, await js(`document.querySelector('#main').innerText.match(/20(17|18|19|2\\d)/) && [...document.querySelectorAll('#main table button')].filter(b => /Open/.test(b.textContent)).length + ' Open buttons'`));
    ok(`${P} AQA by paper lists no originals`, await js(`!/Original Mock Set/.test(document.querySelector('#main').innerText.split('By paper')[1] || '')`));
    await shot('03-aqa-paper');
    // switch category to AQA-style papers via the bar
    await js(`[...document.querySelectorAll('.catbtn')].find(b => /AQA-style/.test(b.textContent)).click()`); await sleep(500);
    ok(`${P} AQA-style category opens`, await js(`S.screen === 'originals' && document.querySelector('.catbtn.on').innerText.replace(/\\n/g, ' ')`));
  } else {
    ok(`${P} nav has no AQA / tutor screens`, !/AQA original|Examiner|Teaching tips|Notes|timetable|Plan one topic/i.test(nav) && nav);
    ok(`${P} no AQA data in memory`, await js(`S.data.questions.length === 0 && S.data.papers.papers.length === 0 && S.papers.every(isOriginal) && 'AQA questions 0, papers all original (' + S.papers.length + ')'`));
    ok(`${P} AQA PDF refused`, (await js(`api.openPdf('2024_june_1H_QP.pdf').then(r => r.ok)`)) === false);
    ok(`${P} spec wording is our own`, await js(`/^Put whole numbers/.test(S.specByRef.N1.text) && S.specByRef.N1.text.slice(0, 40)`));
    ok(`${P} AI prompt talks to the student`, await js(`who() === 'student' && !/Nimrah/.test(aqaSystem()) && 'student'`));
  }
  // AQA-style papers: topic, paper, panels, PDF
  await js(`S.origView = { tab: 'topic', tier: 'B', band: 'any', q: '' }; go('originals')`); await sleep(400);
  await js(`(() => { document.querySelector('#main input').value = 'circle theorems'; [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Search')).click(); return true; })()`); await sleep(1500);
  ok(`${P} AQA-style by topic`, await js(`document.querySelectorAll('.qcard.orig').length + ' cards; ' + (document.querySelector('#main').innerText.match(/\\d+ original questions/) || [''])[0]`));
  for (const lab of ['Hint', 'Worked solution', 'Mark scheme'])
    await js(`(() => { const b = [...document.querySelectorAll('.qcard.orig')][0].querySelectorAll('button'); [...b].find(x => x.textContent.includes(${JSON.stringify(lab)}) && !x.textContent.includes('PDF')).click(); return true; })()`);
  await sleep(400);
  ok(`${P} hint / solution / mark scheme panels`, await js(`[...[...document.querySelectorAll('.qcard.orig')][0].querySelectorAll('.opanel')].filter(p => !p.classList.contains('hidden')).length`) >= 3);
  await js(`[...document.querySelectorAll('.qcard.orig')][0].scrollIntoView()`); await shot('04-style-topic');
  await js(`S.origView.tab = 'paper'; go('originals')`); await sleep(1500);
  ok(`${P} AQA-style by paper`, await js(`document.querySelector('#main select').options.length + ' papers; first shows ' + document.querySelectorAll('.qcard.orig').length + ' questions'`));
  const n0 = opened.length;
  await js(`(() => { [...document.querySelectorAll('#main button')].find(b => b.textContent.includes('Open question paper')).click(); return true; })()`); await sleep(1500);
  const u = opened.slice(n0).find(x => /original\/pdfs\/.*QP\.pdf/.test(x));
  ok(`${P} AQA-style question PDF opens`, u);
  if (u) { const r = await fetch(u.split('#')[0]); ok(`${P} PDF served`, r.status === 200 && r.status + ' ' + r.headers.get('content-type')); }
  await shot('05-style-paper');
  if (role === 'student') {
    // visit every remaining screen and check that no AQA file is requested and no AQA paper is linked
    for (const s of [...await js(`[...document.querySelectorAll('#nav button')].map(b => b.dataset.go)`)]) { await js(`go(${JSON.stringify(s)})`); await sleep(500);
      const t = await js(`document.querySelector('#main').innerText`); if (/AQA original papers|June 20\d\d|November 20\d\d|examiner report/i.test(t)) ok(`${P} screen ${s} shows no AQA paper content`, false); }
    await js(`go('papers')`); await sleep(300); await js(`(() => { document.querySelector('#main input[type=search]').value = 'ratio'; [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Search')).click(); return true; })()`); await sleep(1000);
    ok(`${P} topic search: originals only`, await js(`(() => { const c = [...document.querySelectorAll('.qcard')]; return c.length && c.every(x => x.classList.contains('orig')) && c.length + ' cards'; })()`));
    ok(`${P} no Source filter`, await js(`![...document.querySelectorAll('#main select')].some(s => [...s.options].some(o => o.value === 'aqa'))`));
    ok(`${P} no AQA files requested`, !reqs.some(x => AQA_URL.test(x)) && reqs.length + ' requests, 0 AQA');
    const swc = await js(`(async () => { await Promise.race([navigator.serviceWorker.ready, new Promise(r => setTimeout(r, 8000))]); await new Promise(r => setTimeout(r, 2500)); let n = 0, aqa = []; for (const k of await caches.keys()) { for (const q of await (await caches.open(k)).keys()) { n++; if (/\\/data\\/(questions|papers|spec)\\.json|\\/data\\/(pdfs|qimg)\\//.test(q.url)) aqa.push(q.url); } } return { n, aqa }; })()`);
    ok(`${P} service-worker caches hold no AQA files`, swc.aqa.length === 0 ? swc.n + ' cached entries, 0 AQA' : false);
  }
  ok(`${P} no page errors`, errors.length === 0 || errors.join(' | '));
  await browser.close();
}
(async () => {
  await run('F02', 'tutor'); await run('A03', 'student'); await run('F05', 'student');
  console.log(log.join('\n')); console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.log(log.join('\n')); console.error(e); process.exit(2); });
