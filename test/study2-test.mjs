// Wave 2 study tools — API test: timed mocks (auto-marking, self-marking, predicted grade from AQA June 2024 boundaries),
// streaks, flashcards, daily warm-up, Urdu explanations (AI-gated), tutor student subjects. Never prints codes, passwords or keys.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { predict, sameAnswer, autoMarkable, dayKey } from '../server/study2.mjs';

const ADMIN = 'admin1@demo.test';
const ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
const port = 9100 + Math.floor(Math.random() * 300);
const BASE = 'http://127.0.0.1:' + port;
const env = { ...process.env }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
const srv = spawn('node', ['dev/serve.mjs'], { env: { ...env, AI_PROVIDER: 'mock', PORT: String(port), ADMIN_EMAILS: 'admin1@demo.test,admin2@demo.test', AI_MONTHLY_CAP_USD: '5' }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise(r => srv.stdout.on('data', d => /dev server/.test(d) && r()));
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) { pass++; console.log('PASS', msg); } else { fail++; console.log('FAIL', msg); } };
async function call(path, { token, body } = {}) {
  const h = {}; if (token) h.Authorization = 'Bearer ' + token; if (body) h['Content-Type'] = 'application/json';
  const r = await fetch(BASE + path, { method: body ? 'POST' : 'GET', headers: h, body: body ? JSON.stringify(body) : undefined });
  let j = null; try { j = await r.json(); } catch {}
  return { status: r.status, j };
}
const rnd = crypto.randomBytes(3).toString('hex'), pw = crypto.randomBytes(9).toString('hex');
const signup = async (tag) => { const email = tag + '-' + rnd + '@demo.test'; const t = (await call('/api/auth/signup', { body: { email, password: pw, name: tag } })).j.token; const id = (await call('/api/me', { token: t })).j.user.id; return { email, t, id }; };
const FULL = JSON.parse(readFileSync('data/original_questions.json', 'utf8'));
const BYID = new Map(FULL.map(x => [x.id, x]));
const partsOf = (x) => (x.parts && x.parts.length ? x.parts : [{ marks: x.marks, answer: x.answer, kind: x.type === 'mcq' ? 'mcq' : 'short' }]);
const rightAnswers = (qs, src = BYID) => Object.fromEntries(qs.map(x => [x.id, Object.fromEntries(partsOf(src.get(x.id)).map((p, i) => [i, String(p.answer ?? '')]))]));
async function sitMock(tok, paper, full, subject = 'maths', src = BYID) {
  const st = (await call('/api/study/mock/start', { token: tok, body: { subject, paper } })).j;
  const sub = (await call('/api/study/mock/' + st.id + '/submit', { token: tok, body: { answers: full ? rightAnswers(st.questions, src) : {} } })).j;
  let fin = sub;
  if (sub.pending_self_marks) fin = (await call('/api/study/mock/' + st.id + '/selfmark', { token: tok, body: { marks: Object.fromEntries(sub.rows.filter(r => !r.auto).map(r => [r.q + '|' + r.i, full ? r.max : 0])) } })).j;
  return { st, sub, fin };
}
try {
  // ---- unit: boundaries + marker
  ok(predict('8300', { paper: '1', tier: 'Higher' }, 53, 80).grade === '7' && predict('8300', { paper: '1', tier: 'Higher' }, 52, 80).grade === '6', '1H: 53/80 = grade 7, 52/80 = grade 6 (AQA June 2024 notional)');
  ok(predict('8300', { paper: '2', tier: 'Foundation' }, 46, 80).grade === '4' && predict('8300', { paper: '2', tier: 'Foundation' }, 10, 80).grade === 'U', '2F: 46 = grade 4, 10 = U');
  ok(predict('8300', { paper: '3', tier: 'Foundation' }, 80, 80).grade === '5', 'Foundation tops out at grade 5');
  const p8461 = predict('8461', { paper: '1', tier: 'Higher' }, 60, 100);
  ok(p8461.estimate && p8461.basis === 'scaled-subject-boundary' && /June 2024/.test(p8461.boundary), 'other subjects: scaled subject boundary, labelled estimate');
  ok(predict('9999', { tier: 'Higher' }, 50, 100).grade === null, 'no boundary on file → no grade');
  const gbj = JSON.parse(readFileSync('server/grade_boundaries.json', 'utf8'));
  ok(gbj.source.url === 'https://filestore.aqa.org.uk/over/stat_pdf/AQA-GCSE-GDE-BDY-JUN-2024.PDF' && gbj.subjects['8300H'].grades['9'] === 219 && gbj.subjects['8300F'].grades['4'] === 157, 'boundaries file cites AQA June 2024 (8300H 9=219, 8300F 4=157)');
  ok(!gbj.subjects['8464H'] && !gbj.subjects['8465H'], 'combined science (17-point double award) not mis-read as 9–1');
  ok(sameAnswer('x = 21', { answer: '21' }) && sameAnswer('4202.5', { answer: '£4202.50' }) && sameAnswer('3/125', { answer: '$\\frac{3}{125}$' }) && !sameAnswer('22', { answer: '21' }) && !sameAnswer('', { answer: '21' }), 'auto-marker: numbers, money, fractions, x = …; wrong and blank refused');
  ok(!autoMarkable({ kind: 'explain', answer: 'x' }) && !autoMarkable({ kind: 'short', answer: 'shown' }) && autoMarkable({ kind: 'mcq', answer: 'acute' }), 'explain / "shown" answers go to self-marking');

  ok((await call('/api/study/mocks')).status === 401 && (await call('/api/study/streak')).status === 401, 'anonymous: mocks and streak need sign-in');
  const A = await signup('w2A'), T = await signup('w2T');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  let k = (await call('/api/study/streak', { token: A.t })).j;
  ok(k.current === 0 && k.best === 0 && !k.today_done, 'new student: streak 0');
  // ---- mocks on Free
  const pp = (await call('/api/study/mock/papers?subject=maths', { token: A.t })).j.papers;
  ok(pp.filter(p => !p.locked).length === 6 && pp.some(p => p.locked), 'free: mock set 1 open, other papers locked');
  ok(pp.find(p => p.id === 'orig-s01-1H').minutes === 90, 'maths papers are 1 h 30 min');
  const lockedP = pp.find(p => p.locked);
  ok((await call('/api/study/mock/start', { token: A.t, body: { subject: 'maths', paper: lockedP.id } })).status === 402, 'locked paper cannot be started → 402');
  const m1 = await sitMock(A.t, 'orig-s01-1H', true);
  ok(m1.st.questions.length > 5 && !JSON.stringify(m1.st.questions).includes('"answer"') && !JSON.stringify(m1.st.questions).includes('markscheme'), 'mock start sends questions without answers or mark schemes');
  ok(Math.abs(new Date(m1.st.ends_at) - new Date(m1.st.started_at) - 90 * 60e3) < 5000, 'mock clock: ends 90 minutes after start');
  ok(m1.sub.rows.filter(r => r.auto).every(r => r.got === r.max) && m1.sub.rows.some(r => r.auto), 'correct short answers auto-marked full');
  ok(m1.fin.score === m1.fin.max && m1.fin.max === 80 && m1.fin.pending_self_marks === 0, 'after self-marking: 80/80');
  ok(m1.fin.prediction.grade === '9' && m1.fin.prediction.basis === 'aqa-notional-component' && /AQA-GCSE-GDE-BDY-JUN-2024/.test(m1.fin.prediction.source.url), 'predicted grade 9 from AQA 8300/1H June 2024 boundaries, with source');
  ok(!m1.sub.late, 'submitted in time → not late');
  ok((await call('/api/study/mock/' + m1.st.id + '/submit', { token: A.t, body: { answers: {} } })).status === 409, 'cannot submit a mock twice');
  const m0 = await sitMock(A.t, 'orig-s01-2H', false);
  ok(m0.fin.score === 0 && m0.fin.prediction.grade === 'U', 'blank paper: 0 marks, grade U');
  const mb = (await call('/api/study/mistakes', { token: A.t })).j;
  ok(mb.open >= 10, 'missed mock questions go to the Mistake Book (' + mb.open + ', capped on Free)');
  const hm = (await call('/api/study/heatmap?subject=maths', { token: A.t })).j;
  ok(hm.summary.red >= 1 && hm.summary.green >= 1, 'mock results feed the heatmap (red and green topics)');
  const m3 = await sitMock(A.t, 'orig-s01-3H', true);
  await sitMock(A.t, 'orig-s01-2H', true);
  const ms = (await call('/api/study/mocks', { token: A.t })).j;
  const set1 = ms.sets.find(s => s.tier === 'Higher');
  ok(set1 && set1.max === 240 && set1.score === 240 && set1.prediction.grade === '9' && set1.prediction.basis === 'aqa-subject', 'whole set (1H+2H+3H): 240/240 → grade 9 from real 8300H subject boundaries');
  ok(ms.mocks.length === 4 && ms.mocks.every(m => m.status === 'done'), 'mock history lists all 4 mocks');
  // biology sample mock → estimate
  const bp = (await call('/api/study/mock/papers?subject=biology', { token: A.t })).j.papers.find(p => !p.locked);
  const BIO = new Map(JSON.parse(readFileSync('data/science/biology/original_questions.json', 'utf8')).map(x => [x.id, x]));
  const bm = await sitMock(A.t, bp.id, true, 'biology', BIO);
  ok(bm.fin.prediction.estimate === true && bm.fin.prediction.basis === 'scaled-subject-boundary' && bm.fin.score === bm.fin.max, 'biology mock: full marks, grade labelled as an estimate');
  ok(bp.minutes === 105, 'biology paper uses its own time (1 h 45 min)');
  // ---- streak
  k = (await call('/api/study/streak', { token: A.t })).j;
  ok(k.current === 1 && k.best === 1 && k.today_done, 'activity today → 1-day streak');
  // ---- daily warm-up
  const w = (await call('/api/study/warmup?subject=maths', { token: A.t })).j;
  ok(w.questions.length === 10 && !w.done && w.day === dayKey(), 'warm-up: 10 questions for today');
  ok(!JSON.stringify(w.questions).includes('"answer"'), 'warm-up questions are sent without answers');
  const free = new Set((await call('/api/content/original_questions.json', { token: A.t })).j.map(x => x.id));
  ok(w.questions.every(x => free.has(x.id)), 'free warm-up only uses free-sample questions');
  const w2 = (await call('/api/study/warmup?subject=maths', { token: A.t })).j;
  ok(w2.questions.map(x => x.id).join() === w.questions.map(x => x.id).join(), 'same warm-up all day');
  const wr = (await call('/api/study/warmup', { token: A.t, body: { subject: 'maths', answers: rightAnswers(w.questions) } })).j;
  ok(wr.score === 10 && wr.of === 10 && wr.streak.current === 1, 'warm-up all right: 10/10, streak kept');
  ok((await call('/api/study/warmup', { token: A.t, body: { subject: 'maths', answers: {} } })).status === 409, 'warm-up only once a day');
  ok((await call('/api/study/warmup?subject=maths', { token: A.t })).j.done, 'warm-up shows done');
  // ---- flashcards
  let fc = (await call('/api/study/flashcards?deck=maths-formulas', { token: A.t })).j;
  ok(fc.cards.length === 8 && fc.locked === fc.total - 8 && fc.total >= 25, 'free: first 8 formula cards, rest locked');
  ok(fc.decks.length === 2, 'two decks: formulae + key terms');
  ok((await call('/api/study/flashcards/review', { token: A.t, body: { deck: 'maths-formulas', card_id: 'mf09', got_it: true } })).status === 402, 'free: locked card review → 402');
  let rv = (await call('/api/study/flashcards/review', { token: A.t, body: { deck: 'maths-formulas', card_id: 'mf01', got_it: true } })).j;
  ok(rv.box === 1 && rv.next_in_days === 1, 'card known: box 1, back tomorrow');
  rv = (await call('/api/study/flashcards/review', { token: A.t, body: { deck: 'maths-formulas', card_id: 'mf01', got_it: true } })).j;
  ok(rv.box === 2 && rv.next_in_days === 2, 'known again: box 2, in 2 days');
  ok((await call('/api/study/flashcards/review', { token: A.t, body: { deck: 'maths-formulas', card_id: 'mf01', got_it: false } })).j.box === 1, 'forgot: back to box 1');
  fc = (await call('/api/study/flashcards?deck=maths-formulas', { token: A.t })).j;
  ok(fc.due === 7 && !fc.cards.find(c => c.id === 'mf01').due, 'reviewed card is no longer due');
  ok((await call('/api/study/flashcards?deck=nope', { token: A.t })).status === 404, 'unknown deck → 404');
  // ---- Urdu (AI)
  const uq = [...free][0];
  const u0 = await call('/api/study/urdu', { token: A.t, body: { subject: 'maths', question_id: uq } });
  ok(u0.status === 402 && u0.j.code === 'NO_AI', 'Urdu explanation refused without AI (402 NO_AI)');
  await call('/api/admin/users/' + encodeURIComponent(A.id), { token: AT, body: { plan: 's1', subjects: ['maths'], ai: true, expires_at: new Date(Date.now() + 30 * 864e5).toISOString() } });
  const u1 = (await call('/api/study/urdu', { token: A.t, body: { subject: 'maths', question_id: uq, level: 3 } })).j;
  ok(u1.ok && u1.dir === 'rtl' && u1.lang === 'ur' && !u1.cached && u1.credits_used === 1 && u1.credits_left === 399, 'Urdu explanation with AI: RTL, 1 credit');
  const u2 = (await call('/api/study/urdu', { token: A.t, body: { subject: 'maths', question_id: uq, level: 3 } })).j;
  ok(u2.cached && u2.credits_used === 0 && (await call('/api/me', { token: A.t })).j.ent.credits_left === 399, 'same explanation again comes from cache: no extra credit');
  const lockedQ = FULL.find(x => !free.has(x.id));
  fc = (await call('/api/study/flashcards?deck=maths-formulas', { token: A.t })).j;
  ok(fc.cards.length === fc.total && fc.locked === 0, 'paid Maths: whole flashcard deck');
  ok((await call('/api/study/mock/papers?subject=maths', { token: A.t })).j.papers.every(p => !p.locked), 'paid Maths: every mock paper open');
  await call('/api/admin/users/' + encodeURIComponent(A.id), { token: AT, body: { expires_at: new Date(Date.now() - 864e5).toISOString() } });
  ok((await call('/api/study/urdu', { token: A.t, body: { subject: 'maths', question_id: uq } })).status === 402, 'expired plan: Urdu AI locked again (even cached)');
  ok((await call('/api/study/urdu', { token: A.t, body: { subject: 'maths', question_id: lockedQ.id } })).status === 402, 'locked question: no Urdu');
  // ---- tutor
  ok((await call('/api/study/mocks?student=' + A.id, { token: T.t })).status === 403, 'non-tutor cannot read another student\'s mocks');
  await call('/api/admin/users/' + encodeURIComponent(T.id), { token: AT, body: { plan: 'tutor', subjects: ['*'], role: 'tutor', expires_at: null } });
  await call('/api/admin/users/' + encodeURIComponent(A.id), { token: AT, body: { plan: 's1', subjects: ['maths'], ai: false, expires_at: new Date(Date.now() + 30 * 864e5).toISOString() } });
  ok((await call('/api/study/streak?student=' + A.id, { token: T.t })).j.code === 'NOT_SHARED', 'tutor needs the student to share first');
  await call('/api/study/share', { token: A.t, body: { tutor_email: T.email } });
  const sl = (await call('/api/study/students', { token: T.t })).j.students;
  ok(sl[0].id === A.id && sl[0].subjects.join() === 'maths', "tutor's student list carries the student's subjects (for the subject chips)");
  ok((await call('/api/study/mocks?student=' + A.id, { token: T.t })).j.mocks.length === 5, "tutor sees the student's mock results");
  ok((await call('/api/study/streak?student=' + A.id, { token: T.t })).j.current === 1, "tutor sees the student's streak");
  ok((await call('/api/study/mock/' + m3.st.id + '/selfmark', { token: T.t, body: { marks: {} } })).status === 404, "tutor cannot mark the student's mock");
  // reason from Practice is stored
  const fq = [...free].find(id => !mb.mistakes.some(m => m.question_id === id));
  await call('/api/study/attempt', { token: A.t, body: { subject: 'maths', question_id: fq, correct: false, reason: 'careless' } });
  ok((await call('/api/study/mistakes', { token: A.t })).j.mistakes.find(m => m.question_id === fq).reason === 'careless', 'reason picked in Practice is saved with the mistake');
  ok((await call('/api/admin/demo-reset', { token: AT, body: {} })).status === 200, 'demo reset clears the Wave 2 tables too');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log('\n' + pass + ' passed, ' + fail + ' failed');
srv.kill();
process.exit(fail ? 1 : 0);
