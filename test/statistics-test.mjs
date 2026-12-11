// Statistics (8382) bank — API test (📊 Statistics group): catalogue, free sample, locks, plan entitlement, tutor access, tiered paper structure as served. No browser.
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
const S = 'statistics';
const CQ = `/api/content/statistics/${S}/original_questions.json`, CP = `/api/content/statistics/${S}/original_papers.json`;
const CIT = '/api/content/social/citizenship/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync(`data/statistics/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/statistics/${S}/original_papers.json`, 'utf8')).papers;
  const CITQ = JSON.parse(readFileSync('data/social/citizenship/original_questions.json', 'utf8'));
  ok(PAPERS.length === 8 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 640 && PAPERS.every(p => p.total_marks === 80) && FULL.length === 124, 'Statistics bank: 8 papers × 80 marks (640), 124 questions');
  ok(new Set(PAPERS.map(p => p.set + p.paper + p.tier)).size === 8, 'two Original Mock Sets, each with Paper 1 and Paper 2 at Foundation and Higher');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8382' && ss.name === 'Statistics', 'catalogue: Statistics (8382) is available');
  ok(['citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `stat-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Statistics content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 61 && sq.every(q => q.set === 1), `free tier: Statistics sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 4 && sp.papers.filter(p => p.locked).length === 4, 'free tier: Set 1 papers (4) open, Set 2 (4) locked');
  ok(sp.tiered === undefined && sp.layout === undefined && sp.group === 'statistics' && sp.spec_code === '8382' && sp.mark_codes === true && sp.ext_key === 'has_stretch', 'papers file: tiered Statistics bank in its own group, with M/A/B mark codes and a stretch filter');
  ok(Object.keys(sp.units).length === 9, 'nine topic areas listed (S1–S9)');
  ok(sp.papers.every(p => p.time === '1 hour 45 minutes' && p.spag === 0 && p.calculator === true), 'every paper: 1 hour 45 minutes, calculator allowed, no SPaG');
  const free1 = sp.papers.find(p => !p.locked), locked = sp.papers.find(p => p.locked);
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free Statistics question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.MS), { token: T })).status === 200, 'free Statistics mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S && /Statistics/.test(lk.j.error), 'locked Statistics paper → 402 LOCKED (subject statistics)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Statistics question image refused');
  ok((await call(`/api/content/social/${S}/original_papers.json`, { token: T })).status === 404, 'Statistics bank is not served under another group');
  ok((await call(`/api/file-url?path=statistics/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const P = await su('stat');
  ok((await pay(P, [S])).activated, 'Statistics plan activated');
  const pq = (await call(CQ, { token: P })).j, pp = (await call(CP, { token: P })).j;
  ok(pq.length === FULL.length && pp.papers.every(p => !p.locked), `Statistics plan: all ${pq.length} questions and 8 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: P })).status === 200, 'Statistics plan opens a previously locked mark scheme');
  ok((await call(CIT, { token: P })).j.length === CITQ.filter(q => q.set === 1).length, 'Statistics plan does NOT unlock Citizenship');
  const Y = await su('cit');
  await pay(Y, ['citizenship']);
  ok((await call(CQ, { token: Y })).j.length === set1.length && (await call(CIT, { token: Y })).j.length === CITQ.length, 'Citizenship plan does NOT unlock Statistics');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Statistics');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Statistics bank');
  for (const p of pp.papers) {
    const qs = pq.filter(q => q.paper === p.id), parts = qs.flatMap(q => q.parts), F = p.tier === 'Foundation';
    ok(qs.reduce((a, q) => a + q.marks, 0) === 80 && qs.length === p.questions, `${p.id}: exactly 80 marks over ${qs.length} questions`);
    ok(parts.every(x => F ? x.grade >= 1 && x.grade <= 5 : x.grade >= 4 && x.grade <= 9), `${p.id}: part grades within the ${p.tier} range`);
    ok(parts.every(x => x.markscheme.length && x.markscheme.every(m => /^[MAB]\d(dep|ft)?$/.test(m.mark)) && x.markscheme.reduce((a, m) => a + Number(m.mark.slice(1, 2)), 0) === x.marks), `${p.id}: M/A/B mark codes add up to every part's marks`);
    ok(F ? parts.every(x => !x.stretch) : parts.filter(x => x.stretch).length >= 2 && parts.filter(x => x.stretch).every(x => x.grade >= 8 && x.stretch_solution.length >= 3), `${p.id}: ${F ? 'no stretch parts on Foundation' : 'Grade 8–9 stretch solutions on Higher'}`);
    ok(qs.some(q => q.units.includes('S1')), `${p.id}: includes a statistical enquiry cycle question`);
  }
  const commons = {}; for (const q of pq) if (q.common) (commons[q.common] = commons[q.common] || []).push(q);
  ok(Object.keys(commons).length === 11 && Object.values(commons).every(v => v.length === 2 && new Set(v.map(q => q.tier)).size === 2 && JSON.stringify(v[0].parts) === JSON.stringify(v[1].parts)), '11 crossover questions identical on Foundation and Higher');
  ok(pq.every(q => q.hint && q.mistakes.length >= 2 && q.solution.length >= q.parts.length && q.images.length >= 1 && q.examiner), 'every question: hint, mistakes, worked solution, exam tip, images');
  ok(pq.filter(q => q.tier === 'Higher').some(q => /histogram/i.test(q.text)) && pq.some(q => /Spearman/.test(q.text)) && pq.some(q => /binomial/.test(q.text)) && pq.some(q => /Normally distributed/.test(q.text)) && pq.some(q => /control chart/.test(q.text)) && pq.some(q => /chain base/.test(q.text)) && pq.some(q => /standardised death rate/i.test(q.text)) && pq.some(q => /moving average/.test(q.text)), 'key Paper 2 topics present (histograms, Spearman, binomial, Normal, control charts, chain base, standardised rates, moving averages)');
  ok(!/\bAQA Education\b|© AQA|8382\/[12][FH]|AIza|sk-[A-Za-z0-9]{20}|\$/.test(JSON.stringify([pq, pp]).replace(/data:image[^"]*/g, '')), 'no AQA copyright text, paper codes, dollar signs or keys in served Statistics data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
