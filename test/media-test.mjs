// Media Studies (8572) bank — API test (🎭 Arts & Media group): catalogue, free sample, locks, plan entitlement, tutor access, untiered 84-mark papers with 42/42 sections, levels and model answers as served. No browser.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
const port = 8900 + Math.floor(Math.random() * 300), BASE = 'http://127.0.0.1:' + port;
const ADMIN = 'admin1@demo.test', ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
const env = { ...process.env }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
const srv = spawn('node', ['dev/serve.mjs'], { env: { ...env, AI_PROVIDER: 'mock', PORT: String(port), ADMIN_EMAILS: ADMIN }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise(r => srv.stdout.on('data', d => /dev server/.test(d) && r()));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function call(path, { token, body } = {}) {
  const h = {}; if (token) h.Authorization = 'Bearer ' + token; if (body) h['Content-Type'] = 'application/json';
  const r = await fetch(BASE + path, { method: body ? 'POST' : 'GET', headers: h, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' });
  let j = null; try { j = await r.json(); } catch {}
  return { status: r.status, j };
}
const rnd = crypto.randomBytes(3).toString('hex');
const S = 'media-studies';
const CQ = `/api/content/arts/${S}/original_questions.json`, CP = `/api/content/arts/${S}/original_papers.json`;
const FQ = '/api/content/practical/food-nutrition/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync(`data/arts/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/arts/${S}/original_papers.json`, 'utf8')).papers;
  const FFULL = JSON.parse(readFileSync('data/practical/food-nutrition/original_questions.json', 'utf8'));
  ok(PAPERS.length === 4 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 336 && PAPERS.every(p => p.total_marks === 84) && FULL.length === 24, 'Media bank: 4 papers × 84 marks (336), 24 questions');
  ok(PAPERS.map(p => p.set + '-' + p.paper).join() === '1-1,1-2,2-1,2-2', 'two Original Mock Sets, each with Paper 1 and Paper 2');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8572' && ss.name === 'Media Studies', 'catalogue: Media Studies (8572) is available');
  ok(['food-nutrition', 'physical-education', 'design-technology', 'statistics', 'citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  ok(cat.subjects.find(x => x.id === 'drama').available === true && ['art-design'].every(s => { const x = cat.subjects.find(y => y.id === s); return !x || x.available !== true; }), 'catalogue: Drama now available; Art & Design not yet available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `media-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Media content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 12 && sq.every(q => q.set === 1), `free tier: Media sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 2 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 papers (2) open, Set 2 (2) locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'arts' && sp.spec_code === '8572' && sp.unit_label === 'Topic' && /8-, 9-, 12- and 20-mark/.test(sp.ext_label), 'papers file: untiered, multi-part Media bank in the arts group, browsed by topic, with an 8/9/12/20-mark filter');
  ok(Object.keys(sp.units).length === 25, 'twenty-five topic areas listed (media language, representations, industries, audiences)');
  ok(sp.papers.every(p => p.time === '1 hour 30 minutes' && p.spag === 0 && p.tier === 'Untiered' && p.sections.map(s => s.marks).join() === '42,42'), 'every paper: 1 hour 30 minutes, untiered, no SPaG, sections A 42 / B 42');
  ok(sp.papers.filter(p => p.paper === '1').every(p => /media language and media representations/i.test(p.sections[0].name) && /industries and media audiences/i.test(p.sections[1].name)) && sp.papers.filter(p => p.paper === '2').every(p => /Television/.test(p.sections[0].name) && /Newspapers, online/.test(p.sections[1].name)), 'Paper 1 sections: language & representation / industries & audiences; Paper 2: television / newspapers, online and music videos');
  const free1 = sp.papers.find(p => !p.locked), locked = sp.papers.find(p => p.locked);
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free Media question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free Media mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S && /Media Studies/.test(lk.j.error), 'locked Media paper → 402 LOCKED (subject media-studies)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Media question image refused');
  ok((await call(`/api/content/practical/${S}/original_papers.json`, { token: T })).status === 404, 'Media bank is not served under another group');
  ok((await call(`/api/file-url?path=arts/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const D = await su('media');
  ok((await pay(D, [S])).activated, 'Media plan activated');
  const dq = (await call(CQ, { token: D })).j, dp = (await call(CP, { token: D })).j;
  ok(dq.length === FULL.length && dp.papers.every(p => !p.locked), `Media plan: all ${dq.length} questions and 4 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: D })).status === 200, 'Media plan opens a previously locked mark scheme');
  ok((await call(FQ, { token: D })).j.length === FFULL.filter(q => q.set === 1).length, 'Media plan does NOT unlock Food Preparation and Nutrition');
  const Y = await su('food');
  await pay(Y, ['food-nutrition']);
  ok((await call(CQ, { token: Y })).j.length === set1.length && (await call(FQ, { token: Y })).j.length === FFULL.length, 'Food plan does NOT unlock Media Studies');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Media Studies');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Media bank');
  for (const p of dp.papers) {
    const qs = dq.filter(q => q.paper === p.id), parts = qs.flatMap(q => q.parts);
    ok(qs.reduce((a, q) => a + q.marks, 0) === 84 && qs.length === p.questions && qs.length === 6, `${p.id}: exactly 84 marks over 6 questions`);
    ok(['A', 'B'].map(s => qs.filter(q => q.section === s).reduce((a, q) => a + q.marks, 0)).join() === '42,42' && qs.filter(q => q.section === 'A').length === 3, `${p.id}: section A 42 marks, section B 42 marks, 3 questions each`);
    ok(parts.filter(x => x.qtype === 'mcq').length === 4 && parts.filter(x => x.qtype === 'mcq').every(x => x.marks === 1 && x.options.length === 4), `${p.id}: four 1-mark multiple-choice questions`);
    const ext = parts.filter(x => x.levels).map(x => x.marks).sort((a, b) => a - b).join();
    ok(ext === '8,8,9,12,20', `${p.id}: extended questions 8, 8, 9, 12 and 20 marks (${ext})`);
    ok(['A', 'B'].every(s => { const l = qs.filter(q => q.section === s).pop().parts.slice(-1)[0]; return l.levels && [12, 20].includes(l.marks); }), `${p.id}: each section ends with a 12- or 20-mark question`);
    ok(parts.filter(x => x.qtype === 'calc').reduce((a, x) => a + x.marks, 0) >= 4, `${p.id}: at least 4 calculation marks`);
    ok(new Set(qs.map(q => q.form)).size >= 3, `${p.id}: at least three media forms`);
  }
  const ev = dq.flatMap(q => q.parts.filter(x => x.levels)), by = m => ev.filter(x => x.marks === m);
  const bands = x => x.levels.map(l => l.min + '-' + l.max).sort((a, b) => parseInt(a) - parseInt(b)).join();
  ok(by(20).length === 4 && by(12).length === 4 && by(9).length === 4 && by(8).length === 8, 'extended parts: four 20-mark, four 12-mark, four 9-mark and eight 8-mark');
  ok(by(20).every(x => bands(x) === '1-5,6-10,11-15,16-20') && by(12).every(x => bands(x) === '1-3,4-6,7-9,10-12') && by(9).every(x => bands(x) === '1-2,3-4,5-6,7-9') && by(8).every(x => bands(x) === '1-2,3-4,5-6,7-8'), 'levels: four bands for every 8-, 9-, 12- and 20-mark question');
  ok(ev.every(x => x.aos && Object.keys(x.aos).sort().join() === 'AO1,AO2' && Object.values(x.aos).reduce((a, b) => a + b, 0) === x.marks && x.model_answer.length >= 4 && x.indicative.length >= 4 && x.grade >= 8), 'every extended part: AO1/AO2 split adding to its marks, indicative content and a Grade 8–9 model answer');
  const wc = x => x.model_answer.join(' ').split(/\s+/).length;
  ok(by(20).every(x => wc(x) >= 480) && by(12).every(x => wc(x) >= 340) && by(9).every(x => wc(x) >= 280) && by(8).every(x => wc(x) >= 260), 'model answers: 20-mark ≥ 480, 12-mark ≥ 340, 9-mark ≥ 280, 8-mark ≥ 260 words');
  ok(dq.every(q => q.hint && q.mistakes.length >= 2 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, worked explanation per part, mark scheme, images');
  ok(dq.flatMap(q => q.parts).filter(x => x.verify && x.verify.length).length >= 16, 'recomputed calculations and figure checks carried with their parts');
  const txt = JSON.stringify(dq);
  ok(['Ofcom', 'IPSO', 'ASA', 'BBFC', 'PEGI', 'RAJAR', 'watershed', 'licence fee', 'Blumler and Katz', 'Hall', 'Mulvey', 'Gerbner', 'Todorov', 'Propp', 'Barthes', 'vertical integration', 'red-top', 'broadsheet', 'engagement rate', 'fictional'].every(k => txt.includes(k)), 'key content present (regulators, RAJAR, watershed, licence fee, theorists, integration, red-tops, engagement, provenance labels)');
  ok(!/\bAQA Education\b|© AQA|8572\/[12]|AIza|sk-[A-Za-z0-9]{20}|\$/.test(JSON.stringify([dq, dp]).replace(/data:image[^"]*/g, '')), 'no AQA copyright text, paper codes, dollar signs or keys in served Media data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
