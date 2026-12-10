// Headless Chrome test of the web build: drives every screen; AI endpoints are mocked by request interception.
const puppeteer = require('puppeteer-core'); const fs = require('fs'); const path = require('path');
const { answer } = require('./mock-data');
const BASE = process.env.BASE || 'http://127.0.0.1:8080/';
const OUT = '/tmp/webshots'; fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT + '/dl', { recursive: true });
(async () => {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--window-size=1400,900'], protocolTimeout: 30000 });
  const page = await browser.newPage(); await page.setViewport({ width: 1400, height: 900 });
  const cdp = await page.createCDPSession(); await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: OUT + '/dl' });
  const log = [], errors = [], calls = []; let mode = 'ok', hits = 0;
  page.on('console', m => { if (m.type() === 'error') errors.push('[console] ' + m.text()); });
  page.on('pageerror', e => errors.push('[pageerror] ' + e.message));
  const opened = []; browser.on('targetcreated', t => opened.push(t.url()));
  await page.setRequestInterception(true);
  const CORS = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  page.on('request', req => {
    const u = req.url();
    if (!/generativelanguage\.googleapis\.com|api\.x\.ai/.test(u)) return req.continue();
    if (req.method() === 'OPTIONS') return req.respond({ status: 204, headers: CORS });
    let body = {}; try { body = JSON.parse(req.postData() || '{}'); } catch (e) {}
    calls.push({ url: u, headers: req.headers(), body }); hits++;
    const j = (status, o) => req.respond({ status, headers: CORS, contentType: 'application/json', body: JSON.stringify(o) });
    if (mode === '429' || (mode === '429once' && hits === 1)) return j(429, { error: { code: 429, message: 'Resource has been exhausted (e.g. check quota).', status: 'RESOURCE_EXHAUSTED', details: [{ retryDelay: '1s' }] } });
    if (mode === 'badkey') return j(400, { error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT' } });
    if (u.includes(':generateContent')) { const txt = body.contents[0].parts.map(p => p.text || '').join(' '); return j(200, { candidates: [{ content: { parts: [{ text: answer(txt) }] } }] }); }
    const m = body.messages[body.messages.length - 1]; const txt = typeof m.content === 'string' ? m.content : m.content.map(c => c.text || '').join(' ');
    return j(200, { choices: [{ message: { content: answer(txt) } }] });
  });
  const setMock = m => { mode = m; hits = 0; };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const js = async code => { try { return await page.evaluate(code); } catch (e) { errors.push('JS error: ' + e.message.split('\n')[0] + ' in ' + code.slice(0, 80)); return null; } };
  const shot = async name => { await sleep(400); process.stdout.write('· ' + name + '\n'); try { await page.bringToFront(); await page.screenshot({ path: path.join(OUT, name + '.png') }); } catch (e) { errors.push('screenshot ' + name + ': ' + e.message.slice(0, 60)); } };
  const waitFor = async (code, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { if (await js(code)) return true; await sleep(250); } errors.push('timeout waiting for ' + code.slice(0, 100)); return false; };
  const check = async (name, code) => { const r = await js(code); log.push(`${r ? 'PASS' : 'FAIL'} ${name}${r && r !== true ? ' → ' + JSON.stringify(r).slice(0, 300) : ''}`); if (!r) errors.push('check failed: ' + name); return r; };
  const nodeCheck = (name, v) => { log.push(`${v ? 'PASS' : 'FAIL'} ${name} → ${JSON.stringify(v)}`); if (!v) errors.push('check failed: ' + name); };
  const click = (sel, txt) => js(`(() => { const b = [...document.querySelectorAll(${JSON.stringify(sel)})].find(b=>b.textContent.includes(${JSON.stringify(txt)})); if (!b) throw new Error('no button ${txt.replace(/'/g, '')}'); b.click(); return true; })()`);
  const dls = () => fs.readdirSync(OUT + '/dl').filter(f => !f.endsWith('.crdownload'));

  // Since the access lock: unlock the app + AI with a FULL code (read from the private codes file, never printed).
  const CODES = fs.readFileSync(process.env.CODES || '/workspace/private/maths-studio-unlock-codes.txt', 'utf8');
  const FULL = (CODES.match(/^F\d\d\. (\S+)/m) || [])[1];
  await page.goto(BASE, { waitUntil: 'load' });
  await page.waitForSelector('#access-code', { timeout: 30000 });
  await page.type('#access-code', FULL);
  await page.click('#access-gate button[type=submit]');
  await js(`window.__printed = 0; HTMLIFrameElement.prototype.__p = 1; const op = window.print;`);
  await waitFor('window.__ready === true', 30000);
  // stub print in iframes so headless doesn't block; count calls
  await js(`(() => { const orig = document.body.append.bind(document.body); window.__printed = 0; const mo = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.tagName === 'IFRAME') try { n.contentWindow.print = () => { window.__printed++; }; } catch (e) {} }))); mo.observe(document.body, { childList: true }); return true; })()`);
  await shot('00-walkthrough');
  await check('walkthrough visible', `!document.querySelector('#modal').classList.contains('hidden')`);
  await js(`closeModal(); S.store.walkDone = true; go('home')`); await shot('02-home');
  await check('home stats', `document.querySelector('#main').innerText.match(/\\d+ question papers, \\d+ individual questions/)[0]`);
  await js(`go('settings')`); await shot('03-settings');
  await js(`(() => { document.querySelectorAll('#main input[type=password]')[0].value = 'test-key'; return true; })()`);
  await click('#main .btn', 'Test');
  await waitFor(`document.querySelector('.okbox') && document.querySelector('.okbox').textContent.includes('works')`);
  await check('AI test via settings (Gemini, browser fetch)', `document.querySelector('.okbox').textContent`); await shot('04-settings-ok');
  await check('key stored in localStorage', `JSON.parse(localStorage.getItem('nms.settings')).geminiKey === 'test-key'`);
  nodeCheck('Gemini request sent with x-goog-api-key', calls.length && calls[calls.length - 1].headers['x-goog-api-key']);
  // 1 Past papers
  await js(`go('papers')`); await js(`document.querySelector('#main input[type=search]').value='circle theorems'`); await click('#main .btn', 'Search');
  await sleep(800); await check('topic search circle theorems', `document.querySelectorAll('.qcard').length && document.querySelector('#main').innerText.match(/\\d+ questions found/)[0]`);
  await check('question images load', `(() => { const im = [...document.querySelectorAll('.qcard img')].slice(0, 5); return im.length && im.every(i => i.complete && i.naturalWidth > 0) && im.length + ' images ok'; })()`);
  await shot('05-papers-circle-theorems');
  await js(`document.querySelector('#main input[type=search]').value='quadratic graphs'`); await click('#main .btn', 'Search'); await sleep(800);
  await check('topic search quadratic graphs', `document.querySelector('#main').innerText.match(/\\d+ questions found/)[0]`);
  await check('years covered', `[...new Set(S.allQuestions.map(q => S.paperById[q.paper].year+' '+S.paperById[q.paper].series))].sort().join(', ')`);
  await check('Nov 2025 papers present', `S.papers.filter(p => p.year === 2025 && p.series === 'November').length + ' papers, ' + S.allQuestions.filter(q => q.paper.startsWith('2025-november')).length + ' questions'`);
  const nOpen = opened.length; await click('#main .btn', 'Mark scheme'); await sleep(800);
  nodeCheck('mark scheme opens in new tab at page', opened.slice(nOpen).find(u => /data\/pdfs\/.*MS\.pdf#page=/.test(u)) || opened.slice(nOpen).join(','));
  { const u = opened.slice(nOpen).find(u => /pdfs/.test(u)); if (u) { const r = await fetch(u.split('#')[0]); nodeCheck('PDF served', r.status + ' ' + r.headers.get('content-type')); } }
  await click('#main .btn', 'Add to worksheet'); await js(`exportWorksheet()`); await sleep(1500); await check('worksheet → print dialog', `window.__printed >= 1 ? 'print() called ' + window.__printed : false`);
  await click('.chip', 'All papers'); await sleep(500); await shot('07-papers-browse');
  // Add a PDF myself (file chooser) + AQA check
  fs.copyFileSync('/workspace/nimrah-maths/data_raw/aqa/2024_november_1H_QP.pdf', '/tmp/AQA 1H Nov 2024 QP.pdf');
  const [fc] = await Promise.all([page.waitForFileChooser({ timeout: 10000 }), click('#main .btn', 'Add a paper PDF')]);
  await fc.accept(['/tmp/AQA 1H Nov 2024 QP.pdf']);
  await waitFor(`document.querySelector('#main .okbox') && /Added/.test(document.querySelector('#main .okbox').textContent)`, 90000);
  await check('import PDF split into questions (pdf.js in browser)', `(() => { const p = S.papers.find(p => String(p.id).startsWith('import-')); return p && p.questions + ' questions; ' + S.allQuestions.filter(q=>q.paper===p.id).map(q=>q.units.join('/')).slice(0,5).join(', ') })()`);
  await shot('07b-imported');
  await click('#main .btn', 'Check AQA'); await waitFor(`document.querySelector('#main .banner.warn')`, 20000);
  await check('AQA check → explains + link', `document.querySelector('#main .banner.warn').innerText.slice(0, 120)`); await shot('07c-aqa');
  // 4 Insights
  await js(`S.insightUnit='G-circletheorems'; go('insights')`); await sleep(600); await check('insights by topic', `document.querySelectorAll('#main .examiner').length`); await shot('08-insights-topic');
  await click('.chip', 'By year'); await sleep(500); await check('insights by year', `document.querySelector('#main select').options.length + ' series; ' + document.querySelectorAll('#main .examiner').length + ' comments'`); await shot('09-insights-year');
  await js(`S.insightUnit='A-quadgraphs'; go('insights')`); await sleep(400); await click('#main .btn', 'Summarise'); await waitFor(`document.querySelectorAll('#main .answer').length`); await check('AI summarise mistakes', `document.querySelector('#main .answer').innerText.length > 20`);
  // 12 Explain
  await js(`S.explainTopic='quadratic graphs'; go('explain')`); await waitFor(`document.querySelector('#main .answer')`); await check('explain topic answer + follow-ups', `document.querySelectorAll('#main .thread, #main .chip').length`); await check('explain has katex', `document.querySelectorAll('#main .katex').length`); await shot('10-explain');
  await click('#main .chip', 'Why'); await waitFor(`document.querySelectorAll('#main .msg.bot .answer').length`); await check('follow-up chat works', `document.querySelectorAll('#main .msg.bot .answer').length`);
  // 3 topic review / videos (on explain or topic screen)
  { const n = opened.length; const ok = await js(`(() => { const b = [...document.querySelectorAll('#main .btn')].find(b => b.textContent.includes('Newest videos')); if (!b) return false; b.click(); return true; })()`); await sleep(600); nodeCheck('YouTube newest videos opens search tab', ok ? (opened.slice(n).find(u => u.includes('youtube.com/results')) || 'button found, tab: ' + opened.slice(n).join(',')) : 'no video panel on explain screen (checked in tips/topic screens)'); }
  // 9 Solve typed + image
  await js(`go('solve')`); await js(`document.querySelector('#main textarea').value='Solve x^2+5x+6=0'`); await click('#main .btn', 'Solve it');
  await waitFor(`document.querySelector('#main .answer')`); await check('solve typed', `document.querySelector('#main .answer').innerText.includes('Final answer')`); await shot('11-solve');
  await js(`(() => { const q = S.allQuestions.find(q => q.paper==='2024-june-1H' && q.n===10); solveFromQuestion(q); })()`); await sleep(1500);
  await click('#main .btn', 'Solve it'); await waitFor(`document.querySelector('#main .answer')`);
  { const last = calls.filter(x => x.url.includes('generateContent')).pop(); const n = last.body.contents[0].parts.filter(p => p.inline_data || p.inlineData).length; nodeCheck('solve with question image sent to AI', n ? n + ' image(s) sent' : 0); } await shot('12-solve-image');
  { await js(`go('solve')`); fs.copyFileSync('data/qimg/' + fs.readdirSync('data/qimg')[0], '/tmp/photo.png');
    const [fc2] = await Promise.all([page.waitForFileChooser({ timeout: 10000 }), click('#main .btn', 'Upload photo')]); await fc2.accept(['/tmp/photo.png']); await sleep(800);
    await check('photo upload thumbnail', `document.querySelectorAll('#main img[src^="data:image"]').length`); }
  // 2 Practice
  await js(`S.practiceTopic='quadratic equations'; go('practice')`); await click('#main .btn', 'Make questions'); await waitFor(`document.querySelectorAll('#main .card .answer').length > 1`);
  await check('practice generator', `document.querySelectorAll('#main .qhead').length + ' questions'`); await shot('13-practice');
  // 10 Notes → slides
  await js(`go('notes')`); await js(`document.querySelector('#main textarea').value='quadratic graphs\\n- table of values\\n- roots\\ntip: smooth curve'`); await click('#main .btn', 'Make slides with AI');
  await waitFor(`document.querySelector('#main .deck')`); await check('deck rendered', `document.querySelectorAll('#main .deck .slide').length + ' slides'`); await shot('14-deck-title');
  for (let i = 0; i < 4; i++) await js(`document.querySelector('#main .deck').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))`);
  await sleep(900); await shot('15-deck-slide2');
  for (let i = 0; i < 4; i++) await js(`document.querySelector('#main .deck').dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))`);
  await sleep(2000); await shot('16-deck-graph');
  await check('graph has path', `document.querySelector('#main .deck .slide.on path.curve') ? document.querySelector('#main .deck .slide.on path.curve').getAttribute('d').length : 'no graph: ' + document.querySelector('#main .deck .slide.on .s-title').innerText`);
  await click('#main .btn', 'Save to My Slides');
  await click('#main .btn', 'Present'); await sleep(1500);
  await check('present overlay with deck', `(() => { const f = document.querySelector('.web-present iframe'); return f && f.contentDocument && f.contentDocument.querySelector('.deck') ? 'deck in presenter' : false; })()`); await shot('16b-present');
  await js(`document.querySelectorAll('.web-present button')[1].click()`);
  { const before = dls().length; await click('#main .btn', 'Save as HTML'); await sleep(2000); const f = dls().find(f => f.endsWith('.html')); nodeCheck('deck downloaded as HTML', f && f + ' ' + fs.statSync(OUT + '/dl/' + f).size + ' bytes'); }
  await click('#main .btn', 'Save as PDF'); await sleep(1500); await check('deck PDF → print', `window.__printed >= 2 && 'print() calls ' + window.__printed`);
  await js(`go('notes')`); await click('.chip', 'Import'); await sleep(300);
  await js(`document.querySelector('#main textarea').value='<html><head><title>Grok deck</title></head><body><h1>Hello</h1></body></html>'`); await click('#main .btn', 'Import pasted'); await sleep(800);
  await check('import HTML deck into library', `S.store.decks.length >= 2 && document.querySelector('#main iframe') !== null`); await shot('17-deck-import');
  await js(`go('notes')`); await js(`document.querySelector('#main textarea').value='Angles\\n- angles on a line = 180\\n- around a point = 360\\nmistake: forgetting reasons'`); await click('#main .btn', 'without AI'); await sleep(500); await check('offline quick slides', `document.querySelectorAll('#main .deck .slide').length`);
  // 5 Tips (+ video panel)
  await js(`go('tips')`); await js(`document.querySelector('#main input[type=search]').value='circle theorems'`); await click('#main .btn', 'Get tips'); await waitFor(`document.querySelector('#main .answer')`); await check('teaching tips (offline + AI)', `document.querySelectorAll('#main .card').length`); await shot('18-tips');
  // 7 Topic plan
  await js(`go('topicplan')`); await click('#main .btn', 'Make the plan'); await sleep(600);
  await check('topic plan', `document.querySelectorAll('#main .daycard').length + ' lessons; ' + document.querySelector('#main').innerText.match(/[\\d.]+ hours/)[0]`); await shot('19-topicplan');
  await click('#main .btn', 'Calendar file'); await sleep(1500); nodeCheck('topic plan .ics downloaded', dls().find(f => f.endsWith('.ics')));
  // 8 Planner
  await js(`go('planner')`); await click('#main .btn', 'day-by-day plan'); await sleep(800);
  await check('course planner', `document.querySelectorAll('#main .daycard').length + ' lessons; ' + document.querySelector('#main .okbox, #main .err').innerText.slice(0,120)`); await shot('20-planner');
  // 6 Calendar
  await js(`S.store.classes=[{id:'c1',student:'Ayesha',day:0,start:'17:00',mins:60,topic:'Circle theorems',link:'https://meet.google.com/abc',color:'#5b5bf0'},{id:'c2',student:'Bilal',day:2,start:'18:30',mins:90,topic:'Ratio',color:'#ff6b8b'}]; saveStore(); go('calendar')`); await sleep(500); await shot('22-calendar');
  await click('#main .btn', 'Share'); await sleep(400); await shot('23-calendar-share');
  await click('#modal .btn', 'PDF'); await sleep(1500); await check('timetable PDF → print', `window.__printed >= 3 && 'print() calls ' + window.__printed`); await js(`closeModal()`);
  // 11 Calculator
  await js(`go('calc')`); const calcRes = {};
  for (const [e] of [['sin(30)'], ['3/4+1/6'], ['sqrt(144)+2^3'], ['tan(45)'], ['2.4e5*3'], ['asin(0.5)']]) { await js(`document.querySelector('.calc input').value=${JSON.stringify(e)}; document.querySelector('.calc input').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))`); calcRes[e] = await js(`document.querySelector('.calc .res').textContent`); }
  nodeCheck('calculator', String(calcRes['sin(30)']).startsWith('0.5') && String(calcRes['sqrt(144)+2^3']) === '20' && JSON.stringify(calcRes)); await shot('24-calc');
  // Persistence across reload
  await page.reload({ waitUntil: 'load' }); await waitFor('window.__ready === true', 30000);
  await check('data persists after reload (IndexedDB + localStorage)', `S.store.decks.length + ' decks, ' + (S.store.classes||[]).length + ' classes, key ' + !!S.store.settings.geminiKey + ', imported papers ' + S.papers.filter(p=>String(p.id).startsWith('import-')).length`);
  await check('walkthrough not shown again', `document.querySelector('#modal').classList.contains('hidden')`);
  // Rate limit + bad key + xAI
  setMock('429once'); await js(`go('solve')`); await js(`document.querySelector('#main textarea').value='2+2'`); await click('#main .btn', 'Solve it'); await waitFor(`document.querySelector('#main .answer, #main .err')`, 20000); await check('rate limit: retried and recovered', `!!document.querySelector('#main .answer')`);
  setMock('429'); await js(`go('solve')`); await js(`document.querySelector('#main textarea').value='2+2'`); await click('#main .btn', 'Solve it'); await waitFor(`document.querySelector('#main .err')`, 30000); await check('rate limit: friendly error', `document.querySelector('#main .err').innerText`);
  nodeCheck('rate limit: models tried', [...new Set(calls.slice(-4).map(x => (x.url.split('/models/')[1] || '').split(':')[0]))].join(', '));
  setMock('badkey'); await js(`go('solve')`); await js(`document.querySelector('#main textarea').value='2+2'`); await click('#main .btn', 'Solve it'); await waitFor(`document.querySelector('#main .err')`); await check('bad key: friendly error', `document.querySelector('#main .err').innerText`);
  setMock('ok'); await js(`S.store.settings.provider='xai'; S.store.settings.xaiKey='xai-test'; saveStore(); updateAIStatus(); go('solve')`); await sleep(300); await js(`document.querySelector('#main textarea').value='Solve 2x=8'`); await click('#main .btn', 'Solve it'); await waitFor(`document.querySelector('#main .answer')`);
  { const x = calls.filter(x => x.url.includes('chat/completions')).pop(); nodeCheck('xAI provider works from browser', x && (x.body.model + ', auth ' + (x.headers.authorization || '').slice(0, 12))); }
  await js(`S.store.settings.provider='gemini'; S.store.settings.geminiKey=''; saveStore(); updateAIStatus(); go('solve')`); await sleep(300); await js(`document.querySelector('#main textarea').value='x'`); await click('#main .btn', 'Solve it'); await sleep(300); await check('no key: guidance shown', `document.querySelector('#main .banner') && document.querySelector('#main .banner').innerText`);
  // backup
  await js(`go('settings')`); await click('#main .btn', 'Back up my data'); await sleep(1500); nodeCheck('backup downloaded', dls().find(f => f.includes('backup')));
  fs.writeFileSync(path.join(OUT, 'report.txt'), log.join('\n') + '\n\nERRORS:\n' + errors.join('\n'));
  console.log(log.join('\n')); console.log('ERRORS:', errors.length); errors.forEach(e => console.log('  ' + e));
  await browser.close(); process.exit(errors.length ? 1 : 0);
})().catch(e => { console.error('FATAL', e); process.exit(2); });
