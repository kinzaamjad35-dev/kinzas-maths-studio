// Art and Design (8201) bank — API test (🎭 Arts & Media group): catalogue, free sample, locks, plan entitlement, tutor access, untiered 96-mark practice
// Externally set assignments (four 24-mark AO1–AO4 tasks), seven original starting points as the source, six-band grids and illustrative model responses as served. No browser.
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
const S = 'art-design';
const CQ = `/api/content/arts/${S}/original_questions.json`, CP = `/api/content/arts/${S}/original_papers.json`;
const MQ = '/api/content/arts/media-studies/original_questions.json', DQ = '/api/content/arts/drama/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync(`data/arts/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/arts/${S}/original_papers.json`, 'utf8')).papers;
  const MFULL = JSON.parse(readFileSync('data/arts/media-studies/original_questions.json', 'utf8'));
  const DFULL = JSON.parse(readFileSync('data/arts/drama/original_questions.json', 'utf8'));
  ok(PAPERS.length === 3 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 288 && PAPERS.every(p => p.total_marks === 96) && FULL.length === 12, 'Art and Design bank: 3 assignments × 96 marks (288), 12 tasks');
  ok(PAPERS.map(p => p.set + '-' + p.paper).join() === '1-1,2-1,3-1', 'three Original Mock Sets, each one Component 2 practice assignment');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8201' && ss.name === 'Art and Design', 'catalogue: Art and Design (8201) is available');
  ok(['drama', 'media-studies', 'food-nutrition', 'physical-education', 'design-technology', 'statistics', 'citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `art-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Art and Design content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 4 && sq.every(q => q.set === 1), `free tier: Art and Design sample is Mock Set 1 (${sq.length} of ${FULL.length} tasks)`);
  ok(sp.papers.filter(p => !p.locked).length === 1 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 assignment open, Sets 2–3 (2 assignments) locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'arts' && sp.spec_code === '8201' && sp.unit_label === 'Topic' && /24-mark AO1–AO4/.test(sp.ext_label), 'papers file: untiered Art and Design bank in the arts group, browsed by topic, with a 24-mark AO1–AO4 filter');
  ok(Object.keys(sp.units).length === 16, 'sixteen topic areas listed (critical study, ideas, media, recording, colour, tone, perspective, textiles, graphics, 3D, photography, planning)');
  ok(sp.papers.every(p => p.time === 'Preparatory period + 10 hours supervised time' && p.spag === 0 && p.tier === 'Untiered' && p.calculator === false && p.sections.map(s => s.marks).join() === '24,24,24,24' && p.sections.every(s => s.choose === 'all')), 'every assignment: preparatory period + 10 hours, untiered, no SPaG, four 24-mark sections');
  ok(sp.papers.every(p => /AO1 Develop/.test(p.sections[0].name) && /AO2 Refine/.test(p.sections[1].name) && /AO3 Record/.test(p.sections[2].name) && /AO4 Present/.test(p.sections[3].name) && /Externally set assignment/.test(p.component)), 'section names: AO1 Develop / AO2 Refine / AO3 Record / AO4 Present; component: Externally set assignment');
  ok(sp.papers.every(p => p.areas.length >= 2), 'every assignment spans at least two Art, craft and design title areas');
  const s1p = sp.papers.find(p => !p.locked);
  ok(s1p.sources && s1p.sources.length === 1 && s1p.sources[0].key === 'SP' && s1p.sources[0].lines.length === 7 && /seven starting points/.test(s1p.sources[0].title) && /Corners of the City/.test(s1p.sources[0].lines.join(' ')), 'free assignment: seven original starting points served as source SP');
  const locked = sp.papers.find(p => p.locked);
  ok((await call('/api/file-url?path=' + encodeURIComponent(s1p.files.QP), { token: T })).status === 200, 'free Art and Design assignment opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(s1p.files.MS), { token: T })).status === 200, 'free Art and Design mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free task image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S && /Art and Design/.test(lk.j.error), 'locked Art and Design assignment → 402 LOCKED (subject art-design)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked task image refused');
  ok((await call(`/api/content/practical/${S}/original_papers.json`, { token: T })).status === 404, 'Art and Design bank is not served under another group');
  ok((await call(`/api/file-url?path=arts/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const A = await su('art');
  ok((await pay(A, [S])).activated, 'Art and Design plan activated');
  const aq = (await call(CQ, { token: A })).j, ap = (await call(CP, { token: A })).j;
  ok(aq.length === FULL.length && ap.papers.every(p => !p.locked), `Art and Design plan: all ${aq.length} tasks and 3 assignments open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: A })).status === 200, 'Art and Design plan opens a previously locked mark scheme');
  ok((await call(DQ, { token: A })).j.length === DFULL.filter(q => q.set === 1).length && (await call(MQ, { token: A })).j.length === MFULL.filter(q => q.set === 1).length, 'Art and Design plan does NOT unlock Drama or Media Studies');
  const D = await su('drama');
  await pay(D, ['drama']);
  ok((await call(CQ, { token: D })).j.length === set1.length && (await call(DQ, { token: D })).j.length === DFULL.length, 'Drama plan does NOT unlock Art and Design');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Art and Design');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Art and Design bank');
  for (const p of ap.papers) {
    const qs = aq.filter(q => q.paper === p.id);
    ok(qs.length === 4 && qs.length === p.questions && qs.reduce((a, q) => a + q.marks, 0) === 96 && qs.every(q => q.marks === 24 && q.parts.length === 1), `${p.id}: four 24-mark tasks = 96 marks`);
    ok(qs.map(q => q.section).join() === 'A,B,C,D' && qs.map(q => Object.keys(q.parts[0].aos).join()).join() === 'AO1,AO2,AO3,AO4' && qs.map(q => q.focus).join() === 'AO1,AO2,AO3,AO4', `${p.id}: sections A–D assess AO1, AO2, AO3 and AO4 in turn`);
    ok(qs.every(q => q.sources.join() === 'SP') && p.sources[0].lines.length === 7, `${p.id}: every task uses the seven starting points`);
  }
  ok(new Set(ap.papers.flatMap(p => p.sources[0].lines.map(l => l.split(' – ')[0].replace(/^\d+\. /, '')))).size === 21, 'starting points: 21 distinct titles across the three sets');
  const ev = aq.map(q => q.parts[0]);
  const bands = x => x.levels.map(l => l.min + '-' + l.max).sort((a, b) => parseInt(a) - parseInt(b)).join();
  ok(ev.every(x => bands(x) === '1-4,5-8,9-12,13-16,17-20,21-24' && x.levels.map(l => l.title).join() === 'Exceptional,Highly developed,Consistent,Moderate,Some,Minimal'), 'six-band grid (1–4 … 21–24, Minimal to Exceptional) on every task');
  ok(ev.every(x => /just.*adequately.*clearly.*convincingly/.test(x.ms_note)), 'within-band guidance: just / adequately / clearly / convincingly');
  ok(ev.every(x => x.illustrative === true && /Illustrative example/.test(x.model_answer[0]) && x.model_answer.length >= 5 && x.indicative.length >= 5), 'every task: indicative content and a labelled illustrative Grade 8–9 response');
  const wc = x => x.model_answer.slice(1).join(' ').split(/\s+/).length;
  ok(ev.every(x => wc(x) >= 350), 'illustrative responses: at least 350 words each');
  ok(aq.every(q => q.hint && q.mistakes.length >= 3 && q.solution.length === 1 && q.images.length >= 1 && q.areas.length >= 1), 'every task: hint, mistakes, figure notes, images and title areas');
  ok(ev.filter(x => x.verify && x.verify.length).length === 12 && ev.reduce((a, x) => a + x.verify.length, 0) === 14, 'every figure (14) carries its independent geometry check');
  const txt = JSON.stringify(aq);
  ok(['rule of thirds', 'complementary', 'triadic', 'analogous', 'tonal scale', 'chiaroscuro', 'one-point perspective', 'two-point perspective', 'golden rectangle', 'half-drop', 'relief', 'sgraffito', 'bisque', 'third-angle', 'depth of field', 'f/2.8', 'Corners of the City', 'Light Through Dark', 'Vessels'].every(k => txt.toLowerCase().includes(k.toLowerCase())), 'key content present (composition, colour, tone, perspective, print, ceramics, projection, photography, journeys)');
  ok(!/\bAQA Education\b|© AQA|8201\/[CW]|AIza|sk-[A-Za-z0-9]{20}|\$|<image|base64/.test(JSON.stringify([aq, ap]).replace(/data:image[^"]*/g, '')), 'no AQA copyright text, paper codes, embedded artwork, dollar signs or keys in served Art and Design data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
