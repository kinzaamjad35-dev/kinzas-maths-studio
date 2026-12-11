// English Literature (8702) bank — API test: catalogue, free sample, locks (incl. extracts/poems), plan entitlement, tutor access, paper structure as served. No browser.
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
const LQ = '/api/content/english/english-lit/original_questions.json', LP = '/api/content/english/english-lit/original_papers.json';
const EQ = '/api/content/english/english-lang/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync('data/english/english-lit/original_questions.json', 'utf8'));
  const PAPERS = JSON.parse(readFileSync('data/english/english-lit/original_papers.json', 'utf8')).papers;
  const LANG = JSON.parse(readFileSync('data/english/english-lang/original_questions.json', 'utf8'));
  ok(PAPERS.length === 4 && PAPERS.map(p => p.total_marks).join() === '64,96,64,96' && FULL.length === 24, 'Literature bank: 4 papers (64 + 96 marks per set), 24 questions');
  const cat = (await call('/api/catalog')).j;
  const lit = cat.subjects.find(s => s.id === 'english-lit');
  ok(lit && lit.available === true && lit.spec === '8702', 'catalogue: English Literature (8702) is available');
  ok(['english-lang', 'biology', 'chemistry', 'physics', 'maths'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: English Language, Maths and the sciences still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `lit-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(LP)).status === 401, 'Literature content needs sign-in');
  const sq = (await call(LQ, { token: T })).j, sp = (await call(LP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 12 && sq.every(q => q.set === 1), `free tier: Literature sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 2 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 papers open, Set 2 locked');
  ok(sp.tiered === false && sp.group === 'english' && sp.spec_code === '8702' && sp.unit_label === 'Text', 'papers file: untiered English bank browsed by text');
  const free1 = sp.papers.find(p => !p.locked && p.paper === '1'), free2 = sp.papers.find(p => !p.locked && p.paper === '2'), locked = sp.papers.find(p => p.locked);
  ok(free1.sources.length === 4 && free1.sources.every(s => s.public_domain && s.lines.length >= 15), 'free Paper 1 includes its four public-domain extracts');
  ok(free2.sources.filter(s => s.original).length === 2 && free2.sources.filter(s => s.public_domain).length === 2 && free2.sources.every(s => s.numbered === false), 'free Paper 2: two anthology poems + two original unseen poems');
  ok(!locked.sources && !locked.source_images, 'locked paper does NOT leak its extracts or poems');
  ok((await call('/api/file-url?path=' + encodeURIComponent(free1.files.QP), { token: T })).status === 200, 'free Literature QP opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === 'english-lit' && /English Literature/.test(lk.j.error), 'locked Literature paper → 402 LOCKED (subject english-lit)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Literature question image refused');
  ok((await call('/api/content/science/english-lit/original_papers.json', { token: T })).status === 404, 'Literature bank is not served under the science group');
  ok((await call('/api/file-url?path=english/english-lit/pdfs/../../../codes.json', { token: T })).status === 400, 'file path traversal refused');
  // plans
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const L = await su('lit');
  ok((await pay(L, ['english-lit'])).activated, 'English Literature plan activated');
  const lq = (await call(LQ, { token: L })).j, lp = (await call(LP, { token: L })).j;
  ok(lq.length === FULL.length && lp.papers.every(p => !p.locked && p.sources.length === 4), `Literature plan: all ${lq.length} questions, papers and texts open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: L })).status === 200, 'Literature plan opens a previously locked mark scheme');
  ok((await call(EQ, { token: L })).j.length === LANG.filter(q => q.set === 1).length, 'Literature plan does NOT unlock English Language');
  const E = await su('lang');
  await pay(E, ['english-lang']);
  ok((await call(LQ, { token: E })).j.length === set1.length, 'English Language plan does NOT unlock English Literature');
  const S5 = await su('five');
  ok((await pay(S5, ['maths', 'english-lang', 'english-lit', 'biology', 'physics'], 's5')).activated, 'five-subject plan with both English subjects activated');
  const s5 = await Promise.all([LQ, EQ].map(u => call(u, { token: S5 })));
  ok(s5[0].j.length === FULL.length && s5[1].j.length === LANG.length, 'five-subject plan opens Literature and Language');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(LQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has English Literature');
  ok((await call(LQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Literature bank');
  // structure and quality as served
  for (const p of lp.papers) {
    const qs = lq.filter(q => q.paper === p.id);
    const secs = p.sections.map(s => s.marks).join();
    ok(secs === (p.paper === '1' ? '34,30' : '34,30,32') && p.sections.reduce((a, s) => a + s.marks, 0) === p.total_marks, `${p.id}: sections ${secs} add up to ${p.total_marks}`);
    ok(qs.filter(q => q.optional).every(q => q.marks === p.sections.find(s => s.name.includes('Section ' + q.section + ':')).marks), `${p.id}: every optional question is worth its section's marks`);
  }
  ok(lq.filter(q => q.section === 'A').every(q => q.aos.AO4 === 4 && q.parts[0].grids.some(g => g.ao === 'AO4' && g.marks === 4)), 'Section A questions carry AO4 (4 marks) with their own grid');
  ok(lq.filter(q => q.qlabel === '27.1').every(q => q.marks === 24) && lq.filter(q => q.qlabel === '27.2').every(q => q.marks === 8 && q.sources.length === 2), 'unseen poetry: 27.1 = 24 marks, 27.2 = 8 marks comparing both poems');
  ok(lq.filter(q => ['AIC', 'LOTF'].includes(q.units[0])).every(q => q.sources.length === 0), 'modern texts: closed-book prompts, no copyrighted text printed');
  ok(lq.every(q => q.qlabel && q.model.length >= 3 && q.hint && q.mistakes.length >= 3 && q.solution.length >= 4 && q.parts[0].indicative.length >= 5 && q.parts[0].grids.reduce((a, g) => a + g.marks, 0) === q.marks), 'every question: label, model essay, hint, steps, mistakes, indicative content, grids = marks');
  ok(!/\bAQA Education\b|© AQA/.test(JSON.stringify([lq, lp])), 'no AQA copyright text in served Literature data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
