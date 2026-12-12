// Food Preparation and Nutrition (8585) bank — API test (🏃 Practical & PE group): catalogue, free sample, locks, plan entitlement, tutor access, untiered 100-mark paper with 20/80 sections, levels and model answers as served. No browser.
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
const S = 'food-nutrition';
const CQ = `/api/content/practical/${S}/original_questions.json`, CP = `/api/content/practical/${S}/original_papers.json`;
const PEQ = '/api/content/practical/physical-education/original_questions.json', DTQ = '/api/content/practical/design-technology/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync(`data/practical/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/practical/${S}/original_papers.json`, 'utf8')).papers;
  const PEFULL = JSON.parse(readFileSync('data/practical/physical-education/original_questions.json', 'utf8'));
  const DTFULL = JSON.parse(readFileSync('data/practical/design-technology/original_questions.json', 'utf8'));
  ok(PAPERS.length === 3 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 300 && PAPERS.every(p => p.total_marks === 100) && FULL.length === 18, 'Food bank: 3 papers × 100 marks (300), 18 questions');
  ok(PAPERS.map(p => p.set).join() === '1,2,3' && PAPERS.every(p => p.paper === '1'), 'three Original Mock Sets, one written paper each');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8585' && ss.name === 'Food Preparation and Nutrition', 'catalogue: Food Preparation and Nutrition (8585) is available');
  ok(['physical-education', 'design-technology', 'statistics', 'citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `food-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Food content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 6 && sq.every(q => q.set === 1), `free tier: Food sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 1 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 paper open, Sets 2–3 locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'practical' && sp.spec_code === '8585' && /6-, 8- and 12-mark/.test(sp.ext_label), 'papers file: untiered, multi-part Food bank in the practical group, with a 6/8/12-mark filter');
  ok(Object.keys(sp.units).length === 32, 'thirty-two topic areas listed (nutrition, food science, food safety, food choice, food provenance)');
  ok(sp.papers.every(p => p.time === '1 hour 45 minutes' && p.spag === 0 && p.tier === 'Untiered' && p.calculator === true && p.sections.map(s => s.marks).join() === '20,80'), 'every paper: 1 hour 45 minutes, untiered, calculator, no SPaG, sections A 20 / B 80');
  const free1 = sp.papers.find(p => !p.locked), locked = sp.papers.find(p => p.locked);
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free Food question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free Food mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S && /Food Preparation and Nutrition/.test(lk.j.error), 'locked Food paper → 402 LOCKED (subject food-nutrition)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Food question image refused');
  ok((await call(`/api/content/science/${S}/original_papers.json`, { token: T })).status === 404, 'Food bank is not served under another group');
  ok((await call(`/api/file-url?path=practical/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const D = await su('food');
  ok((await pay(D, [S])).activated, 'Food plan activated');
  const dq = (await call(CQ, { token: D })).j, dp = (await call(CP, { token: D })).j;
  ok(dq.length === FULL.length && dp.papers.every(p => !p.locked), `Food plan: all ${dq.length} questions and 3 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: D })).status === 200, 'Food plan opens a previously locked mark scheme');
  ok((await call(PEQ, { token: D })).j.length === PEFULL.filter(q => q.set === 1).length && (await call(DTQ, { token: D })).j.length === DTFULL.filter(q => q.set === 1).length, 'Food plan does NOT unlock Physical Education or Design and Technology (same group)');
  const Y = await su('pe');
  await pay(Y, ['physical-education']);
  ok((await call(CQ, { token: Y })).j.length === set1.length && (await call(PEQ, { token: Y })).j.length === PEFULL.length, 'Physical Education plan does NOT unlock Food');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Food');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Food bank');
  for (const p of dp.papers) {
    const qs = dq.filter(q => q.paper === p.id), parts = qs.flatMap(q => q.parts);
    ok(qs.reduce((a, q) => a + q.marks, 0) === 100 && qs.length === p.questions && qs.length === 6, `${p.id}: exactly 100 marks over 6 questions`);
    ok(['A', 'B'].map(s => qs.filter(q => q.section === s).reduce((a, q) => a + q.marks, 0)).join() === '20,80' && qs.filter(q => q.section === 'B').length === 5, `${p.id}: section A 20 marks, section B 80 marks in 5 questions`);
    ok(parts.filter(x => x.qtype === 'mcq').length === 20 && parts.filter(x => x.qtype === 'mcq').every(x => x.marks === 1 && x.options.length === 4), `${p.id}: opens with twenty 1-mark multiple-choice questions`);
    ok(parts.filter(x => x.levels).map(x => x.marks).join() === '6,8,6,12', `${p.id}: 6-mark (Q02), 8-mark (Q03), 6-mark (Q04) and 12-mark (Q06) extended questions`);
    ok(parts.filter(x => x.qtype === 'calc').reduce((a, x) => a + x.marks, 0) >= 12, `${p.id}: at least 12% of the marks are calculations`);
  }
  const ev = dq.flatMap(q => q.parts.filter(x => x.levels)), by = m => ev.filter(x => x.marks === m);
  const bands = x => x.levels.map(l => l.min + '-' + l.max).sort((a, b) => parseInt(a) - parseInt(b)).join();
  ok(by(12).length === 3 && by(8).length === 3 && by(6).length === 6, 'extended parts: three 12-mark, three 8-mark and six 6-mark');
  ok(by(12).every(x => bands(x) === '1-3,4-6,7-9,10-12') && by(8).every(x => bands(x) === '1-2,3-4,5-6,7-8') && by(6).every(x => bands(x) === '1-2,3-4,5-6'), 'levels: 12-mark four bands, 8-mark four bands, 6-mark three bands');
  ok(ev.every(x => x.aos && Object.keys(x.aos).sort().join() === 'AO1,AO2,AO4' && Object.values(x.aos).reduce((a, b) => a + b, 0) === x.marks && x.model_answer.length >= 4 && x.indicative.length >= 4 && x.grade >= 8), 'every extended part: AO1/AO2/AO4 split adding to its marks, indicative content and a Grade 8–9 model answer');
  const wc = x => x.model_answer.join(' ').split(/\s+/).length;
  ok(by(12).every(x => wc(x) >= 400) && by(8).every(x => wc(x) >= 280) && by(6).every(x => wc(x) >= 200), 'model answers: 12-mark ≥ 400, 8-mark ≥ 280, 6-mark ≥ 200 words');
  ok(dq.every(q => q.hint && q.mistakes.length >= 2 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, worked explanation per part, mark scheme, images');
  ok(dq.flatMap(q => q.parts).filter(x => x.verify && x.verify.length).length >= 25, 'recomputed calculations carried with their checks');
  const txt = JSON.stringify(dq);
  ok(/danger zone/i.test(txt) && /75 °C/.test(txt) && /gelatinisation/i.test(txt) && /emulsi/i.test(txt) && /shortening/i.test(txt) && /front.of.pack/i.test(txt) && /Eatwell/.test(txt) && /halal/i.test(txt) && /kosher/i.test(txt) && /food miles/i.test(txt) && /Fairtrade/.test(txt) && /anaemia/i.test(txt), 'key content present (danger zone, 75 °C, gelatinisation, emulsions, shortening, front-of-pack labels, Eatwell, halal, kosher, food miles, Fairtrade, anaemia)');
  ok(!/\bAQA Education\b|© AQA|8585\/[W12]|AIza|sk-[A-Za-z0-9]{20}|\$/.test(JSON.stringify([dq, dp]).replace(/data:image[^"]*/g, '')), 'no AQA copyright text, paper codes, dollar signs or keys in served Food data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
