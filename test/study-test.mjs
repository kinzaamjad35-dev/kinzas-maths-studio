// Wave 1 study tools — API test: Topic Heatmap (RAG), Smart Mistake Book, Hint Ladder + Worked Solutions, Personal Study Plan,
// tutor/student sharing and plan/AI gating. Never prints codes, passwords or keys.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';

const ADMIN = 'admin1@demo.test';
const ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
const port = 8900 + Math.floor(Math.random() * 400);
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
const topicOf = (x) => (x.units || [])[0] || 'other';
try {
  ok((await call('/api/study/heatmap')).status === 401, 'anonymous: study tools need sign-in');
  const A = await signup('stuA'), B = await signup('stuB'), T = await signup('tutor');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  ok(!!AT, 'admin logs in');
  // ---- heatmap on Free: every free-sample topic is grey
  let hm = (await call('/api/study/heatmap?subject=maths', { token: A.t })).j;
  ok(hm.topics.length >= 20 && hm.topics.every(t => t.rag === 'grey') && hm.summary.grey === hm.topics.length, 'heatmap: new student sees all topics grey (' + hm.topics.length + ')');
  ok((await call('/api/study/heatmap?subject=klingon', { token: A.t })).status === 400, 'heatmap: unknown subject refused');
  const free = (await call('/api/content/original_questions.json', { token: A.t })).j;
  const freeIds = new Set(free.map(x => x.id));
  const locked = FULL.find(x => !freeIds.has(x.id));
  ok((await call('/api/study/attempt', { token: A.t, body: { subject: 'maths', question_id: locked.id, correct: true } })).status === 402, 'attempt on a locked question → 402');
  ok((await call('/api/study/hint?subject=maths&q=' + locked.id + '&level=3', { token: A.t })).status === 402, 'hint ladder on a locked question → 402');
  // ---- attempts: wrong answers go red and land in the Mistake Book
  const tA = topicOf(free[0]);
  const inA = free.filter(x => topicOf(x) === tA);
  for (const x of inA.slice(0, 2)) await call('/api/study/attempt', { token: A.t, body: { subject: 'maths', question_id: x.id, correct: false, reason: 'method' } });
  const good = free.find(x => topicOf(x) !== tA);
  const at = await call('/api/study/attempt', { token: A.t, body: { subject: 'maths', question_id: good.id, correct: true } });
  ok(at.status === 200 && at.j.correct && !at.j.mistake, 'correct attempt logged, no mistake added');
  hm = (await call('/api/study/heatmap?subject=maths', { token: A.t })).j;
  const ta = hm.topics.find(t => t.topic === tA), tg = hm.topics.find(t => t.topic === topicOf(good));
  ok(ta.rag === 'red' && ta.pct === 0 && ta.open_mistakes === Math.min(2, inA.length), 'heatmap: wrong topic turns red with its open mistakes');
  ok(tg.rag === 'green' && tg.pct === 100, 'heatmap: right topic turns green');
  // partial marks → amber
  const multi = free.find(x => x.marks === 2 && topicOf(x) !== tA && topicOf(x) !== topicOf(good));
  ok(!!multi, 'free sample has a 2-mark question'); if (multi) { await call('/api/study/attempt', { token: A.t, body: { subject: 'maths', question_id: multi.id, marks: 1 } }); const tm = (await call('/api/study/heatmap?subject=maths', { token: A.t })).j.topics.find(t => t.topic === topicOf(multi)); ok(tm.pct === 50 && tm.rag === 'amber', 'heatmap: 1 of 2 marks → 50% amber'); }
  // ---- Mistake Book
  let mb = (await call('/api/study/mistakes', { token: A.t })).j;
  const mm = mb.mistakes.find(m => m.reason === 'method');
  ok(mb.open === Math.min(2, inA.length) + (multi ? 1 : 0) && mm && mm.box === 1 && mm.topic === tA, 'mistake book: wrong + part-marked answers auto-added with reason, box 1');
  ok(mb.due === 0, 'mistake book: nothing due until tomorrow');
  const mid = mm.id;
  let rv = (await call('/api/study/mistakes/' + mid, { token: A.t, body: { got_it: true } })).j;
  ok(rv.box === 2 && rv.next_in_days === 3, 'review "got it": moves to box 2, next in 3 days');
  rv = (await call('/api/study/mistakes/' + mid, { token: A.t, body: { got_it: false } })).j;
  ok(rv.box === 1 && rv.next_in_days === 1, 'review "still wrong": back to box 1');
  for (let i = 0; i < 5; i++) rv = (await call('/api/study/mistakes/' + mid, { token: A.t, body: { got_it: true } })).j;
  ok(rv.status === 'fixed', 'five correct reviews in a row → fixed');
  ok((await call('/api/study/mistakes/' + mid, { token: B.t, body: { got_it: true } })).status === 404, "another student cannot touch someone else's mistake");
  ok((await call('/api/study/mistakes', { token: A.t, body: { subject: 'maths', question_id: good.id, reason: 'careless', note: 'sign error' } })).j.ok, 'mistake added by hand with a note');
  ok((await call('/api/study/mistakes', { token: A.t, body: { subject: 'maths', question_id: good.id } })).j.again, 'adding the same question again re-opens it (no duplicate)');
  // free cap
  mb = (await call('/api/study/mistakes', { token: A.t })).j;
  const others = free.filter(x => !mb.mistakes.some(m => m.question_id === x.id));
  let lim = null;
  for (let i = 0; i < 20 && !lim; i++) { const r = await call('/api/study/mistakes', { token: A.t, body: { subject: 'maths', question_id: others[i].id } }); if (r.status !== 200) lim = r; }
  ok(lim && lim.status === 402 && lim.j.code === 'LIMIT', 'free Mistake Book capped at 15 open mistakes → 402 LIMIT');
  ok((await call('/api/study/mistakes', { token: A.t })).j.open === 15, 'free book holds exactly 15 open');
  const wr = await call('/api/study/attempt', { token: A.t, body: { subject: 'maths', question_id: others[19].id, correct: false } });
  ok(wr.status === 200 && wr.j.mistake && wr.j.mistake.limited, 'wrong attempt still logged when the free book is full');
  // ---- Hint Ladder
  const hq = free.find(x => x.solution && x.solution.length && x.hint);
  const h1 = (await call('/api/study/hint?subject=maths&q=' + hq.id + '&level=1', { token: A.t })).j;
  ok(h1.steps.length === 1 && h1.steps[0].text === hq.hint && h1.max_level === 4, 'hint ladder step 1: nudge only');
  const h2 = (await call('/api/study/hint?subject=maths&q=' + hq.id + '&level=2', { token: A.t })).j;
  ok(h2.steps.length === 2 && !h2.steps.some(s => s.level === 3), 'hint ladder step 2: strategy, no solution yet');
  const h3 = (await call('/api/study/hint?subject=maths&q=' + hq.id + '&level=3', { token: A.t })).j;
  ok(h3.steps.length === 3 && h3.steps[2].text === hq.solution.join('\n') && String(h3.steps[2].answer) === String(hq.answer), 'hint ladder step 3: worked solution + answer');
  ok(h3.steps[2].markscheme.length >= 1, 'worked solution includes the mark scheme points');
  ok((await call('/api/study/hint?subject=maths&q=' + hq.id + '&level=9', { token: A.t })).j.level === 3, 'level above 3 is clamped (AI is a separate rung)');
  const ai0 = await call('/api/study/hint/ai', { token: A.t, body: { subject: 'maths', question_id: hq.id } });
  ok(ai0.status === 402 && ai0.j.code === 'NO_AI', 'AI coach rung refused on Free (402 NO_AI)');
  ok(h1.ai_available === false, 'hint ladder tells the app AI is not available');
  hm = (await call('/api/study/heatmap?subject=maths', { token: A.t })).j;
  ok(hm.topics.find(t => t.topic === topicOf(hq)).hints >= 4, 'heatmap counts hint use per topic');
  // ---- Study plan on Free: 1-week maths preview
  let pl = (await call('/api/study/plan', { token: A.t, body: { hours_per_week: 3, subjects: ['maths', 'biology'] } })).j;
  ok(pl.ok && pl.plan.preview && pl.plan.weeks.length === 1 && pl.plan.subjects.join() === 'maths', 'free plan: 1-week Maths preview only');
  ok(pl.plan.weeks[0].sessions.some(s => s.topic === tA), 'free plan: red topic is scheduled');
  ok((await call('/api/study/plan', { token: A.t, body: { exam_date: '2020-01-01' } })).status === 400, 'plan: past exam date refused');
  // ---- paid Maths + AI
  await call('/api/admin/users/' + encodeURIComponent(A.id), { token: AT, body: { plan: 's1', subjects: ['maths'], ai: true, expires_at: new Date(Date.now() + 30 * 864e5).toISOString() } });
  const exam = new Date(Date.now() + 6 * 7 * 864e5).toISOString().slice(0, 10);
  pl = (await call('/api/study/plan', { token: A.t, body: { exam_date: exam, hours_per_week: 6 } })).j;
  ok(!pl.plan.preview && pl.plan.weeks.length === 6, 'paid plan: one week per week until the exam (6)');
  ok(pl.plan.weeks[0].sessions[0].kind === 'mistakes' && pl.plan.weeks[0].sessions.length === 8, 'paid plan: 6 h/week = 8 sessions, starting with Mistake Book review');
  ok(pl.plan.weeks[5].sessions.some(s => s.kind === 'mock'), 'paid plan: timed mock in the final week');
  const wk1 = pl.plan.weeks[0].sessions.filter(s => s.kind === 'practice');
  ok(wk1[0].rag === 'red', 'paid plan: weakest (red) topics come first');
  ok((await call('/api/study/plan', { token: A.t, body: { subjects: ['biology'] } })).status === 402, 'paid Maths plan cannot plan Biology (not on plan)');
  ok((await call('/api/study/plan', { token: A.t })).j.plan.weeks.length === 6, 'plan is saved and reloads');
  const n = (await call('/api/study/mistakes', { token: A.t })).j.open;
  ok((await call('/api/study/mistakes', { token: A.t, body: { subject: 'maths', question_id: FULL.find(x => !freeIds.has(x.id)).id } })).j.ok && (await call('/api/study/mistakes', { token: A.t })).j.open === n + 1, 'paid: Mistake Book past 15, and full-bank questions allowed');
  const ai1 = await call('/api/study/hint/ai', { token: A.t, body: { subject: 'maths', question_id: hq.id, working: 'I tried x=2' } });
  ok(ai1.status === 200 && ai1.j.level === 4 && ai1.j.credits_left === 399, 'AI coach rung works with a plan with AI (1 credit used)');
  // other subject banks on paid Maths: biology sample only
  const bio = JSON.parse(readFileSync('data/science/biology/original_questions.json', 'utf8'));
  const bioFree = new Set((await call('/api/content/science/biology/original_questions.json', { token: A.t })).j.map(x => x.id));
  const bioLocked = bio.find(x => !bioFree.has(x.id)), bioOpen = bio.find(x => bioFree.has(x.id));
  ok((await call('/api/study/attempt', { token: A.t, body: { subject: 'biology', question_id: bioLocked.id, correct: false } })).status === 402, 'biology: locked question refused on a Maths-only plan');
  ok((await call('/api/study/attempt', { token: A.t, body: { subject: 'biology', question_id: bioOpen.id, correct: false } })).status === 200, 'biology: free-sample question can be practised');
  ok((await call('/api/study/heatmap?subject=biology', { token: A.t })).j.summary.red >= 1, 'biology heatmap shows the red topic');
  // ---- roles: tutor sharing
  ok((await call('/api/study/heatmap?student=' + A.id, { token: B.t })).status === 403, "a student cannot open another student's heatmap");
  ok((await call('/api/study/students', { token: B.t })).status === 403, 'students have no student list');
  ok((await call('/api/study/share', { token: A.t, body: { tutor_email: B.email } })).status === 404, 'cannot share with a non-tutor account');
  await call('/api/admin/users/' + encodeURIComponent(T.id), { token: AT, body: { plan: 'tutor', subjects: ['*'], role: 'tutor', expires_at: null } });
  ok((await call('/api/study/heatmap?student=' + A.id, { token: T.t })).j.code === 'NOT_SHARED', 'tutor cannot open a student who has not shared');
  const sh = (await call('/api/study/share', { token: A.t, body: { tutor_email: T.email } })).j;
  ok(sh.ok && sh.tutors.some(t => t.email === T.email), 'student shares with tutor');
  const sl = (await call('/api/study/students', { token: T.t })).j.students;
  ok(sl.length === 1 && sl[0].id === A.id && sl[0].open_mistakes >= 15, "tutor's student list shows the student and open mistakes");
  const thm = (await call('/api/study/heatmap?subject=maths&student=' + A.id, { token: T.t })).j;
  ok(thm.student === A.id && thm.topics.find(t => t.topic === tA).rag === 'red', "tutor sees the student's heatmap");
  ok((await call('/api/study/mistakes?student=' + A.id, { token: T.t })).j.open >= 15, "tutor sees the student's Mistake Book");
  ok((await call('/api/study/mistakes/' + mb.mistakes[1].id, { token: T.t, body: { got_it: true } })).status === 404, "tutor cannot review the student's mistakes for them");
  const tp = (await call('/api/study/plan', { token: T.t, body: { student: A.id, exam_date: exam, hours_per_week: 4 } })).j;
  ok(tp.ok && tp.plan.made_by === 'tutor' && tp.plan.subjects.join() === 'maths', "tutor sets the student's plan (student's subjects only)");
  ok((await call('/api/study/plan', { token: A.t })).j.plan.made_by === 'tutor', 'student sees the plan their tutor made');
  ok((await call('/api/study/plan?student=' + A.id, { token: B.t })).status === 403, "another student cannot read the plan");
  await call('/api/study/unshare', { token: A.t, body: { tutor_email: T.email } });
  ok((await call('/api/study/heatmap?student=' + A.id, { token: T.t })).status === 403, 'after unsharing the tutor loses access');
  // ---- expiry: back to Free gating
  await call('/api/admin/users/' + encodeURIComponent(A.id), { token: AT, body: { expires_at: new Date(Date.now() - 864e5).toISOString() } });
  ok((await call('/api/study/hint/ai', { token: A.t, body: { subject: 'maths', question_id: hq.id } })).status === 402, 'expired plan: AI coach locked again');
  ok((await call('/api/study/plan', { token: A.t, body: { exam_date: exam } })).j.plan.weeks.length === 1, 'expired plan: study plan back to the 1-week preview');
  const lockedNow = await call('/api/study/hint?subject=maths&q=' + locked.id + '&level=1', { token: A.t });
  ok(lockedNow.status === 402, 'expired plan: full-bank questions locked again');
  // admin demo reset clears study tables
  const rs = await call('/api/admin/demo-reset', { token: AT, body: {} });
  ok(rs.status === 200, 'demo reset still works with the study tables');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log(`\n${pass} passed, ${fail} failed`);
srv.kill();
process.exit(fail ? 1 : 0);
