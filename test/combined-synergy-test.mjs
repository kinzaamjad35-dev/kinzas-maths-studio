// Combined Science: Synergy (8465) bank — API test (🔬 Sciences group): catalogue, free sample (Paper 1F and Paper 3F), locks, plan entitlement,
// tutor access, 8 papers × 100 marks, tier rules, Synergy-only content and no leakage. No browser. Never prints codes/passwords/keys.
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
const S = 'combined-synergy';
const CQ = `/api/content/science/${S}/original_questions.json`, CP = `/api/content/science/${S}/original_papers.json`;
const TQ = '/api/content/science/combined-trilogy/original_questions.json', BQ = '/api/content/science/biology/original_questions.json';
const FREE = ['csyn-s01-l1f', 'csyn-s01-p3f'];
try {
  const FULL = JSON.parse(readFileSync(`data/science/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/science/${S}/original_papers.json`, 'utf8')).papers;
  const TFULL = JSON.parse(readFileSync('data/science/combined-trilogy/original_questions.json', 'utf8'));
  const TPAP = JSON.parse(readFileSync('data/science/combined-trilogy/original_papers.json', 'utf8')).papers;
  const tset1 = new Set(TPAP.filter(p => p.set === 1).map(p => p.id)), TS1 = TFULL.filter(q => tset1.has(q.paper)).length;
  ok(PAPERS.length === 8 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 800 && PAPERS.every(p => p.total_marks === 100) && FULL.length === 56, 'Synergy bank: 8 papers × 100 marks (800), 56 questions');
  ok(['1', '2', '3', '4'].every(n => ['Foundation', 'Higher'].every(t => PAPERS.filter(p => p.paper === n && p.tier === t).length === 1)), 'four papers (Papers 1–4), each in Foundation and Higher');
  ok(PAPERS.every(p => p.science === (['1', '2'].includes(p.paper) ? 'Life and environmental sciences' : 'Physical sciences')), 'Papers 1–2 Life and environmental sciences; Papers 3–4 Physical sciences');
  ok(PAPERS.every(p => p.series === 'Original Mock Set 1' && p.mock_set === 1), 'all eight papers belong to Original Mock Set 1');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8465' && ss.name === 'Combined Science: Synergy', 'catalogue: Combined Science: Synergy (8465) is available');
  ok(['combined-trilogy', 'biology', 'chemistry', 'physics', 'art-design', 'drama', 'media-studies', 'food-nutrition', 'physical-education', 'design-technology', 'statistics', 'citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `csyn-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Synergy content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const freeQ = FULL.filter(q => FREE.includes(q.paper));
  ok(sq.length === freeQ.length && freeQ.length === 14 && sq.every(q => FREE.includes(q.paper)), `free tier: Synergy sample is Paper 1F and Paper 3F (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).map(p => p.id).sort().join() === FREE.join() && sp.papers.filter(p => p.locked).length === 6, 'free tier: Paper 1F and Paper 3F open; the other 6 papers locked');
  ok(sp.tiered === true && sp.group === 'science' && sp.spec_code === '8465' && Object.keys(sp.units).length === 8 && /4- and 6-mark/.test(sp.ext_label) && /Paper 1F/.test(sp.free_note) && /Paper 3F/.test(sp.free_note), 'papers file: tiered Synergy bank in the science group, 8 topics, extended-response filter, free note');
  ok(sp.papers.every(p => p.time === '1 hour 45 minutes' && p.questions === 7 && p.calculator === true && /^Paper [1-4]: (Life and environmental sciences|Physical sciences)$/.test(p.paper_name)), 'every paper: 1 hour 45 minutes, 7 questions, calculator, readable paper name');
  const fp = sp.papers.find(p => p.id === 'csyn-s01-p3f'), locked = sp.papers.find(p => p.id === 'csyn-s01-p4h');
  ok((await call('/api/file-url?path=' + encodeURIComponent(fp.files.QP), { token: T })).status === 200, 'free Paper 3F opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sp.papers.find(p => p.id === 'csyn-s01-l1f').files.MS), { token: T })).status === 200, 'free Paper 1F mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S, 'locked Paper 4H → 402 LOCKED (subject combined-synergy)');
  const lockedMS = await call('/api/file-url?path=' + encodeURIComponent(sp.papers.find(p => p.id === 'csyn-s01-l2f').files.MS), { token: T });
  ok(lockedMS.status === 402, 'locked Paper 2F mark scheme refused');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked question image refused');
  ok((await call(`/api/content/arts/${S}/original_papers.json`, { token: T })).status === 404, 'Synergy bank is not served under another group');
  ok((await call(`/api/file-url?path=science/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const C = await su('csyn');
  ok((await pay(C, [S])).activated, 'Combined Science: Synergy plan activated');
  const cq = (await call(CQ, { token: C })).j, cp = (await call(CP, { token: C })).j;
  ok(cq.length === FULL.length && cp.papers.length === 8 && cp.papers.every(p => !p.locked), `Synergy plan: all ${cq.length} questions and 8 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: C })).status === 200, 'Synergy plan opens a previously locked mark scheme');
  ok((await call(TQ, { token: C })).j.length === TS1, 'Synergy plan does NOT unlock Combined Science: Trilogy');
  const Tr = await su('tri');
  await pay(Tr, ['combined-trilogy']);
  ok((await call(CQ, { token: Tr })).j.length === freeQ.length && (await call(TQ, { token: Tr })).j.length === TFULL.length, 'Trilogy plan does NOT unlock Synergy');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Synergy');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Synergy bank');
  for (const p of cp.papers) {
    const qs = cq.filter(q => q.paper === p.id);
    ok(qs.length === 7 && qs.reduce((a, q) => a + q.marks, 0) === 100 && qs.every(q => q.marks >= 14 && q.marks <= 15 && q.tier === p.tier && q.science === p.science), `${p.id}: seven 14–15-mark ${p.science} questions = 100 marks`);
    const parts = qs.flatMap(q => q.parts);
    if (p.tier === 'Foundation') ok(qs.slice(0, 3).every(q => !q.common) && qs.slice(3).every(q => q.common) && qs.every(q => !q.higher_only) && parts.every(x => !x.ht), `${p.id}: 3 Foundation-only then 4 common questions, no Higher-tier-only content`);
    else ok(qs.slice(0, 4).every(q => q.common) && qs.slice(4).every(q => !q.common), `${p.id}: 4 common questions then 3 Higher-paper-only questions`);
    ok(qs.every(q => q.units.every(u => p.units.includes(u))) && p.units.join() === (['1', '2'].includes(p.paper) ? '4.1,4.2,4.3,4.4' : '4.5,4.6,4.7,4.8'), `${p.id}: every question is on a topic of this paper`);
  }
  ok(['1', '3', '4'].some(n => cp.papers.find(p => p.paper === n && p.tier === 'Higher')) && cq.filter(q => q.tier === 'Higher').some(q => q.parts.some(x => x.ht)), 'Higher papers include Higher-tier-only parts');
  for (const code of ['l1', 'l2', 'p3', 'p4']) {
    const f = cq.filter(q => q.paper === `csyn-s01-${code}f` && q.common), h = cq.filter(q => q.paper === `csyn-s01-${code}h` && q.common);
    ok(f.length === 4 && f.map(q => q.family).join() === h.map(q => q.family).join() && f.every((q, i) => q.parts.length === h[i].parts.length), `${code.toUpperCase()}: the 4 common questions are shared by Foundation and Higher`);
  }
  ok(cq.every(q => q.hint && q.mistakes.length >= 2 && q.solution.length >= 1 && q.images.length >= 1 && q.parts.every(x => x.markscheme && x.markscheme.length)), 'every question: hint, common mistakes, worked solution, images and a mark scheme for every part');
  const parts = cq.flatMap(q => q.parts);
  ok(parts.length === 440 && cp.papers.every(p => cq.some(q => q.paper === p.id && q.has_extended)), `440 parts; every paper has an extended response (${cq.filter(q => q.has_extended).length} questions)`);
  ok(parts.filter(x => x.levels && x.levels.length).every(x => x.indicative.length >= 5 && x.model_answer.length >= 2), 'every levels-marked part has indicative content and a model answer');
  const txt = JSON.stringify(cq);
  ok(['magnification', 'osmosis', 'quadrat', 'transect', 'potometer', 'glucagon', 'Punnett', 'vaccination', 'half-life', 'greenhouse', 'methane', 'electrolysis', 'fractional distillation', 'equilibrium', 'potential difference', 'acceleration', 'Fleming', 'spring constant', 'wavelength', 'refraction', 'National Grid'].every(k => txt.toLowerCase().includes(k.toLowerCase())), 'key Synergy content present across Life and Physical sciences');
  ok(!/monoclonal|culturing|\bbrain\b|\bretina|\bkidneys?\b|double helix|\bcloning\b|transition metal|nanoparticle|titration|burette|percentage yield|atom economy|fuel cells?|\balkenes?\b|carboxylic|polymer|flame test|\bHaber\b|static electricity|fission|nuclear fusion|\bmoments?\b|\bgears?\b|upthrust|\blens(es)?\b|black body|transformer|\bplanets?\b|\borbits?\b|Big Bang/i.test(txt), 'no content outside Synergy (antibodies, culturing, brain/kidneys, cloning, transition metals, nanoparticles, titrations, yield, fuel cells, alkenes, polymers, ion tests, Haber, static, fission/fusion, moments, lenses, transformers, space)');
  ok(!/\bAQA Education\b|© AQA|8465\/[1-4][FH]|AIza|sk-[A-Za-z0-9]{20}|xai-[A-Za-z0-9]{10}|\$|<image|base64/.test(JSON.stringify([cq, cp]).replace(/data:image[^"]*/g, '')), 'no AQA copyright text, real paper codes, embedded images, dollar signs or keys in served Synergy data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
