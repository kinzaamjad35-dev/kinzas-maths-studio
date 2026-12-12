// Drama (8261) bank — API test (🎭 Arts & Media group): catalogue, free sample, locks, plan entitlement, tutor access, untiered 80-mark Component 1 papers
// with 4/44/32 sections (Section C: answer one of three), original play extract source, four-level AO3/AO4 levels and model answers as served. No browser.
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
const S = 'drama';
const CQ = `/api/content/arts/${S}/original_questions.json`, CP = `/api/content/arts/${S}/original_papers.json`;
const MQ = '/api/content/arts/media-studies/original_questions.json';
try {
  const FULL = JSON.parse(readFileSync(`data/arts/${S}/original_questions.json`, 'utf8'));
  const PAPERS = JSON.parse(readFileSync(`data/arts/${S}/original_papers.json`, 'utf8')).papers;
  const MFULL = JSON.parse(readFileSync('data/arts/media-studies/original_questions.json', 'utf8'));
  ok(PAPERS.length === 3 && PAPERS.reduce((a, p) => a + p.total_marks, 0) === 240 && PAPERS.every(p => p.total_marks === 80) && FULL.length === 15, 'Drama bank: 3 papers × 80 marks (240), 15 questions');
  ok(PAPERS.map(p => p.set + '-' + p.paper).join() === '1-1,2-1,3-1', 'three Original Mock Sets, each one Component 1 paper');
  const cat = (await call('/api/catalog')).j;
  const ss = cat.subjects.find(s => s.id === S);
  ok(ss && ss.available === true && ss.spec === '8261' && ss.name === 'Drama', 'catalogue: Drama (8261) is available');
  ok(['media-studies', 'food-nutrition', 'physical-education', 'design-technology', 'statistics', 'citizenship', 'psychology', 'sociology', 'religious-studies-a', 'history', 'geography', 'business', 'economics', 'english-lang', 'english-lit', 'biology', 'chemistry', 'physics', 'maths', 'computer-science'].every(s => cat.subjects.find(x => x.id === s).available === true), 'catalogue: every other subject still available');
  ok(['art-design'].every(s => { const x = cat.subjects.find(y => y.id === s); return !x || x.available !== true; }), 'catalogue: Art & Design not yet available');
  const pw = crypto.randomBytes(9).toString('hex');
  const su = async (n) => (await call('/api/auth/signup', { body: { email: `drama-${n}-${rnd}@demo.test`, password: pw, name: n } })).j.token;
  const T = await su('free');
  ok((await call(CP)).status === 401, 'Drama content needs sign-in');
  const sq = (await call(CQ, { token: T })).j, sp = (await call(CP, { token: T })).j;
  const set1 = FULL.filter(q => q.set === 1);
  ok(sq.length === set1.length && set1.length === 5 && sq.every(q => q.set === 1), `free tier: Drama sample is Mock Set 1 (${sq.length} of ${FULL.length} questions)`);
  ok(sp.papers.filter(p => !p.locked).length === 1 && sp.papers.filter(p => p.locked).length === 2, 'free tier: Set 1 paper open, Sets 2–3 (2 papers) locked');
  ok(sp.tiered === false && sp.layout === 'parts' && sp.group === 'arts' && sp.spec_code === '8261' && sp.unit_label === 'Topic' && /4-, 8-, 12-, 20- and 32-mark/.test(sp.ext_label), 'papers file: untiered, multi-part Drama bank in the arts group, browsed by topic, with a 4/8/12/20/32-mark filter');
  ok(Object.keys(sp.units).length === 16, 'sixteen topic areas listed (staging, positions, roles, context, performance and design skills, live theatre)');
  ok(sp.papers.every(p => p.time === '1 hour 45 minutes' && p.spag === 0 && p.tier === 'Untiered' && p.calculator === false && p.sections.map(s => s.marks).join() === '4,44,32' && p.sections.map(s => s.choose).join() === 'all,all,one'), 'every paper: 1 hour 45 minutes, untiered, no SPaG, sections A 4 / B 44 / C 32 (choose one)');
  ok(sp.papers.every(p => /Theatre roles and terminology/.test(p.sections[0].name) && /Study of set text/.test(p.sections[1].name) && /Live theatre production/.test(p.sections[2].name) && /Understanding drama/.test(p.component)), 'section names: theatre roles / set text / live theatre; component: Understanding drama');
  const s1p = sp.papers.find(p => !p.locked);
  ok(s1p.sources && s1p.sources.length === 1 && s1p.sources[0].key === '02' && s1p.sources[0].lines.length >= 30 && /Original practice play extract created for this paper/.test(s1p.sources[0].title) && s1p.play && s1p.play.title === 'Salt and Static', 'free paper: original practice play extract (Salt and Static) served as source 02');
  const locked = sp.papers.find(p => p.locked);
  ok((await call('/api/file-url?path=' + encodeURIComponent(s1p.files.QP), { token: T })).status === 200, 'free Drama question paper opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(s1p.files.MS), { token: T })).status === 200, 'free Drama mark scheme opens');
  ok((await call('/api/file-url?path=' + encodeURIComponent(sq[0].images[0]), { token: T })).status === 200, 'free question image opens');
  const lk = await call('/api/file-url?path=' + encodeURIComponent(locked.files.QP), { token: T });
  ok(lk.status === 402 && lk.j.code === 'LOCKED' && lk.j.subject === S && /Drama/.test(lk.j.error), 'locked Drama paper → 402 LOCKED (subject drama)');
  const lockedQ = FULL.find(q => q.paper === locked.id);
  ok((await call('/api/file-url?path=' + encodeURIComponent(lockedQ.images[0]), { token: T })).status === 402, 'locked Drama question image refused');
  ok((await call(`/api/content/practical/${S}/original_papers.json`, { token: T })).status === 404, 'Drama bank is not served under another group');
  ok((await call(`/api/file-url?path=arts/${S}/pdfs/../../../codes.json`, { token: T })).status === 400, 'file path traversal refused');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const pay = async (tok, subjects, plan = 's1') => {
    const p = await call('/api/payments', { token: tok, body: { plan, ai: false, subjects, method: 'bank', txn_id: 'TXN' + crypto.randomBytes(3).toString('hex') } });
    const ov = (await call('/api/admin/overview', { token: AT })).j;
    return (await call(`/api/admin/payments/${ov.payments.find(x => x.ref === p.j.ref).id}/confirm`, { token: AT, body: { mode: 'activate' } })).j;
  };
  const D = await su('drama');
  ok((await pay(D, [S])).activated, 'Drama plan activated');
  const dq = (await call(CQ, { token: D })).j, dp = (await call(CP, { token: D })).j;
  ok(dq.length === FULL.length && dp.papers.every(p => !p.locked), `Drama plan: all ${dq.length} questions and 3 papers open`);
  ok((await call('/api/file-url?path=' + encodeURIComponent(locked.files.MS), { token: D })).status === 200, 'Drama plan opens a previously locked mark scheme');
  ok((await call(MQ, { token: D })).j.length === MFULL.filter(q => q.set === 1).length, 'Drama plan does NOT unlock Media Studies');
  const M = await su('media');
  await pay(M, ['media-studies']);
  ok((await call(CQ, { token: M })).j.length === set1.length && (await call(MQ, { token: M })).j.length === MFULL.length, 'Media plan does NOT unlock Drama');
  const ALL = await su('all');
  ok((await pay(ALL, [], 'all')).activated && (await call(CQ, { token: ALL })).j.length === FULL.length, 'All-subjects plan has Drama');
  ok((await call(CQ, { token: AT })).j.length === FULL.length, 'tutor/admin sees the full Drama bank');
  const letters = [];
  for (const p of dp.papers) {
    const qs = dq.filter(q => q.paper === p.id), parts = qs.flatMap(q => q.parts);
    const printed = qs.filter(q => !q.optional).reduce((a, q) => a + q.marks, 0) + Math.max(...qs.filter(q => q.optional).map(q => q.marks));
    ok(printed === 80 && qs.length === p.questions && qs.length === 5, `${p.id}: 80 marks as sat (A + B + one C option) over 5 questions`);
    ok(qs.map(q => q.section).join() === 'A,B,C,C,C' && qs.map(q => q.optional).join() === 'false,false,true,true,true', `${p.id}: Q01 Section A, Q02 Section B, Q03–Q05 optional Section C`);
    const mc = parts.filter(x => x.qtype === 'mcq'); mc.forEach(x => letters.push(x.answer));
    ok(mc.length === 4 && mc.every(x => x.marks === 1 && x.options.length === 4), `${p.id}: Section A = four 1-mark multiple-choice questions`);
    ok(qs[1].parts.map(x => x.marks).join() === '4,8,12,20' && qs[1].marks === 44 && qs.slice(2).every(q => q.marks === 32 && q.parts.length === 1), `${p.id}: Section B 4 + 8 + 12 + 20 = 44; each Section C option 32`);
    ok(qs[1].sources.join() === '02' && qs[1].line_from > 1 && qs[1].line_to > qs[1].line_from && qs.filter(q => q !== qs[1]).every(q => !q.sources.length), `${p.id}: Question 02 linked to the extract with its shaded lines`);
    ok(new Set(qs.slice(2).map(q => q.focus)).size === 3, `${p.id}: three different Section C focus areas`);
  }
  ok(['A', 'B', 'C', 'D'].every(l => letters.filter(x => x === l).length === 3), 'multiple-choice answers balanced: three each of A, B, C and D');
  const ev = dq.flatMap(q => q.parts.filter(x => x.levels)), by = m => ev.filter(x => x.marks === m);
  const bands = x => x.levels.map(l => l.min + '-' + l.max).sort((a, b) => parseInt(a) - parseInt(b)).join();
  ok(by(4).length === 3 && by(8).length === 3 && by(12).length === 3 && by(20).length === 3 && by(32).length === 9, 'extended parts: three each of 4, 8, 12 and 20 marks, nine 32-mark');
  ok(by(4).every(x => bands(x) === '1-1,2-2,3-3,4-4') && by(8).every(x => bands(x) === '1-2,3-4,5-6,7-8') && by(12).every(x => bands(x) === '1-3,4-6,7-9,10-12') && by(20).every(x => bands(x) === '1-5,6-10,11-15,16-20') && by(32).every(x => bands(x) === '1-8,9-16,17-24,25-32'), 'levels: four bands for every 4-, 8-, 12-, 20- and 32-mark question');
  ok(ev.every(x => x.aos && Object.keys(x.aos).length === 1 && Object.values(x.aos)[0] === x.marks && x.model_answer.length >= 1 && x.indicative.length >= 3), 'every extended part: single AO adding to its marks, indicative content and a Grade 8–9 model answer');
  ok(by(32).every(x => x.aos.AO4 === 32 && /Illustrative example/.test(x.model_answer[0])) && [4, 8, 12, 20].every(m => by(m).every(x => x.aos.AO3 === m)), 'Section B assessed by AO3, Section C by AO4 with illustrative-example model answers');
  const wc = x => x.model_answer.join(' ').split(/\s+/).length;
  ok(by(32).every(x => wc(x) >= 450) && by(20).every(x => wc(x) >= 430) && by(12).every(x => wc(x) >= 330) && by(8).every(x => wc(x) >= 200) && by(4).every(x => wc(x) >= 110), 'model answers: 32 ≥ 450, 20 ≥ 430, 12 ≥ 330, 8 ≥ 200, 4 ≥ 110 words');
  ok(dq.every(q => q.hint && q.mistakes.length >= 3 && q.solution.length === q.parts.length && q.images.length >= 1 && q.parts.every(x => x.levels || x.markscheme.length)), 'every question: hint, mistakes, explanation per part, mark scheme, images');
  ok(dq.flatMap(q => q.parts).filter(x => x.verify && x.verify.length).length === 12, 'every multiple-choice key carries its independent check');
  const txt = JSON.stringify(dq);
  ok(['proscenium', 'thrust', 'traverse', 'in the round', 'promenade', 'stage manager', 'understudy', 'theatre manager', 'gobo', 'fresnel', 'profile', 'diegetic', 'proxemics', 'pitch', 'gait', 'Salt and Static', 'Twelve Floors Up', 'The Last Turn', 'Night Ferry', 'Glasswork', 'Ironwood'].every(k => txt.includes(k)), 'key content present (configurations, roles, lighting and sound terms, skills, original plays and productions)');
  ok(!/Blood Brothers|The Crucible|Noughts|Willy Russell|Arthur Miller|\bAQA Education\b|© AQA|8261\/[CW]|AIza|sk-[A-Za-z0-9]{20}|\$/.test(JSON.stringify([dq, dp]).replace(/data:image[^"]*/g, '')), 'no set texts, AQA copyright text, paper codes, dollar signs or keys in served Drama data');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill(); process.exit(fail ? 1 : 0);
