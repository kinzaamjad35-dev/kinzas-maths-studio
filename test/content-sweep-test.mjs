// Content sweep — every subject, every paper, every question: real question text and question images that actually load
// (free sample and tutor view), subject PDFs open; plus: a saved demo database that still has the retired Arabic row
// loads without it (and keeps its accounts), and the hint ladder for Original Mock Set 5 Paper 2F Q18. No browser.
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import { readFileSync, writeFileSync, mkdtempSync, existsSync, readdirSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const ADMIN = 'admin1@demo.test', ADMIN_PW = crypto.randomBytes(12).toString('hex');
const env = { ...process.env }; delete env.GEMINI_API_KEY; delete env.XAI_API_KEY;
const dir = mkdtempSync(path.join(os.tmpdir(), 'kms-sweep-'));
const SECRET = crypto.randomBytes(32).toString('hex');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
async function start() {
  const port = 8900 + Math.floor(Math.random() * 600);
  const srv = spawn('node', ['dev/serve.mjs'], { env: { ...env, AI_PROVIDER: 'mock', PORT: String(port), ADMIN_EMAILS: ADMIN, DEMO_ADMIN_PASSWORD: ADMIN_PW, DEMO_BLOB_DIR: dir, DEMO_SYNC_MS: '0', SERVER_SECRET: SECRET }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise(r => srv.stdout.on('data', d => /dev server/.test(d) && r()));
  return { srv, BASE: 'http://127.0.0.1:' + port };
}
let S = await start();
async function call(p, { token, body } = {}) {
  const h = {}; if (token) h.Authorization = 'Bearer ' + token; if (body) h['Content-Type'] = 'application/json';
  const r = await fetch(S.BASE + p, { method: body ? 'POST' : 'GET', headers: h, body: body ? JSON.stringify(body) : undefined, redirect: 'manual' });
  let j = null; try { j = await r.json(); } catch {}
  return { status: r.status, j };
}
const isImage = (b) => (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) || (b[0] === 0xff && b[1] === 0xd8) || /^<svg|^<\?xml/.test(b.subarray(0, 5).toString());
async function fetchFile(rel, ft) {   // follows /api/file (served here, or redirected to file storage) like the browser's <img>
  const r = await fetch(S.BASE + '/api/file?path=' + encodeURIComponent(rel) + '&t=' + encodeURIComponent(ft), { redirect: 'follow' });
  const b = Buffer.from(await r.arrayBuffer());
  return { status: r.status, type: r.headers.get('content-type') || '', b };
}
async function pool(items, n, fn) { const out = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } })); return out; }
const realText = (t) => typeof t === 'string' && t.replace(/\[diagram\]|\s/g, '').length >= 8;
try {
  // every subject bank in the repo, plus Maths
  const banks = [];
  for (const g of readdirSync('data', { withFileTypes: true }).filter(d => d.isDirectory())) for (const s of readdirSync(path.join('data', g.name), { withFileTypes: true }).filter(d => d.isDirectory()))
    if (existsSync(path.join('data', g.name, s.name, 'original_questions.json'))) banks.push({ group: g.name, id: s.name, pre: g.name + '/' + s.name + '/' });
  banks.push({ group: '', id: 'maths', pre: '' });
  const cat = (await call('/api/catalog')).j;
  ok(cat.subjects.length === 30 && !cat.subjects.some(s => s.id === 'arabic'), 'catalogue: 30 subjects, no Arabic (' + cat.subjects.length + ')');
  ok(banks.length === 30 && banks.every(b => cat.subjects.some(s => s.id === b.id && s.available)), 'every bank in the repo (' + banks.length + ') is an available catalogue subject');
  // repo data: every question in every bank has real text, and every image it names exists
  let qn = 0, noText = [], missing = [];
  for (const b of banks) {
    const qs = JSON.parse(readFileSync('data/' + b.pre + 'original_questions.json', 'utf8'));
    for (const q of qs) { qn++; if (!realText(q.text)) noText.push(q.id); for (const im of q.images || []) if (!existsSync('data/' + (b.pre ? im : im))) missing.push(im); }
  }
  ok(noText.length === 0, 'every question in every bank has real question text (' + qn + ' questions)' + (noText.length ? ' — missing: ' + noText.slice(0, 5).join(', ') : ''));
  ok(missing.length === 0, 'every question image named in the banks exists in the repo' + (missing.length ? ' — missing: ' + missing.slice(0, 5).join(', ') : ''));

  const pw = crypto.randomBytes(9).toString('hex'), rnd = crypto.randomBytes(3).toString('hex');
  const T = (await call('/api/auth/signup', { body: { email: 'sweep-' + rnd + '@demo.test', password: pw, name: 'Sweep' } })).j.token;
  const AT = (await call('/api/auth/login', { body: { email: ADMIN, password: ADMIN_PW } })).j.token;
  const sft = (await call('/api/me', { token: T })).j.fileToken, aft = (await call('/api/me', { token: AT })).j.fileToken;
  ok(!!sft && !!aft, 'student and tutor get file tokens');
  for (const [who, tok, ft] of [['free sample', T, sft], ['tutor', AT, aft]]) {
    let qs = 0, imgs = 0; const bad = [], badText = [];
    for (const b of banks) {
      const served = (await call('/api/content/' + b.pre + 'original_questions.json', { token: tok })).j;
      if (!Array.isArray(served) || !served.length) { bad.push(b.id + ': no questions served'); continue; }
      const list = [];
      for (const q of served) { qs++; if (!realText(q.text)) badText.push(q.id); for (const im of q.images || []) list.push(im); }
      imgs += list.length;
      const res = await pool(list, 16, async (im) => ({ im, r: await fetchFile(im, ft) }));
      for (const { im, r } of res) if (r.status !== 200 || !/^image\//.test(r.type) || !isImage(r.b)) bad.push(im + ' → ' + r.status + ' ' + r.type);
    }
    ok(badText.length === 0, who + ': every served question has real text (' + qs + ' questions, 30 subjects)' + (badText.length ? ' — ' + badText.slice(0, 5).join(', ') : ''));
    ok(bad.length === 0 && imgs > 0, who + ': every question image loads as a real image (' + imgs + ' images)' + (bad.length ? ' — ' + bad.length + ' broken, e.g. ' + bad.slice(0, 4).join(' | ') : ''));
  }
  // the exact report: Chemistry C3, Original Mock Set 1 Paper 1H, Q5–Q7, as a free student
  const chem = (await call('/api/content/science/chemistry/original_questions.json', { token: T })).j;
  const c3 = chem.filter(q => q.paper === 'chem-s01-1H' && [5, 6, 7].includes(q.n));
  ok(c3.length === 3 && c3.every(q => realText(q.text) && q.images.length > 0), 'Chemistry Set 1 Paper 1H Q5–7 are in the free sample with text and images');
  const c3r = await Promise.all(c3.flatMap(q => q.images).map(im => fetchFile(im, sft)));
  ok(c3r.every(r => r.status === 200 && r.type === 'image/png' && isImage(r.b)), 'Chemistry Set 1 Paper 1H Q5–7 images load for a free student');
  // locked images stay locked; bank PDFs open (free paper for the student, a locked one for the tutor)
  const fullChem = JSON.parse(readFileSync('data/science/chemistry/original_questions.json', 'utf8'));
  const lockedQ = fullChem.find(q => !chem.some(x => x.id === q.id) && (q.images || []).length);
  ok((await fetchFile(lockedQ.images[0], sft)).status === 402, 'a locked Chemistry question image is still refused to a free student');
  ok((await fetch(S.BASE + '/api/file?path=' + encodeURIComponent(lockedQ.images[0]))).status === 401, 'question images need a sign-in');
  const pdfBad = [];
  for (const b of banks.filter(b => b.pre)) {
    const sp = (await call('/api/content/' + b.pre + 'original_papers.json', { token: T })).j;
    const free = sp.papers.find(p => !p.locked), lockedP = sp.papers.find(p => p.locked) || free;
    for (const [tok, f] of [[T, free.files.QP], [AT, lockedP.files.MS]]) {
      const u = await call('/api/file-url?path=' + encodeURIComponent(f), { token: tok });
      if (u.status !== 200) { pdfBad.push(f + ' url ' + u.status); continue; }
      const r = await fetch(new URL(u.j.url, S.BASE));
      const by = Buffer.from(await r.arrayBuffer());
      if (r.status !== 200 || !/pdf/.test(r.headers.get('content-type') || '') || by.subarray(0, 4).toString() !== '%PDF') pdfBad.push(f + ' ' + r.status);
    }
  }
  ok(pdfBad.length === 0, 'every subject: a free question paper (student) and a locked mark scheme (tutor) open as real PDFs' + (pdfBad.length ? ' — ' + pdfBad.slice(0, 4).join(' | ') : ''));
  // hint ladder: Original Mock Set 5 Paper 2F Q18
  const hs = [];
  for (const lv of [1, 2, 3]) hs.push((await call('/api/study/hint?subject=maths&q=orig-s05-2F-q18&level=' + lv, { token: AT })));
  ok(hs.every(r => r.status === 200), 'hint ladder for Set 5 Paper 2F Q18 answers at levels 1–3');
  const steps = hs[2].j && hs[2].j.steps || [];
  ok(steps.length === 3 && steps.every(s => JSON.stringify(s).length > 30), 'level 3 gives three non-empty steps (nudge, strategy, worked solution)');
  ok(/Pythagoras/.test(JSON.stringify(steps[0])) && /sqrt/.test(JSON.stringify(steps[2])), 'the steps carry the real nudge and the worked solution');

  // saved demo database with the retired Arabic row: loads without it, keeps everything else
  S.srv.kill(); await new Promise(r => setTimeout(r, 300));
  const f = path.join(dir, 'state.json');
  const snap = JSON.parse(readFileSync(f, 'utf8'));
  const tmpl = snap.tables.subjects.find(s => s.id === 'chemistry');
  snap.tables.subjects.push({ ...tmpl, id: 'arabic', name: 'Arabic' });
  const users = snap.tables.users.length;
  writeFileSync(f, JSON.stringify(snap));
  S = await start();
  const cat2 = (await call('/api/catalog')).j;
  ok(cat2.subjects.length === 30 && !cat2.subjects.some(s => s.id === 'arabic'), 'a saved demo database that still has Arabic loads without it (30 subjects)');
  const back = await call('/api/auth/login', { body: { email: 'sweep-' + rnd + '@demo.test', password: pw } });
  ok(back.status === 200 && !!back.j.token, 'the saved demo accounts are kept (student signs back in)');
  ok(users > 0 && (await call('/api/me', { token: back.j.token })).status === 200, 'demo data was not reset');
} catch (e) { fail++; console.log('FAIL exception', e.stack); }
S.srv.kill(); rmSync(dir, { recursive: true, force: true });
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
