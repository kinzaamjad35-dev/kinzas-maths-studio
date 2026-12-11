// English Language (8700) bank — API test: catalogue, free sample, locks (incl. reading sources), plan entitlement, tutor access, generic subject-bank routing. No browser.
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
const EQ = '/api/content/english/english-lang/original_questions.json', EP = '/api/content/english/english-lang/original_papers.json';
try {
  const FULL = JSON.parse(readFileSync('data/english/english-lang/original_questions.json', 'utf8'));
  const PAPERS = JSON.parse(readFileSync('data/english/english-lang/original_papers.json', 'utf8')).papers;
  ok(PAPERS.length === 4 && PAPERS.every(p => p.total_marks === 80) && FULL.length === 20, 'English bank: 4 papers × 80 marks, 20 questions');
  const cat = (await call('/api/catalog')).j;
  const en = cat.subjects.find(s => s.id === 'english-lang');
  ok(en && en.available === true && en.spec === '8700', 'catalogue: English Language (8700) is available');
  ok(['biology', 'chemistry', 'physics', 'maths'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: Maths and the three sciences still available');
  ok(cat.subjects.find(s => s.id === 'english-lit').available === true, 'catalogue: English Literature (8702) now available alongside English Language');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(EP)).status === 401, 'English content needs sign-in');
  const sq = (await call(EQ, { token: T })).j, sp = (await call(EP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && sq.every(q => q.set === 1), `free tier: English sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 2 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 papers open, Set 2 locked');
  ok(sp.tiered === false && sp.group === 'english' && sp.spec_code === '8700', 'papers file says untiered English bank');
  const free = sp.papers.find(p => !p.locked), locked = sp.papers.find(p => p.locked);
  ok(free.sources.length >= 1 && free.sources[0].lines.length > 20, 'free paper includes its reading source text');
  ok(!locked.sources && !locked.source_images, 'locked paper does NOT leak its reading sources');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free.files.QP), { token: T })).status === 200, 'free English QP opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free.source_images[0]), { token: T })).status === 200, 'free source insert image opens');
  const p1 = sp.papers.find(p => !p.locked && p.paper === '1');
  ok(p1.files.IMG && (await call('/api/file-url?path=' + encodeURIComponent(p1.files.IMG), { token: T })).status === 200, 'free Paper 1 picture prompt opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === 'english-lang' && /English Language/.test(lk.j.error), 'locked English paper → 402 LOCKED (subject english-lang)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked English question image refused');
  const lp1 = PAPERS.find(p => p.set === 2 && p.paper === '1');
  ok((await call('/api/file-url?path=' + encodeURIComponent(lp1.files.IMG), { token: T })).status === 402, 'locked picture prompt refused');
  // generic routing: wrong group / unknown subject / tricks
  ok((await call('/api/content/science/english-lang/original_papers.json', { token: T })).status === 404, 'English bank is not served under the science group');
  ok((await call('/api/content/english/english-xyz/original_papers.json', { token: T })).status === 404, 'unknown subject → 404');
  ok((await call('/api/content/english/..%2foriginal_questions.json', { token: T })).status === 404, 'path tricks refused');
  ok((await call('/api/file-url?path=english/english-lang/pdfs/../../codes.json', { token: T })).status === 400, 'file path traversal refused');
  ok((await call('/api/content/science/biology/original_papers.json', { token: T })).j.papers.length === 8, 'science banks still served after generalising');
  // plans
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const E = await su('eng');
  ok((await pay(E, ['english-lang'])).activated, 'English Language plan activated');
  const eq = (await call(EQ, { token: E })).j, ep = (await call(EP, { token: E })).j;
  ok(eq.length === FULL.length && ep.papers.every(p => !p.locked && p.sources.length >= 1), `English plan: all ${eq.length} questions, papers and sources open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: E })).status === 200, 'English plan opens a previously locked mark scheme');
  ok((await call('/api/content/science/biology/original_questions.json', { token: E })).j.length < 90, 'English plan does NOT unlock Biology');
  const mo = (await call('/api/content/original_papers.json', { token: E })).j;
  ok(mo.papers.some(p => p.locked), 'English plan does NOT unlock Maths');
  const BI = await su('bio');
  await pay(BI, ['biology']);
  ok((await call(EQ, { token: BI })).j.length === set1.length, 'Biology plan does NOT unlock English');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(EQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has English Language');
  const S5 = await su('five');
  ok((await pay(S5, ['maths', 'english-lang', 'biology', 'chemistry', 'physics'], 's5')).activated, 'five-subject plan (Maths, English, three sciences) activated');
  const s5 = await Promise.all([EQ, '/api/content/science/physics/original_questions.json'].map(u => call(u, { token: S5 })));
  ok(s5[0].j.length === FULL.length && s5[1].j.length > 80, 'five-subject plan opens English and Physics');
  ok((await call(EQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full English bank');
  // content quality as served
  ok(eq.every(q => q.model && q.model.length && q.hint && q.mistakes.length >= 3 && q.solution.length >= 3), 'every question has model answer, hint, steps and mistakes');
  ok(eq.filter(q => q.n > 1).every(q => q.parts[0].grids && q.parts[0].grids.length >= 1 && q.parts[0].indicative.length >= 4), 'level-based mark schemes with indicative content');
  ok(eq.filter(q => q.n === 5).every(q => q.aos.AO5 === 24 && q.aos.AO6 === 16), 'writing questions: AO5 24 + AO6 16');
  ok(!/\bAQA Education\b|© AQA/.test(JSON.stringify([eq, ep])), 'no AQA copyright text in served English data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
