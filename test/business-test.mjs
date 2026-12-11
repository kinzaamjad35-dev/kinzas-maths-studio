// Business (8132) bank — API test: catalogue, free sample, locks, plan entitlement, tutor access, paper structure as served. No browser.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
const port = 8600 + Math.floor(Math.random() * 300), BASE = 'http://127.0.0.1:' + port;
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
const CQ = '/api/content/business/business/original_questions.json', CP = '/api/content/business/business/original_papers.json';
const CSQ = '/api/content/computing/computer-science/original_questions.json';
const PQ = '/api/content/science/physics/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync('data/business/business/original_questions.json', 'utf8'));
  const PAPERS = JSON.parse(readFileSync('data/business/business/original_papers.json', 'utf8')).papers;
  const PHYS = JSON.parse(readFileSync('data/science/physics/original_questions.json', 'utf8'));
  const CSF = JSON.parse(readFileSync('data/computing/computer-science/original_questions.json', 'utf8'));
  ok(PAPERS.length === 4 && PAPERS.every(p => p.total_marks === 90) && FULL.length === 20, 'Business bank: 4 papers × 90 marks (360), 20 questions');
  const cat = (await call('/api/catalog')).j;
  const bs = cat.subjects.find(s => s.id === 'business');
  ok(bs && bs.available === true && bs.spec === '8132', 'catalogue: Business (8132) is available');
  ok(cat.subjects.find(s => s.id === 'economics') && cat.subjects.find(s => s.id === 'economics').available === true, 'catalogue: Economics (8136) now available alongside Business');
  ok(['english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: Maths, English, sciences and Computer Science still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `bus-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Business content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 10 && sq.every(q => q.set === 1), `free tier: Business sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 2 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 papers open, Set 2 locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'business' && sp.spec_code === '8132' && sp.unit_label === 'Topic', 'papers file: untiered, multi-part Business bank browsed by topic');
  ok(Object.keys(sp.units).length === 6, 'all 6 specification areas (3.1–3.6) listed');
  ok(sp.papers.every(p => p.time === '1 hour 45 minutes' && p.calculator === true), 'both papers: 1 hour 45 minutes, calculator allowed');
  ok(sp.papers.every(p => p.sections.map(x => x.marks).join() === '20,34,36'), 'every paper: Section A 20, Section B 34, Section C 36');
  const free1 = sp.papers.find(p => !p.locked && p.paper === '1'), locked = sp.papers.find(p => p.locked);
  ok(free1.units.join() === 'RW,INF,OPS,HR' && sp.papers.find(p => p.paper === '2').units.join() === 'RW,INF,MKT,FIN', 'Paper 1 = real world, influences, operations, HR; Paper 2 = real world, influences, marketing, finance');
  ok(new Set(sp.papers.flatMap(p => p.cases)).size === 8, '8 distinct case studies across the 4 papers');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free Business question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free Business mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === 'business' && /Business/.test(lk.j.error), 'locked Business paper → 402 LOCKED (subject business)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Business question image refused');
  ok((await call('/api/content/computing/business/original_papers.json', { token: T })).status === 404, 'Business bank is not served under another group');
  ok((await call('/api/file-url?path=business/business/pdfs/../../../codes.json', { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const B = await su('bus');
  ok((await pay(B, ['business'])).activated, 'Business plan activated');
  const bq = (await call(CQ, { token: B })).j, bp = (await call(CP, { token: B })).j;
  ok(bq.length === FULL.length && bp.papers.every(p => !p.locked), `Business plan: all ${bq.length} questions and 4 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: B })).status === 200, 'Business plan opens a previously locked mark scheme');
  ok((await call(PQ, { token: B })).j.length === PHYS.filter(q => q.set === 1).length, 'Business plan does NOT unlock Physics');
  ok((await call(CSQ, { token: B })).j.length === CSF.filter(q => q.set === 1).length, 'Business plan does NOT unlock Computer Science');
  const P = await su('phys');
  await pay(P, ['physics']);
  ok((await call(CQ, { token: P })).j.length === set1.length, 'Physics plan does NOT unlock Business');
  const S5 = await su('five');
  ok((await pay(S5, ['maths', 'english-lang', 'business', 'biology', 'physics'], 's5')).activated, 'five-subject plan with Business activated');
  ok((await call(CQ, { token: S5 })).j.length === FULL.length, 'five-subject plan opens Business');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Business');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Business bank');
  for (const p of bp.papers) {
    const qs = bq.filter(q => q.paper === p.id);
    ok(qs.reduce((a, q) => a + q.marks, 0) === 90 && qs.every(q => q.parts.reduce((a, x) => a + x.marks, 0) === q.marks), `${p.id}: questions and parts add up to exactly 90`);
    ok(['A', 'B', 'C'].map(s => qs.filter(q => q.section === s).reduce((a, q) => a + q.marks, 0)).join() === '20,34,36', `${p.id}: sections 20 + 34 + 36`);
    ok(qs.every(q => q.units.every(u => p.units.includes(u))), `${p.id}: every question is on this paper's content`);
    const ext = qs.flatMap(q => q.parts.filter(x => x.levels).map(x => x.marks)).sort((a, b) => a - b);
    ok(ext.join() === '6,6,9,9,12', `${p.id}: extended writing 6, 6, 9, 9 and 12 marks (${ext.join()})`);
  }
  ok(bq.filter(q => q.case).every(q => q.has_stretch && q.parts.some(x => x.stretch && x.grade >= 8)), 'every case study has Grade 8–9 stretch parts');
  ok(bq.every(q => q.hint && q.mistakes.length >= 1 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, worked explanation per part, mark scheme, images');
  const extParts = bq.flatMap(q => q.parts.filter(x => x.levels));
  ok(extParts.length === 20 && extParts.every(x => x.model_answer.length >= 2 && x.indicative.length >= 5 && x.levels.length >= 3), 'every 6/9/12-mark part: levels, ≥5 indicative points and a Grade 8–9 model answer');
  ok(bq.reduce((a, q) => a + q.parts.reduce((b, x) => b + (x.checks || 0), 0), 0) >= 60, 'answers backed by recomputed finance checks');
  ok(bq.filter(q => q.section === 'A').every(q => !q.case) && bq.filter(q => q.section !== 'A').every(q => q.case), 'Sections B and C are case studies');
  ok(!/\bAQA Education\b|© AQA|AIza|sk-[A-Za-z0-9]{20}/.test(JSON.stringify([bq, bp])), 'no AQA copyright text or keys in served Business data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
