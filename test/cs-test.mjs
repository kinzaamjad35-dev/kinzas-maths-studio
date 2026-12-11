// Computer Science (8525) bank — API test: catalogue, free sample, locks, plan entitlement, tutor access, paper structure as served. No browser.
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
const CQ = '/api/content/computing/computer-science/original_questions.json', CP = '/api/content/computing/computer-science/original_papers.json';
const PQ = '/api/content/science/physics/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync('data/computing/computer-science/original_questions.json', 'utf8'));
  const PAPERS = JSON.parse(readFileSync('data/computing/computer-science/original_papers.json', 'utf8')).papers;
  const PHYS = JSON.parse(readFileSync('data/science/physics/original_questions.json', 'utf8'));
  ok(PAPERS.length === 4 && PAPERS.every(p => p.total_marks === 90) && FULL.length === 46, 'CS bank: 4 papers × 90 marks (360), 46 questions');
  const cat = (await call('/api/catalog')).j;
  const cs = cat.subjects.find(s => s.id === 'computer-science');
  ok(cs && cs.available === true && cs.spec === '8525', 'catalogue: Computer Science (8525) is available');
  ok(['english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: Maths, English and the sciences still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `cs-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'CS content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 23 && sq.every(q => q.set === 1), `free tier: CS sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 2 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 papers open, Set 2 locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'computing' && sp.spec_code === '8525' && sp.unit_label === 'Topic', 'papers file: untiered, multi-part CS bank browsed by topic');
  ok(Object.keys(sp.units).length === 8, 'all 8 specification areas (3.1–3.8) listed');
  const free1 = sp.papers.find(p => !p.locked && p.paper === '1'), locked = sp.papers.find(p => p.locked);
  ok(free1.time === '2 hours' && sp.papers.find(p => p.paper === '2').time === '1 hour 45 minutes', 'paper times: Paper 1 2 hours, Paper 2 1 hour 45 minutes');
  ok(free1.units.join() === 'ALG,PRG' && sp.papers.find(p => p.paper === '2').units.length === 6, 'Paper 1 = algorithms + programming; Paper 2 = the six concept areas');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free CS question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free CS mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === 'computer-science' && /Computer Science/.test(lk.j.error), 'locked CS paper → 402 LOCKED (subject computer-science)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked CS question image refused');
  ok((await call('/api/content/science/computer-science/original_papers.json', { token: T })).status === 404, 'CS bank is not served under another group');
  ok((await call('/api/file-url?path=computing/computer-science/pdfs/../../../codes.json', { token: T })).status === 400, 'file path traversal refused');
  // plans
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const C = await su('cs');
  ok((await pay(C, ['computer-science'])).activated, 'Computer Science plan activated');
  const cq = (await call(CQ, { token: C })).j, cp = (await call(CP, { token: C })).j;
  ok(cq.length === FULL.length && cp.papers.every(p => !p.locked), `CS plan: all ${cq.length} questions and 4 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: C })).status === 200, 'CS plan opens a previously locked mark scheme');
  ok((await call(PQ, { token: C })).j.length === PHYS.filter(q => q.set === 1).length, 'CS plan does NOT unlock Physics');
  const P = await su('phys');
  await pay(P, ['physics']);
  ok((await call(CQ, { token: P })).j.length === set1.length, 'Physics plan does NOT unlock Computer Science');
  const S5 = await su('five');
  ok((await pay(S5, ['maths', 'english-lang', 'computer-science', 'biology', 'physics'], 's5')).activated, 'five-subject plan with Computer Science activated');
  ok((await call(CQ, { token: S5 })).j.length === FULL.length, 'five-subject plan opens Computer Science');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Computer Science');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full CS bank');
  // structure and quality as served
  for (const p of cp.papers) {
    const qs = cq.filter(q => q.paper === p.id);
    ok(qs.reduce((a, q) => a + q.marks, 0) === 90 && qs.every(q => q.parts.reduce((a, x) => a + x.marks, 0) === q.marks), `${p.id}: questions and parts add up to exactly 90`);
    ok(qs.every(q => q.units.every(u => p.units.includes(u))), `${p.id}: every question is on this paper's content`);
  }
  ok(cq.every(q => q.has_stretch && q.parts.some(x => x.stretch && x.grade >= 8)), 'every question has a Grade 8–9 stretch part');
  ok(cq.every(q => q.hint && q.mistakes.length >= 1 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, worked explanation per part, mark scheme, images');
  ok(cq.filter(q => q.parts.some(x => x.model)).length >= 12, `write-code questions with model answers (${cq.filter(q => q.parts.some(x => x.model)).length})`);
  ok(cq.reduce((a, q) => a + q.parts.reduce((b, x) => b + (x.checks || 0), 0), 0) >= 120, 'answers backed by executed checks (Python, trace tables, truth tables, SQL, binary)');
  ok(cq.filter(q => q.has_extended).length === 2 && cq.filter(q => q.has_extended).every(q => q.units[0] === 'IMP'), 'one 6-mark extended response (ethical, legal, environmental) on each Paper 2');
  ok(!/\bAQA Education\b|© AQA|AIza|sk-[A-Za-z0-9]{20}/.test(JSON.stringify([cq, cp])), 'no AQA copyright text or keys in served CS data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
