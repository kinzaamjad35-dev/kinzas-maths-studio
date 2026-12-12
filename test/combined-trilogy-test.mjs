// Combined Science: Trilogy (8464) bank — API test (🔬 Sciences group): catalogue, free sample (the three Foundation Paper 1s), locks, plan entitlement,
// tutor access, 12 papers × 70 marks, tier rules, Trilogy-only content and no leakage. No browser. Never prints codes/passwords/keys.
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
const S = 'combined-trilogy';
const CQ = `/api/content/science/${S}/original_questions.json`, CP = `/api/content/science/${S}/original_papers.json`;
const BQ = '/api/content/science/biology/original_questions.json', PQ = '/api/content/science/physics/original_questions.json';
const FREE = ['ctri-s01-b1f', 'ctri-s01-c1f', 'ctri-s01-p1f'];
try {
  const FULL = JSON.parse(readFileSync(`data/science/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/science/${S}/original_papers.json`, 'utf8')).papers;
  const BFULL = JSON.parse(readFileSync('data/science/biology/original_questions.json', 'utf8'));
  const BPAP = JSON.parse(readFileSync('data/science/biology/original_papers.json', 'utf8')).papers;
  const bset1 = new Set(BPAP.filter(p => p.set === 1).map(p => p.id)), BS1 = BFULL.filter(q => bset1.has(q.paper)).length;
  ok(PAPERS.length === 12 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 840 && PAPERS.every(p => p.total_marks === 70) && FULL.length === 84, 'Trilogy bank: 12 papers × 70 marks (840), 84 questions');
  ok(['Biology', 'Chemistry', 'Physics'].every(sc => ['1', '2'].every(n => ['Foundation', 'Higher'].every(t => PAPERS.filter(p => p.paper === `${sc} ${n}` && p.tier === t).length === 1))), 'six papers (Biology, Chemistry, Physics × Paper 1 and 2), each in Foundation and Higher');
  ok(PAPERS.every(p => p.series === 'Original Mock Set 1' && p.mock_set === 1), 'all twelve papers belong to Original Mock Set 1');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8464' && ss.name === 'Combined Science: Trilogy', 'catalogue: Combined Science: Trilogy (8464) is available');
  ok(['biology', 'chemistry', 'physics', 'art-design', 'drama', 'media-studies', 'food-nutrition', 'physical-education', 'design-technology', 'statistics', 'citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  const syn = cat.subjects.find(s => s.id === 'combined-synergy'); ok(!syn || syn.available === false, 'catalogue: Synergy (8465) still coming soon');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `ctri-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Trilogy content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const freeQ = FULL.filter(q => FREE.includes(q.paper));
  ok(sq.length === freeQ.length && freeQ.length === 21 && sq.every(q => FREE.includes(q.paper)), `free tier: Trilogy sample is the three Foundation Paper 1s (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).map(p => p.id).sort().join() === FREE.join() && sp.papers.filter(p => p.locked).length === 9, 'free tier: Biology 1F, Chemistry 1F and Physics 1F open; the other 9 papers locked');
  ok(sp.tiered === true && sp.group === 'science' && sp.spec_code === '8464' && Object.keys(sp.units).length === 24 && /4- and 6-mark/.test(sp.ext_label), 'papers file: tiered Trilogy bank in the science group, 24 topics, extended-response filter');
  ok(sp.papers.every(p => p.time === '1 hour 15 minutes' && p.questions === 7 && p.calculator === true && /^(Biology|Chemistry|Physics) Paper [12]$/.test(p.paper_name)), 'every paper: 1 hour 15 minutes, 7 questions, calculator, readable paper name');
  const fp = sp.papers.find(p => p.id === 'ctri-s01-p1f'), locked = sp.papers.find(p => p.id === 'ctri-s01-p2h');
  ok((await call('/api/file-url?path=' + encodeURIComponent(fp.files.QP), { token: T })).status === 200, 'free Physics Paper 1F opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(fp.files.MS), { token: T })).status === 200, 'free Physics Paper 1F mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S, 'locked Physics Paper 2H → 402 LOCKED (subject combined-trilogy)');
  const lockedMS = await call('/api/file-url?path=' + encodeURIComponent(sp.papers.find(p => p.id === 'ctri-s01-b2f').files.MS), { token: T });
  ok(lockedMS.status === 402, 'locked Biology Paper 2F mark scheme refused');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked question image refused');
  ok((await call(`/api/content/arts/${S}/original_papers.json`, { token: T })).status === 404, 'Trilogy bank is not served under another group');
  ok((await call(`/api/file-url?path=science/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const C = await su('ctri');
  ok((await pay(C, [S])).activated, 'Combined Science: Trilogy plan activated');
  const cq = (await call(CQ, { token: C })).j, cp = (await call(CP, { token: C })).j;
  ok(cq.length === FULL.length && cp.papers.length === 12 && cp.papers.every(p => !p.locked), `Trilogy plan: all ${cq.length} questions and 12 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: C })).status === 200, 'Trilogy plan opens a previously locked mark scheme');
  ok((await call(BQ, { token: C })).j.length === BS1 && (await call(PQ, { token: C })).j.length < JSON.parse(readFileSync('data/science/physics/original_questions.json', 'utf8')).length, 'Trilogy plan does NOT unlock separate Biology or Physics');
  const B = await su('bio');
  await pay(B, ['biology']);
  ok((await call(CQ, { token: B })).j.length === freeQ.length && (await call(BQ, { token: B })).j.length === BFULL.length, 'Biology plan does NOT unlock Trilogy');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Trilogy');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Trilogy bank');
  for (const p of cp.papers) {
    const qs = cq.filter(q => q.paper === p.id);
    ok(qs.length === 7 && qs.reduce((a, q) => a + q.marks, 0) === 70 && qs.every(q => q.marks === 10 && q.tier === p.tier && q.science === p.science), `${p.id}: seven 10-mark ${p.science} questions = 70 marks`);
    const parts = qs.flatMap(q => q.parts);
    if (p.tier === 'Foundation') ok(qs.every(q => !q.higher_only) && parts.every(x => !x.ht), `${p.id}: no Higher-tier-only content on Foundation`);
    else ok(qs.slice(0, 3).every(q => q.common) && qs.slice(3).every(q => !q.common) && parts.some(x => x.ht), `${p.id}: 3 common questions then 4 Higher-paper-only questions, with Higher-tier content`);
    ok(qs.every(q => q.units.every(u => p.units.includes(u))), `${p.id}: every question is on a topic of this paper`);
  }
  for (const code of ['b1', 'b2', 'c1', 'c2', 'p1', 'p2']) {
    const f = cq.filter(q => q.paper === `ctri-s01-${code}f` && q.common), h = cq.filter(q => q.paper === `ctri-s01-${code}h` && q.common);
    ok(f.length === 3 && f.map(q => q.family).join() === h.map(q => q.family).join() && f.every((q, i) => q.parts.length === h[i].parts.length), `${code.toUpperCase()}: the 3 common questions are shared by Foundation and Higher`);
  }
  ok(cq.every(q => q.hint && q.mistakes.length >= 2 && q.solution.length >= 1 && q.images.length >= 1 && q.parts.every(x => x.markscheme && x.markscheme.length)), 'every question: hint, common mistakes, worked solution, images and a mark scheme for every part');
  const parts = cq.flatMap(q => q.parts);
  ok(parts.length === 420 && cq.filter(q => q.has_extended).length >= 12, `420 parts; ${cq.filter(q => q.has_extended).length} questions with an extended response`);
  ok(parts.filter(x => x.levels && x.levels.length).every(x => x.indicative.length >= 3 && x.model_answer.length >= 1), 'every levels-marked part has indicative content and a model answer');
  const txt = JSON.stringify(cq);
  ok(['magnification', 'osmosis', 'pacemaker', 'quadrat', 'glucagon', 'Punnett', 'isotopes', 'dot-and-cross', 'electrolysis', 'cryolite', 'chromatography', 'equilibrium', 'specific heat capacity', 'half-life', 'potential difference', 'velocity–time', 'Fleming', 'momentum', 'wavelength'].every(k => txt.toLowerCase().includes(k.toLowerCase())), 'key Trilogy content present across Biology, Chemistry and Physics');
  ok(!/titration|burette|percentage yield|atom economy|nanoparticle|fission|nuclear fusion|\bmoments?\b|static electricity|\blens(es)?\b|black body|transformer|plant hormones?|auxin|\bkidneys?\b|\bcloning\b|polymerisation|\besters?\b|homologous series of alcohols|carboxylic|fuel cells?|\bcorrosion\b|\balloys?\b/i.test(txt), 'no Separate-Science-only content (titration, yield, atom economy, nanoparticles, fission/fusion, moments, lenses, static, transformers, kidneys, plant hormones, cloning, polymers, alloys…)');
  ok(!/\bAQA Education\b|© AQA|8464\/[BCP]\/[12][FH]|AIza|sk-[A-Za-z0-9]{20}|xai-[A-Za-z0-9]{10}|\$|<image|base64/.test(JSON.stringify([cq, cp]).replace(/data:image[^"]*/g, '')), 'no AQA copyright text, real paper codes, embedded images, dollar signs or keys in served Trilogy data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
