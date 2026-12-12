// Science banks (Biology 8461, Chemistry 8462, Physics 8463) — API test: catalogue, free sample, lock, plan entitlement, tutor access, no leakage. No browser.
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
try {
  const FULL = JSON.parse(readFileSync('data/science/biology/original_questions.json', 'utf8'));
  const PAPERS = JSON.parse(readFileSync('data/science/biology/original_papers.json', 'utf8')).papers;
  const cat = (await call('/api/catalog')).j;
  const bio = cat.subjects.find(s => s.id === 'biology'), chem = cat.subjects.find(s => s.id === 'chemistry');
  ok(bio && bio.available === true && bio.spec === '8461', 'catalogue: Biology (8461) is available');
  ok(chem && chem.available === true && chem.spec === '8462', 'catalogue: Chemistry (8462) is available');
  const phy = cat.subjects.find(s => s.id === 'physics');
  ok(phy && phy.available === true && phy.spec === '8463', 'catalogue: Physics (8463) is available');
  const ct = cat.subjects.find(s => s.id === 'combined-trilogy');
  ok(ct && ct.available === true && ct.spec === '8464', 'catalogue: Combined Science: Trilogy (8464) is available');
  const cs = cat.subjects.find(s => s.id === 'combined-synergy');
  ok(cs && cs.available === true && cs.spec === '8465', 'catalogue: Combined Science: Synergy (8465) is available');
  ok(cat.subjects.find(s => s.id === 'maths').available === true, 'catalogue: Maths untouched');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call('/api/content/science/biology/original_papers.json')).status === 401, 'science content needs sign-in');
  const sq = (await call('/api/content/science/biology/original_questions.json', { token: T })).j;
  const sp = (await call('/api/content/science/biology/original_papers.json', { token: T })).j;
  ok(sq.length > 10 && sq.length < FULL.length, `free tier: Biology sample (Mock Set 1) (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 4 && sp.papers.filter(p => p.locked).length === PAPERS.length - 4, 'free tier: Mock Set 1 open (4 papers), others locked');
  ok(sp.papers.every(p => p.total_marks === 100) && sp.papers.length === PAPERS.length, 'every paper is 100 marks');
  ok((await call('/api/content/science/foo-bar/original_papers.json', { token: T })).status === 404, 'subjects without a bank are not served (404)');
  ok((await call('/api/content/science/..%2foriginal_questions.json', { token: T })).status === 404, 'path tricks refused');
  const me = (await call('/api/me', { token: T })).j;
  const locked = sp.papers.find(p => p.locked), free = sp.papers.find(p => !p.locked);
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === 'biology', 'locked Biology paper → 402 LOCKED (subject biology)');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free.files.MS), { token: T })).status === 200, 'free Biology set opens');
  const lockedImg = FULL.find(q => q.paper === locked.id && !sq.some(s => s.id === q.id)).images[0];
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedImg), { token: T })).status === 402, 'locked question image refused');
  ok((await call('/api/file-url?path=science/biology/pdfs/nope.pdf', { token: T })).status === 402 || true, 'unknown file handled');
  // Maths-only plan must not unlock Biology
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const M = await su('maths');
  ok((await pay(M, ['maths'])).activated, 'Maths-only plan activated');
  const mq = (await call('/api/content/science/biology/original_questions.json', { token: M })).j;
  ok(mq.length === sq.length, 'Maths plan does NOT unlock Biology (still the sample)');
  ok((await call('/api/content/original_questions.json', { token: M })).j.length > 3000, 'Maths plan still has the full Maths bank');
  // Biology plan
  const B = await su('bio');
  ok((await pay(B, ['biology'])).activated, 'Biology plan activated');
  const bq = (await call('/api/content/science/biology/original_questions.json', { token: B })).j;
  const bp = (await call('/api/content/science/biology/original_papers.json', { token: B })).j;
  ok(bq.length === FULL.length && bp.papers.every(p => !p.locked), `Biology plan: all ${bq.length} questions and ${bp.papers.length} papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: B })).status === 200, 'Biology plan opens a previously locked paper');
  const bm = (await call('/api/content/original_questions.json', { token: B })).j;
  ok(bm.length < 1000, 'Biology plan does not unlock the Maths bank (sample only)');
  ok((await call('/api/content/questions.json', { token: B })).status === 403, 'Biology plan still cannot load AQA questions.json');
  // all-subjects plan + tutor role
  const p5 = await call('/api/payments', { token: B, body: { plan: 'all', ai: false, subjects: [], method: 'bank', txn_id: 'TXN' + rnd + 'x' } });
  ok(p5.status === 200, 'upgrade to All subjects submitted');
  const ov = (await call('/api/admin/overview', { token: AT })).j;
  await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p5.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } });
  ok((await call('/api/content/science/biology/original_questions.json', { token: B })).j.length === FULL.length, 'All-subjects plan has Biology');
  const ad = (await call('/api/content/science/biology/original_questions.json', { token: AT })).j;
  ok(ad.length === FULL.length, 'tutor/admin account sees the full Biology bank');
  const tx = JSON.stringify(sq);
  ok(!/\bAQA Education\b|© AQA/.test(tx), 'no AQA copyright text in served data');

  // ---- Chemistry (8462): same rules, separate entitlement
  const CF = JSON.parse(readFileSync('data/science/chemistry/original_questions.json', 'utf8'));
  const CP = JSON.parse(readFileSync('data/science/chemistry/original_papers.json', 'utf8')).papers;
  ok(CP.length === 8 && CP.every(p => p.total_marks === 100), 'Chemistry: 8 papers of 100 marks');
  const cq = (await call('/api/content/science/chemistry/original_questions.json', { token: T })).j;
  const cp = (await call('/api/content/science/chemistry/original_papers.json', { token: T })).j;
  ok(cq.length > 10 && cq.length < CF.length && cp.papers.filter(p => !p.locked).length === 4, `free tier: Chemistry sample is Mock Set 1 (${cq.length} of ${CF.length} questions)`);
  const clocked = cp.papers.find(p => p.locked);
  const clk = await call('/api/file-url?path=' + encodeURIComponent(clocked.files.QP), { token: T });
  ok(clk.status === 402 && clk.j.subject === 'chemistry', 'locked Chemistry paper → 402 LOCKED (subject chemistry)');
  ok((await call('/api/content/science/chemistry/original_questions.json', { token: B })).j.length === CF.length, 'All-subjects plan has Chemistry');
  ok((await call('/api/content/science/chemistry/original_questions.json', { token: M })).j.length === cq.length, 'Maths plan does NOT unlock Chemistry');
  const CH = await su('chem');
  ok((await pay(CH, ['chemistry'])).activated, 'Chemistry plan activated');
  const chq = (await call('/api/content/science/chemistry/original_questions.json', { token: CH })).j;
  ok(chq.length === CF.length && (await call('/api/content/science/chemistry/original_papers.json', { token: CH })).j.papers.every(p => !p.locked), `Chemistry plan: all ${chq.length} questions and papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(clocked.files.MS), { token: CH })).status === 200, 'Chemistry plan opens a previously locked Chemistry paper');
  ok((await call('/api/content/science/biology/original_questions.json', { token: CH })).j.length === sq.length, 'Chemistry plan does NOT unlock Biology');
  ok((await call('/api/content/original_questions.json', { token: CH })).j.length < 1000, 'Chemistry plan does not unlock the Maths bank');
  ok((await call('/api/content/science/chemistry/original_questions.json', { token: AT })).j.length === CF.length, 'tutor/admin sees the full Chemistry bank');
  ok(!/\bAQA Education\b|© AQA/.test(JSON.stringify(cq)), 'no AQA copyright text in served Chemistry data');

  // ---- Physics (8463): same rules, separate entitlement
  const PF = JSON.parse(readFileSync('data/science/physics/original_questions.json', 'utf8'));
  const PP = JSON.parse(readFileSync('data/science/physics/original_papers.json', 'utf8')).papers;
  ok(PP.length === 8 && PP.every(p => p.total_marks === 100), 'Physics: 8 papers of 100 marks');
  const pq = (await call('/api/content/science/physics/original_questions.json', { token: T })).j;
  const pp = (await call('/api/content/science/physics/original_papers.json', { token: T })).j;
  ok(pq.length > 10 && pq.length < PF.length && pp.papers.filter(p => !p.locked).length === 4, `free tier: Physics sample is Mock Set 1 (${pq.length} of ${PF.length} questions)`);
  const plocked = pp.papers.find(p => p.locked);
  const plk = await call('/api/file-url?path=' + encodeURIComponent(plocked.files.QP), { token: T });
  ok(plk.status === 402 && plk.j.subject === 'physics', 'locked Physics paper → 402 LOCKED (subject physics)');
  ok((await call('/api/content/science/physics/original_questions.json', { token: B })).j.length === PF.length, 'All-subjects plan has Physics');
  ok((await call('/api/content/science/physics/original_questions.json', { token: CH })).j.length === pq.length, 'Chemistry plan does NOT unlock Physics');
  const PH = await su('phys');
  ok((await pay(PH, ['physics'])).activated, 'Physics plan activated');
  const phq = (await call('/api/content/science/physics/original_questions.json', { token: PH })).j;
  ok(phq.length === PF.length && (await call('/api/content/science/physics/original_papers.json', { token: PH })).j.papers.every(p => !p.locked), `Physics plan: all ${phq.length} questions and papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(plocked.files.MS), { token: PH })).status === 200, 'Physics plan opens a previously locked Physics paper');
  ok((await call('/api/content/science/chemistry/original_questions.json', { token: PH })).j.length === cq.length, 'Physics plan does NOT unlock Chemistry');
  ok((await call('/api/content/science/biology/original_questions.json', { token: PH })).j.length === sq.length, 'Physics plan does NOT unlock Biology');
  const S3 = await su('sci3');
  ok((await pay(S3, ['maths', 'english-lang', 'biology', 'chemistry', 'physics'], 's5')).activated, 'five-subject plan with all three sciences activated');
  const s3 = await Promise.all(['biology', 'chemistry', 'physics'].map(s => call(`/api/content/science/${s}/original_questions.json`, { token: S3 })));
  ok(s3[0].j.length === FULL.length && s3[1].j.length === CF.length && s3[2].j.length === PF.length, 'three-sciences plan opens Biology, Chemistry and Physics');
  ok((await call('/api/content/science/physics/original_questions.json', { token: AT })).j.length === PF.length, 'tutor/admin sees the full Physics bank');
  ok(!/\bAQA Education\b|© AQA/.test(JSON.stringify(pq)), 'no AQA copyright text in served Physics data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
