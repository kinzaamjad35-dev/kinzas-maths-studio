// Geography (8035) bank — API test (🌍 Humanities): catalogue, free sample, locks, plan entitlement, tutor access, paper structure as served. No browser.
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
const CQ = '/api/content/humanities/geography/original_questions.json', CP = '/api/content/humanities/geography/original_papers.json';
const EQ = '/api/content/business/economics/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync('data/humanities/geography/original_questions.json', 'utf8'));
  const PAPERS = JSON.parse(readFileSync('data/humanities/geography/original_papers.json', 'utf8')).papers;
  const ECO = JSON.parse(readFileSync('data/business/economics/original_questions.json', 'utf8'));
  const TOT = { 1: 88, 2: 88, 3: 76 }, SP = { 1: 3, 2: 3, 3: 6 }, SEC = { 1: '33,25,30', 2: '33,30,25', 3: '37,39' };
  ok(PAPERS.length === 6 && PAPERS.every(p => p.total_marks === TOT[p.paper]) && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 504 && FULL.length === 24, 'Geography bank: 6 papers (88 + 88 + 76 per set, 504 marks), 24 questions');
  const cat = (await call('/api/catalog')).j;
  const gs = cat.subjects.find(s => s.id === 'geography');
  ok(gs && gs.available === true && gs.spec === '8035', 'catalogue: Geography (8035) is available');
  ok(['business', 'economics', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: Business, Economics, Maths, English, sciences and CS still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `geo-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Geography content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 12 && sq.every(q => q.set === 1), `free tier: Geography sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 3 && sp.papers.filter(p => p.locked).length === 3, 'free tier: Set 1 papers (3) open, Set 2 (3) locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'humanities' && sp.spec_code === '8035' && sp.unit_label === 'Topic', 'papers file: untiered, multi-part Geography bank in the humanities group, browsed by topic');
  ok(Object.keys(sp.units).length === 10, 'all 10 topic areas listed (hazards … fieldwork, skills)');
  ok(sp.papers.every(p => p.time === '1 hour 30 minutes' && p.spag === SP[p.paper]), 'every paper: 1 hour 30 minutes; SPaG 3 / 3 / 6');
  ok(sp.papers.every(p => p.sections.map(x => x.marks).join() === SEC[p.paper]), 'sections: P1 33/25/30, P2 33/30/25, P3 37/39');
  const comp = Object.fromEntries(sp.papers.map(p => [p.paper, p.component]));
  ok(comp[1] === 'Living with the physical environment' && comp[2] === 'Challenges in the human environment' && comp[3] === 'Geographical applications', 'Paper 1/2/3 titles match the specification');
  ok(sp.papers.filter(p => p.paper === '3').every(p => p.cases.length === 2) && new Set(sp.papers.flatMap(p => p.cases)).size === 4, 'each Paper 3 has its own issue-evaluation booklet and fieldwork data (4 distinct)');
  const free1 = sp.papers.find(p => !p.locked && p.paper === '1'), locked = sp.papers.find(p => p.locked);
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free Geography question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free Geography mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === 'geography' && /Geography/.test(lk.j.error), 'locked Geography paper → 402 LOCKED (subject geography)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Geography question image refused');
  ok((await call('/api/content/business/geography/original_papers.json', { token: T })).status === 404, 'Geography bank is not served under another group');
  ok((await call('/api/file-url?path=humanities/geography/pdfs/../../../codes.json', { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const G = await su('geo');
  ok((await pay(G, ['geography'])).activated, 'Geography plan activated');
  const gq = (await call(CQ, { token: G })).j, gp = (await call(CP, { token: G })).j;
  ok(gq.length === FULL.length && gp.papers.every(p => !p.locked), `Geography plan: all ${gq.length} questions and 6 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: G })).status === 200, 'Geography plan opens a previously locked mark scheme');
  ok((await call(EQ, { token: G })).j.length === ECO.filter(q => q.set === 1).length, 'Geography plan does NOT unlock Economics');
  const E = await su('eco');
  await pay(E, ['economics']);
  ok((await call(CQ, { token: E })).j.length === set1.length, 'Economics plan does NOT unlock Geography');
  const S5 = await su('five');
  ok((await pay(S5, ['maths', 'english-lang', 'geography', 'biology', 'business'], 's5')).activated, 'five-subject plan with Geography activated');
  ok((await call(CQ, { token: S5 })).j.length === FULL.length, 'five-subject plan opens Geography');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Geography');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Geography bank');
  for (const p of gp.papers) {
    const qs = gq.filter(q => q.paper === p.id), T0 = TOT[p.paper];
    ok(qs.reduce((a, q) => a + q.marks, 0) === T0 && qs.every(q => q.parts.reduce((a, x) => a + x.marks, 0) === q.marks), `${p.id}: questions and parts add up to exactly ${T0}`);
    ok(p.sections.map(s => qs.filter(q => p.sections.indexOf(s) === 'ABC'.indexOf(q.section)).reduce((a, q) => a + q.marks, 0)).join() === SEC[p.paper], `${p.id}: section sums ${SEC[p.paper]}`);
    ok(qs.reduce((a, q) => a + (q.spag || 0), 0) === SP[p.paper] && qs.flatMap(q => q.parts.filter(x => x.spag)).every(x => x.spag === 3 && x.marks === 12 && x.grids.length === 2), `${p.id}: ${SP[p.paper]} SPaG marks on 9-mark questions (9 + 3), each with a SPaG grid`);
    ok(qs.every(q => q.units.every(u => p.units.includes(u))), `${p.id}: every question is on this paper's content`);
    const ext = qs.flatMap(q => q.parts.filter(x => x.levels).map(x => x.marks - (x.spag || 0)));
    ok(ext.filter(m => m === 9).length === (p.paper === '1' ? 1 : 2) && ext.filter(m => m === 6).length >= 4, `${p.id}: level-marked 6- and 9-mark questions (${ext.join()})`);
  }
  const extParts = gq.flatMap(q => q.parts.filter(x => x.levels));
  ok(extParts.length === 38 && extParts.every(x => x.model_answer.length >= 3 && x.indicative.length >= 4 && x.levels.length === 3 && x.stretch && x.grade >= 8), `every 6/9-mark part: 3 levels, indicative content and a Grade 8–9 model answer (${extParts.length})`);
  ok(gq.every(q => q.hint && q.mistakes.length >= 1 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, worked explanation per part, mark scheme, images');
  ok(gq.reduce((a, q) => a + q.parts.reduce((b, x) => b + (x.checks || 0), 0), 0) >= 60, 'answers backed by recomputed calculation and map checks');
  const txt = JSON.stringify(gq);
  ok(/grid reference/i.test(txt) && /bearing/i.test(txt) && /interquartile/i.test(txt) && /hydrograph/i.test(txt) && /population pyramid/i.test(txt), 'skills coverage: grid references, bearings, IQR, hydrographs, population pyramids');
  ok(!/\bAQA Education\b|© AQA|AIza|sk-[A-Za-z0-9]{20}/.test(JSON.stringify([gq, gp])), 'no AQA copyright text or keys in served Geography data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
