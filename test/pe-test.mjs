// Physical Education (8582) bank — API test (🏃 Practical & PE group): catalogue, free sample, locks, plan entitlement, tutor access, untiered 78-mark paper structure, levels and model answers as served. No browser.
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
const S = 'physical-education';
const CQ = `/api/content/practical/${S}/original_questions.json`, CP = `/api/content/practical/${S}/original_papers.json`;
const CIT = '/api/content/social/citizenship/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync(`data/practical/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/practical/${S}/original_papers.json`, 'utf8')).papers;
  const CITQ = JSON.parse(readFileSync('data/social/citizenship/original_questions.json', 'utf8'));
  ok(PAPERS.length === 4 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 312 && PAPERS.every(p => p.total_marks === 78) && FULL.length === 32, 'PE bank: 4 papers × 78 marks (312), 32 questions');
  ok(new Set(PAPERS.map(p => p.set + '-' + p.paper)).size === 4, 'two Original Mock Sets, each with Paper 1 and Paper 2');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8582' && ss.name === 'Physical Education', 'catalogue: Physical Education (8582) is available');
  ok(['statistics', 'citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `pe-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'PE content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 16 && sq.every(q => q.set === 1), `free tier: PE sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 2 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 papers (2) open, Set 2 (2) locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'practical' && sp.spec_code === '8582' && sp.unit_label === 'Topic' && /6- and 9-mark/.test(sp.ext_label), 'papers file: untiered, multi-part PE bank in the practical group, browsed by topic, with a 6/9-mark filter');
  ok(Object.keys(sp.units).length === 20, 'twenty topic areas listed (11 for Paper 1, 9 for Paper 2)');
  ok(sp.papers.every(p => p.time === '1 hour 15 minutes' && p.spag === 0 && p.tier === 'Untiered'), 'every paper: 1 hour 15 minutes, untiered, no SPaG');
  const free1 = sp.papers.find(p => !p.locked), locked = sp.papers.find(p => p.locked);
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free PE question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free PE mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S && /Physical Education/.test(lk.j.error), 'locked PE paper → 402 LOCKED (subject physical-education)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked PE question image refused');
  ok((await call(`/api/content/social/${S}/original_papers.json`, { token: T })).status === 404, 'PE bank is not served under another group');
  ok((await call(`/api/file-url?path=practical/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const P = await su('pe');
  ok((await pay(P, [S])).activated, 'PE plan activated');
  const pq = (await call(CQ, { token: P })).j, pp = (await call(CP, { token: P })).j;
  ok(pq.length === FULL.length && pp.papers.every(p => !p.locked), `PE plan: all ${pq.length} questions and 4 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: P })).status === 200, 'PE plan opens a previously locked mark scheme');
  ok((await call(CIT, { token: P })).j.length === CITQ.filter(q => q.set === 1).length, 'PE plan does NOT unlock Citizenship');
  const Y = await su('cit');
  await pay(Y, ['citizenship']);
  ok((await call(CQ, { token: Y })).j.length === set1.length && (await call(CIT, { token: Y })).j.length === CITQ.length, 'Citizenship plan does NOT unlock PE');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has PE');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full PE bank');
  for (const p of pp.papers) {
    const qs = pq.filter(q => q.paper === p.id), parts = qs.flatMap(q => q.parts);
    ok(qs.reduce((a, q) => a + q.marks, 0) === 78 && qs.length === p.questions && qs.length === 8, `${p.id}: exactly 78 marks over 8 questions`);
    ok(parts.filter(x => x.qtype === 'mcq').length >= 5 && parts.filter(x => x.qtype === 'mcq').every(x => x.marks === 1 && x.options.length === 4), `${p.id}: opens with 1-mark multiple-choice questions`);
    ok(parts.filter(x => x.levels && x.marks === 9).length === 2 && parts.filter(x => x.levels && x.marks === 6).length === 1, `${p.id}: one 6-mark and two 9-mark extended questions`);
    ok(qs.some(q => q.units.includes(p.id.endsWith('-p1') ? 'DT1' : 'DT2')) && parts.filter(x => x.qtype === 'calc').length >= 4, `${p.id}: includes use-of-data calculations`);
  }
  const ev = pq.flatMap(q => q.parts.filter(x => x.levels)), e9 = ev.filter(x => x.marks === 9), e6 = ev.filter(x => x.marks === 6);
  ok(e9.length === 8 && e6.length === 4, 'extended parts: eight 9-mark and four 6-mark');
  ok(e9.every(x => x.levels.map(l => l.min + '-' + l.max).sort((a, b) => parseInt(a) - parseInt(b)).join() === '1-3,4-6,7-9') && e6.every(x => x.levels.map(l => l.min + '-' + l.max).sort((a, b) => parseInt(a) - parseInt(b)).join() === '1-2,3-4,5-6'), 'levels: 9-mark 1–3 / 4–6 / 7–9; 6-mark 1–2 / 3–4 / 5–6');
  ok(ev.every(x => x.aos && ['AO1', 'AO2', 'AO3'].every(a => x.aos[a] > 0) && Object.values(x.aos).reduce((a, b) => a + b, 0) === x.marks && x.model_answer.length >= 3 && x.indicative.length >= 4 && x.grade >= 8), 'every extended part: AO1/AO2/AO3 split adding to its marks, indicative content and a Grade 8–9 model answer');
  ok(e9.every(x => x.model_answer.join(' ').split(/\s+/).length >= 300) && e6.every(x => x.model_answer.join(' ').split(/\s+/).length >= 180), 'model answers: 9-mark ≥ 300 words, 6-mark ≥ 180 words');
  ok(pq.every(q => q.hint && q.mistakes.length >= 2 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, worked explanation per part, mark scheme, images');
  ok(pq.flatMap(q => q.parts).filter(x => x.verify && x.verify.length).length >= 15, 'recomputed calculations carried with their checks');
  const txt = JSON.stringify(pq);
  ok(/220 − 17 = 203/.test(txt) && /cardiac output/i.test(txt) && /mechanical advantage/i.test(txt) && /BMI/.test(txt) && /inverted-U/i.test(txt) && /golden triangle/i.test(txt) && /blood doping/i.test(txt) && /minute ventilation/i.test(txt), 'key content present (HR zones, cardiac output, levers, BMI, inverted-U, golden triangle, PEDs, ventilation)');
  ok(!/\bAQA Education\b|© AQA|8582\/[12]|AIza|sk-[A-Za-z0-9]{20}|\$/.test(JSON.stringify([pq, pp]).replace(/data:image[^"]*/g, '')), 'no AQA copyright text, paper codes, dollar signs or keys in served PE data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
