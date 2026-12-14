// Wave 3 study tools — API test: AI photo marking (mock AI), parent report links, tutor dashboard + homework, mock late flag.
// Never prints codes, passwords, keys or report tokens.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';

const ADMIN = 'admin1@demo.test';
const ADMIN_PW = process.env.DEMO_ADMIN_PASSWORD || (process.env.DEMO_ADMIN_PASSWORD = crypto.randomBytes(12).toString('hex'));
const port = 9500 + Math.floor(Math.random() * 300);
const BASE = 'http://127.0.0.1:' + port;
const env = { ...process.env }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
const srv = spawn('node', ['dev/serve.mjs'], { env: { ...env, AI_PROVIDER: 'mock', PORT: String(port), ADMIN_EMAILS: 'admin1@demo.test,admin2@demo.test', AI_MONTHLY_CAP_USD: '5', STUDY_TEST_HOOKS: '1' }, stdio: ['ignore', 'pipe', 'inherit'] });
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
const signup = async (tag, name) => { const email = (tag + '-' + rnd + '@demo.test').toLowerCase(); const t = (await call('/api/auth/signup', { body: { email, password: pw, name: name || tag } })).j.token; const id = (await call('/api/me', { token: t })).j.user.id; return { email, t, id }; };
const FULL = new Map(JSON.parse(readFileSync('data/original_questions.json', 'utf8')).map(x => [x.id, x]));
const partsOf = (x) => (x.parts && x.parts.length ? x.parts : [{ marks: x.marks, answer: x.answer }]);
const rightAnswers = (qs) => Object.fromEntries(qs.map(x => [x.id, Object.fromEntries(partsOf(FULL.get(x.id)).map((p, i) => [i, String(p.answer ?? '')]))]));
const photo = { mime: 'image/jpeg', base64: crypto.randomBytes(3000).toString('base64') };
try {
  const A = await signup('w3A', 'Ayesha Khan'), B = await signup('w3B'), T = await signup('w3T');
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const free = (await call('/api/content/original_questions.json', { token: A.t })).j;
  const freeIds = new Set(free.map(x => x.id));
  const qx = free.find(x => x.marks >= 2);
  // ---- (4) photo marking
  ok((await call('/api/study/photo-mark', { body: { subject: 'maths', question_id: qx.id, image: photo } })).status === 401, 'photo marking needs sign-in');
  const p0 = await call('/api/study/photo-mark', { token: A.t, body: { subject: 'maths', question_id: qx.id, image: photo } });
  ok(p0.status === 402 && p0.j.code === 'NO_AI', 'photo marking refused on Free (402 NO_AI)');
  await call('/api/admin/users/' + encodeURIComponent(A.id), { token: AT, body: { plan: 's1', subjects: ['maths'], ai: true, expires_at: new Date(Date.now() + 30 * 864e5).toISOString() } });
  ok((await call('/api/study/photo-mark', { token: A.t, body: { subject: 'maths', question_id: qx.id, image: { mime: 'application/pdf', base64: photo.base64 } } })).status === 400, 'non-image upload refused');
  ok((await call('/api/study/photo-mark', { token: A.t, body: { subject: 'maths', question_id: qx.id, image: { mime: 'image/png', base64: 'abc' } } })).status === 400, 'empty / broken photo refused');
  ok((await call('/api/study/photo-mark', { token: A.t, body: { subject: 'maths', question_id: qx.id, image: { mime: 'image/jpeg', base64: 'A'.repeat(8_500_000) } } })).status === 413, 'photo over 6 MB refused (413)');
  ok((await call('/api/me', { token: A.t })).j.ent.credits_left === 400, 'refused uploads cost no credits');
  const p1 = await call('/api/study/photo-mark', { token: A.t, body: { subject: 'maths', question_id: qx.id, image: photo } });
  ok(p1.status === 200 && p1.j.marks === 1 && p1.j.max === qx.marks && p1.j.steps.length === 2 && p1.j.parsed, 'photo marked step by step (mock AI): 1 mark, 2 steps');
  ok(p1.j.credits_used === 4 && p1.j.credits_left === 396, 'photo marking costs 4 credits');
  ok(!JSON.stringify(p1.j).includes(photo.base64.slice(0, 40)), 'the photo is not echoed back');
  ok((await call('/api/study/mistakes', { token: A.t })).j.mistakes.some(m => m.question_id === qx.id && m.reason === 'method'), 'partly-marked photo goes to the Mistake Book');
  const ov = (await call('/api/admin/overview', { token: AT })).j;
  ok(ov.byPlan.find(b => b.plan === 's1').credits >= 4, 'photo credits show in admin AI usage');
    const bio = JSON.parse(readFileSync('data/science/biology/original_questions.json', 'utf8'));
  const bioFree = new Set((await call('/api/content/science/biology/original_questions.json', { token: A.t })).j.map(x => x.id));
  ok((await call('/api/study/photo-mark', { token: A.t, body: { subject: 'biology', question_id: bio.find(x => !bioFree.has(x.id)).id, image: photo } })).status === 402, 'locked question: no photo marking');
  // credit limit
  const s1p = ov.plans.find(p => p.id === 's1');
  await call('/api/admin/plans', { token: AT, body: { plans: [{ ...s1p, ai_credits: 7 }] } });
  const pc = await call('/api/study/photo-mark', { token: A.t, body: { subject: 'maths', question_id: qx.id, image: photo } });
  ok(pc.status === 402 && pc.j.code === 'NO_CREDITS', 'not enough credits left for a photo (3 < 4) → 402 NO_CREDITS');
  await call('/api/admin/plans', { token: AT, body: { plans: [{ ...s1p, ai_credits: 400 }] } });
  // hard spend cap
  await call('/api/admin/settings', { token: AT, body: { settings: { ai_cap_usd: 0.000001 } } });
  const pcap = await call('/api/study/photo-mark', { token: A.t, body: { subject: 'maths', question_id: qx.id, image: photo } });
  ok(pcap.status === 503 && pcap.j.code === 'CAP', 'monthly spend cap reached → 503 CAP, nothing sent to the AI');
  await call('/api/admin/settings', { token: AT, body: { settings: { ai_cap_usd: 10 } } });
  ok((await call('/api/me', { token: A.t })).j.ent.credits_left === 396, 'blocked photo calls cost nothing');
  // ---- mock late flag (test hook moves the clock back)
  const mk = (await call('/api/study/mock/start', { token: A.t, body: { subject: 'maths', paper: 'orig-s01-1F' } })).j;
  await call('/api/study/_test/age-mock', { token: A.t, body: { id: mk.id, minutes: 95 } });
  ok((await call('/api/study/mock/' + mk.id + '/submit', { token: A.t, body: { answers: {} } })).j.late === true, 'mock submitted 5 min after time → late');
  const mk2 = (await call('/api/study/mock/start', { token: A.t, body: { subject: 'maths', paper: 'orig-s01-2F' } })).j;
  await call('/api/study/_test/age-mock', { token: A.t, body: { id: mk2.id, minutes: 91 } });
  ok((await call('/api/study/mock/' + mk2.id + '/submit', { token: A.t, body: { answers: {} } })).j.late === false, 'mock submitted 1 min after time (inside 2-min grace) → not late');
  for (const id of [mk.id, mk2.id]) await call('/api/study/mock/' + id + '/selfmark', { token: A.t, body: { marks: {} } });
  ok((await call('/api/study/mocks', { token: A.t })).j.mocks.find(m => m.id === mk.id).late === true, 'late flag kept in mock history');
  // ---- (7) parent report
  const sh = (await call('/api/study/report/share', { token: A.t, body: {} })).j;
  ok(sh.ok && /^[A-Za-z0-9_-]{32}$/.test(sh.token) && sh.path === 'report.html#' + sh.token, 'report link: 32-char random token in the URL fragment');
  const rp = await call('/api/report/' + sh.token);
  ok(rp.status === 200 && rp.j.first_name === 'Ayesha', 'report opens with no login, first name only');
  const rs = JSON.stringify(rp.j);
  ok(!rs.includes(A.email) && !rs.includes(A.id) && !rs.includes('Khan') && !/"email"|"id"/.test(rs), 'report has no email, surname or ids');
  ok(rp.j.questions >= 2 && typeof rp.j.streak === 'number' && rp.j.mocks.length === 2 && rp.j.weak_topics.length >= 1 && rp.j.homework, 'report shows week numbers, streak, mocks, weak topics, homework');
  ok((await call('/api/report/' + 'x'.repeat(32))).status === 404 && (await call('/api/report/short')).status === 404, 'wrong or malformed token → 404');
  let links = (await call('/api/study/report/links', { token: A.t })).j.links;
  ok(links.length === 1 && links[0].views === 1 && links[0].hint === sh.token.slice(-4) && !JSON.stringify(links).includes(sh.token), 'link list shows views + last 4 chars, never the token');
  ok((await call('/api/study/report/revoke', { token: B.t, body: { id: links[0].id } })).status === 404, "another student cannot switch off someone else's link");
  ok((await call('/api/study/report/revoke', { token: A.t, body: { id: links[0].id } })).j.ok, 'student switches the link off');
  ok((await call('/api/report/' + sh.token)).status === 404, 'switched-off link → 404');
  for (let i = 0; i < 5; i++) await call('/api/study/report/share', { token: A.t, body: {} });
  ok((await call('/api/study/report/share', { token: A.t, body: {} })).status === 409, 'at most 5 active links');
  ok((await call('/api/study/report/share', { token: B.t, body: { student: A.id } })).status === 403, "a student cannot make a report for someone else");
  // ---- (8) dashboard + homework
  ok((await call('/api/study/dashboard', { token: B.t })).status === 403, 'students have no dashboard');
  await call('/api/admin/users/' + encodeURIComponent(T.id), { token: AT, body: { plan: 'tutor', subjects: ['*'], role: 'tutor', expires_at: null } });
  ok((await call('/api/study/dashboard', { token: T.t })).j.students.length === 0, 'tutor with no shares: empty dashboard');
  const fq = free.find(x => partsOf(FULL.get(x.id)).every(p => ['short', 'num', 'mcq', undefined].includes(p.kind)) && String(FULL.get(x.id).answer || '').length < 10);
  ok((await call('/api/study/homework', { token: T.t, body: { student: A.id, subject: 'maths', count: 3 } })).status === 403, 'cannot set homework before the student shares');
  await call('/api/study/share', { token: A.t, body: { tutor_email: T.email } });
  await call('/api/study/share', { token: B.t, body: { tutor_email: T.email } });
  let d = (await call('/api/study/dashboard', { token: T.t })).j;
  const dA = d.students.find(s => s.id === A.id), dB = d.students.find(s => s.id === B.id);
  ok(d.students.length === 2 && dA.streak === 1 && dA.questions >= 2 && dA.mocks.length === 2 && dA.weak_topics.length >= 1 && dA.days_inactive === 0, 'dashboard: scores, weak topics, streak, last active per student');
  ok(dB.behind && dB.behind_reasons.includes('no activity yet') && d.behind >= 1 && d.students.every((s, i, a) => i === 0 || !s.behind || a[i - 1].behind), 'student with no activity is flagged as falling behind; behind students listed first');
  ok(dA.subjects.join() === 'maths', "dashboard carries each student's subjects");
  const lockedM = [...FULL.keys()].find(id => !freeIds.has(id));
  await call('/api/admin/users/' + encodeURIComponent(B.id), { token: AT, body: {} });
  ok((await call('/api/study/homework', { token: T.t, body: { student: B.id, subject: 'maths', question_ids: [lockedM] } })).status === 402, "homework can only use questions on the student's plan");
  const nonAuto = free.find(x => partsOf(FULL.get(x.id)).some(p => ['explain', 'show', 'proof'].includes(p.kind)));
  if (nonAuto) ok((await call('/api/study/homework', { token: T.t, body: { student: B.id, subject: 'maths', question_ids: [nonAuto.id] } })).status === 400, 'homework refuses questions that cannot be auto-marked');
  ok((await call('/api/study/homework', { token: T.t, body: { student: B.id, subject: 'maths', count: 3, due_at: '2020-01-01' } })).status === 400, 'past due date refused');
  ok((await call('/api/study/homework', { token: B.t, body: { student: A.id, subject: 'maths', count: 3 } })).status === 403, 'students cannot set homework');
  const hw = (await call('/api/study/homework', { token: T.t, body: { student: B.id, subject: 'maths', title: 'Fractions', count: 4, due_at: new Date(Date.now() + 3 * 864e5).toISOString() } })).j;
  ok(hw.ok && hw.questions === 4, 'tutor sets a 4-question homework');
  const bl = (await call('/api/study/homework', { token: B.t })).j.homework;
  ok(bl.length === 1 && bl[0].title === 'Fractions' && bl[0].tutor_email === T.email && bl[0].status === 'set', 'student sees the homework with due date and tutor');
  const ho = (await call('/api/study/homework/' + hw.id, { token: B.t })).j;
  ok(ho.questions.length === 4 && !JSON.stringify(ho.questions).includes('"answer"'), 'homework questions come without answers');
  ok((await call('/api/study/homework/' + hw.id, { token: A.t })).status === 404, "another student cannot open it");
  const hs = (await call('/api/study/homework/' + hw.id + '/submit', { token: B.t, body: { answers: rightAnswers(ho.questions) } })).j;
  ok(hs.ok && hs.score === hs.max && hs.max > 0 && hs.late === false, 'student hands in: auto-marked full marks, on time');
  ok((await call('/api/study/homework/' + hw.id + '/submit', { token: B.t, body: { answers: {} } })).status === 409, 'cannot hand in twice');
  const tl = (await call('/api/study/homework?student=' + B.id, { token: T.t })).j.homework;
  ok(tl[0].status === 'done' && tl[0].score === hs.max, 'result flows back to the tutor');
  d = (await call('/api/study/dashboard', { token: T.t })).j;
  const dB2 = d.students.find(s => s.id === B.id);
  ok(dB2.homework.done === 1 && dB2.streak === 1 && !dB2.behind_reasons.includes('no activity yet'), 'dashboard updates: homework done, streak started');
  const hw2 = (await call('/api/study/homework', { token: T.t, body: { student: B.id, subject: 'maths', count: 2 } })).j;
  ok((await call('/api/study/homework/' + hw2.id + '/cancel', { token: B.t, body: {} })).status === 403, 'students cannot cancel homework');
  ok((await call('/api/study/homework/' + hw2.id + '/cancel', { token: T.t, body: {} })).j.ok && (await call('/api/study/homework', { token: B.t })).j.homework.length === 1, 'tutor cancels; cancelled homework disappears for the student');
  const trep = (await call('/api/study/report/share', { token: T.t, body: { student: B.id } })).j;
  ok(trep.ok && (await call('/api/report/' + trep.token)).j.homework.done === 1, "tutor can make a parent link for a shared student");
  await call('/api/study/unshare', { token: B.t, body: { tutor_email: T.email } });
  ok((await call('/api/study/dashboard', { token: T.t })).j.students.length === 1, 'unsharing removes the student from the dashboard');
  ok((await call('/api/admin/demo-reset', { token: AT, body: {} })).status === 200, 'demo reset clears the Wave 3 tables too');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
console.log('\n' + pass + ' passed, ' + fail + ' failed');
srv.kill();
process.exit(fail ? 1 : 0);
