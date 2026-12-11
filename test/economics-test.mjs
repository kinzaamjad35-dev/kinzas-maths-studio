// Economics (8136) bank — API test: catalogue, free sample, locks, plan entitlement, tutor access, paper structure as served. No browser.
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
const CQ = '/api/content/business/economics/original_questions.json', CP = '/api/content/business/economics/original_papers.json';
const BQ = '/api/content/business/business/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync('data/business/economics/original_questions.json', 'utf8'));
  const PAPERS = JSON.parse(readFileSync('data/business/economics/original_papers.json', 'utf8')).papers;
  const BUS = JSON.parse(readFileSync('data/business/business/original_questions.json', 'utf8'));
  ok(PAPERS.length === 4 && PAPERS.every(p => p.total_marks === 80) && FULL.length === 24, 'Economics bank: 4 papers × 80 marks (320), 24 questions');
  const cat = (await call('/api/catalog')).j;
  const es = cat.subjects.find(s => s.id === 'economics');
  ok(es && es.available === true && es.spec === '8136', 'catalogue: Economics (8136) is available');
  ok(['business', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: Business, Maths, English, sciences and CS still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `eco-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Economics content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 12 && sq.every(q => q.set === 1), `free tier: Economics sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 2 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 papers open, Set 2 locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'business' && sp.spec_code === '8136' && sp.unit_label === 'Topic', 'papers file: untiered, multi-part Economics bank browsed by topic');
  ok(Object.keys(sp.units).length === 11, 'all 11 specification areas (3.1.1–3.2.5) listed');
  ok(sp.papers.every(p => p.time === '1 hour 45 minutes' && p.calculator === true), 'both papers: 1 hour 45 minutes, calculator allowed');
  ok(sp.papers.every(p => p.sections.map(x => x.marks).join() === '47,33'), 'every paper: Section A 47, Section B 33');
  const free1 = sp.papers.find(p => !p.locked && p.paper === '1'), locked = sp.papers.find(p => p.locked);
  ok(free1.component === 'How markets work' && sp.papers.find(p => p.paper === '2').component === 'How the economy works', 'Paper 1 = How markets work; Paper 2 = How the economy works');
  ok(free1.units.join() === 'ECF,RES,PRI,PCR,MKS,MF' && sp.papers.find(p => p.paper === '2').units.join() === 'NAT,OBJ,POL,INT,MON', 'paper topic lists match the specification split');
  ok(new Set(sp.papers.flatMap(p => p.cases)).size === 4, '4 distinct data-response extracts across the 4 papers');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free Economics question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free Economics mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === 'economics' && /Economics/.test(lk.j.error), 'locked Economics paper → 402 LOCKED (subject economics)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Economics question image refused');
  ok((await call('/api/content/science/economics/original_papers.json', { token: T })).status === 404, 'Economics bank is not served under another group');
  ok((await call('/api/file-url?path=business/economics/pdfs/../../../codes.json', { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const E = await su('eco');
  ok((await pay(E, ['economics'])).activated, 'Economics plan activated');
  const eq = (await call(CQ, { token: E })).j, ep = (await call(CP, { token: E })).j;
  ok(eq.length === FULL.length && ep.papers.every(p => !p.locked), `Economics plan: all ${eq.length} questions and 4 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: E })).status === 200, 'Economics plan opens a previously locked mark scheme');
  ok((await call(BQ, { token: E })).j.length === BUS.filter(q => q.set === 1).length, 'Economics plan does NOT unlock Business');
  const B = await su('bus');
  await pay(B, ['business']);
  ok((await call(CQ, { token: B })).j.length === set1.length, 'Business plan does NOT unlock Economics');
  const S5 = await su('five');
  ok((await pay(S5, ['maths', 'english-lang', 'economics', 'biology', 'physics'], 's5')).activated, 'five-subject plan with Economics activated');
  ok((await call(CQ, { token: S5 })).j.length === FULL.length, 'five-subject plan opens Economics');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Economics');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Economics bank');
  for (const p of ep.papers) {
    const qs = eq.filter(q => q.paper === p.id);
    ok(qs.reduce((a, q) => a + q.marks, 0) === 80 && qs.every(q => q.parts.reduce((a, x) => a + x.marks, 0) === q.marks), `${p.id}: questions and parts add up to exactly 80`);
    ok(['A', 'B'].map(s => qs.filter(q => q.section === s).reduce((a, q) => a + q.marks, 0)).join() === '47,33', `${p.id}: sections 47 + 33`);
    ok(qs.every(q => q.units.every(u => p.units.includes(u))), `${p.id}: every question is on this paper's content`);
    const mcq = qs.flatMap(q => q.parts.filter(x => x.options && x.options.length === 4));
    ok(mcq.length === 10, `${p.id}: 10 multiple-choice questions in Section A (${mcq.length})`);
    const ext = qs.flatMap(q => q.parts.filter(x => x.levels).map(x => x.marks)).sort((a, b) => a - b);
    ok(ext.join() === '6,9,15', `${p.id}: extended writing 6, 9 and 15 marks (${ext.join()})`);
  }
  const draws = eq.flatMap(q => q.parts.filter(x => x.kind === 'draw'));
  ok(draws.length >= 2 && draws.every(x => /^<svg/.test(x.ms_svg) && /data-c="S2"|data-c="D2"/.test(x.ms_svg) && !/script/i.test(x.ms_svg)), `every diagram-drawing part has a model supply-and-demand diagram (${draws.length})`);
  ok(eq.filter(q => q.case).every(q => q.has_stretch && q.parts.some(x => x.stretch && x.grade >= 8)), 'every extract has Grade 8–9 stretch parts');
  ok(eq.every(q => q.hint && q.mistakes.length >= 1 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, worked explanation per part, mark scheme, images');
  const extParts = eq.flatMap(q => q.parts.filter(x => x.levels));
  ok(extParts.length === 12 && extParts.every(x => x.model_answer.length >= 2 && x.indicative.length >= 5 && x.levels.length >= 3), 'every 6/9/15-mark part: levels, ≥5 indicative points and a Grade 8–9 model answer');
  ok(extParts.filter(x => x.marks === 15).every(x => x.levels.length === 5), '15-mark essays use 5 levels');
  ok(eq.reduce((a, q) => a + q.parts.reduce((b, x) => b + (x.checks || 0), 0), 0) >= 80, 'answers backed by recomputed calculation and diagram checks');
  ok(eq.filter(q => q.section === 'A').every(q => !q.case) && eq.filter(q => q.section === 'B').every(q => q.case), 'Section B is the data-response extract');
  ok(!/\bAQA Education\b|© AQA|AIza|sk-[A-Za-z0-9]{20}/.test(JSON.stringify([eq, ep])), 'no AQA copyright text or keys in served Economics data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
