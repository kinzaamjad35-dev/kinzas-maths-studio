// Content served by entitlement. AQA material (papers/questions/spec, pdfs/, qimg/) only ever goes to tutors.
import { readFileSync, existsSync } from 'node:fs';
import { BANKS, bankOf, bankPrefix } from './banks.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settings, hasSubject } from './ent.mjs';
import { HttpError } from './util.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const dir = () => process.env.CONTENT_DIR || path.join(here, '..', 'data');
const cache = new Map();
function load(f) {
  if (!cache.has(f)) cache.set(f, JSON.parse(readFileSync(path.join(dir(), f), 'utf8')));
  return cache.get(f);
}
const TUTOR_ONLY = new Set(['spec.json', 'papers.json', 'questions.json']);
const OPEN = new Set(['spec_student.json', 'videos.json', 'edition.json']);
const isTutor = (ent) => ent && ent.role === 'tutor';
const mathsFull = (ent) => hasSubject(ent, 'maths');

// Free sample: every question of the first N mock sets + the first few questions of each topic.
const sampleCache = new Map();
async function sample(prefix = '') {
  const st = await settings();
  const key = st.free_per_topic + ':' + st.free_mock_sets;
  const hit = sampleCache.get(prefix);
  if (hit && hit.key === key) return hit;
  const qs = load(prefix + 'original_questions.json'), papers = load(prefix + 'original_papers.json').papers || [];
  const setOf = new Map(papers.map(p => [p.id, p.set]));
  const freeSet = (pid) => (setOf.get(pid) || 99) <= Number(st.free_mock_sets || 0);
  const perUnit = new Map(), ids = new Set();
  const topicExtras = prefix === '';   // subject banks: the free sample is the free mock set(s) only
  for (const x of qs) {
    if (freeSet(x.paper)) { ids.add(x.id); continue; }
    if (!topicExtras) continue;
    const u = (x.units || [])[0] || 'other';
    const n = perUnit.get(u) || 0;
    if (n < Number(st.free_per_topic || 0)) { perUnit.set(u, n + 1); ids.add(x.id); }
  }
  const files = new Set();
  for (const x of qs) if (ids.has(x.id)) for (const im of x.images || []) files.add(im);
  for (const p of papers) if (freeSet(p.id)) for (const f of Object.values(p.files || {})) files.add(f);
  for (const p of papers) if (freeSet(p.id)) for (const f of p.source_images || []) files.add(f);
  const out = { key, ids, files, freeSet };
  sampleCache.set(prefix, out);
  return out;
}

// ---- Original subject banks (science: Biology 8461, Chemistry 8462, Physics 8463; english: English Language 8700, English Literature 8702; computing: Computer Science 8525; business: Business 8132, Economics 8136; humanities: History 8145, Geography 8035, Religious Studies A 8062; social: Psychology 8182, Sociology 8192, Citizenship Studies 8100): data/<group>/<subject>/...
const sciFull = (ent, s) => isTutor(ent) || hasSubject(ent, s);
// a locked paper keeps its listing but never its reading sources
const lockPaper = (p) => { const { sources, source_images, ...rest } = p; return { ...rest, locked: true, label: '🔒 ' + p.label }; };
async function bankContent(subject, file, ent) {
  const prefix = bankPrefix(subject);
  if (file === 'original_questions.json') {
    if (sciFull(ent, subject)) return load(prefix + file);
    const s = await sample(prefix);
    return load(prefix + file).filter(x => s.ids.has(x.id));
  }
  const d = load(prefix + file);
  if (sciFull(ent, subject)) return d;
  const s = await sample(prefix);
  return { ...d, papers: (d.papers || []).map(p => (s.freeSet(p.id) ? p : lockPaper(p))) };
}

export async function content(file, ent) {
  const sm = /^([a-z]+)\/([a-z-]+)\/(original_questions|original_papers)\.json$/.exec(file);
  if (sm) {
    if (!bankOf(sm[1], sm[2])) throw new HttpError(404, 'NOT_FOUND', 'Not found');
    return bankContent(sm[2], sm[3] + '.json', ent);
  }
  if (!/^[a-z_]+\.json$/.test(file)) throw new HttpError(404, 'NOT_FOUND', 'Not found');
  if (OPEN.has(file)) return load(file);
  if (TUTOR_ONLY.has(file)) {
    if (!isTutor(ent)) throw new HttpError(403, 'TUTOR_ONLY', 'This is only available to tutor accounts.');
    return load(file);
  }
  if (file === 'original_questions.json') {
    if (mathsFull(ent)) return load(file);
    const s = await sample();
    return load(file).filter(x => s.ids.has(x.id));
  }
  if (file === 'original_papers.json') {
    const d = load(file);
    if (mathsFull(ent)) return d;
    const s = await sample();
    return { ...d, papers: (d.papers || []).map(p => (s.freeSet(p.id) ? p : { ...p, locked: true, label: '🔒 ' + p.label })) };
  }
  throw new HttpError(404, 'NOT_FOUND', 'Not found');
}

// Can this identity open this data file? Returns the path or throws LOCKED / TUTOR_ONLY.
export async function fileCheck(p, ent) {
  p = String(p || '').replace(/^\/+/, '');
  if (!p || p.includes('..') || !/^[A-Za-z0-9_./-]+$/.test(p)) throw new HttpError(400, 'PATH', 'Bad file');
  if (/^original\//.test(p)) {
    if (mathsFull(ent)) return p;
    const s = await sample();
    if (s.files.has(p)) return p;
    throw new HttpError(402, 'LOCKED', 'This is part of the full Maths plan. Unlock Maths to open it.', { subject: 'maths' });
  }
  const sm = /^([a-z]+)\/([a-z-]+)\/(pdfs|qimg|img)\/[A-Za-z0-9_.-]+$/.exec(p);
  if (sm && BANKS[sm[2]]) {
    const sub = bankOf(sm[1], sm[2]);
    if (!sub) throw new HttpError(404, 'NOT_FOUND', 'Not found');
    if (sciFull(ent, sub)) return p;
    const s = await sample(bankPrefix(sub));
    if (s.files.has(p)) return p;
    const name = BANKS[sub].name;
    throw new HttpError(402, 'LOCKED', `This is part of the full ${name} plan. Unlock ${name} to open it.`, { subject: sub });
  }
  if (/^(pdfs|qimg)\//.test(p)) {
    if (isTutor(ent)) return p;
    throw new HttpError(403, 'TUTOR_ONLY', 'This is only available to tutor accounts.');
  }
  throw new HttpError(404, 'NOT_FOUND', 'Not found');
}

// Where the bytes come from: a private Supabase Storage bucket (signed 1-hour URL), or — demo only — the public site.
export async function fileUrl(p) {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CONTENT_BUCKET } = process.env;
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY && CONTENT_BUCKET) {
    const base = SUPABASE_URL.replace(/\/$/, '');
    const r = await fetch(`${base}/storage/v1/object/sign/${CONTENT_BUCKET}/${p.split('/').map(encodeURIComponent).join('/')}`, {
      method: 'POST', headers: { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: 'Bearer ' + SUPABASE_SERVICE_ROLE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ expiresIn: 3600 }),
    });
    if (!r.ok) throw new HttpError(502, 'STORAGE', 'Could not open the file right now.');
    const j = await r.json();
    return base + '/storage/v1' + (j.signedURL || j.signedUrl);
  }
  const base = (process.env.CONTENT_BASE_URL || '').replace(/\/$/, '');
  if (!base) throw new HttpError(500, 'CONFIG', 'Content storage is not configured.');
  return base + '/data/' + p;
}
// Subject-bank files (science/…, english/…, …) are not on the public site, so in demo mode (no storage bucket)
// this server hands out the bytes itself, after fileCheck: the bundled copy if present, else the repo's own file.
export const BANK_PATH = /^([a-z]+)\/([a-z-]+)\/(pdfs|qimg|img)\/[A-Za-z0-9_.-]+$/;
export const storageOn = () => !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.CONTENT_BUCKET);
export const servesLocally = (p) => !storageOn() && BANK_PATH.test(p);
const TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', svg: 'image/svg+xml', webp: 'image/webp', gif: 'image/gif', pdf: 'application/pdf' };
export const typeOf = (p) => TYPES[(p.split('.').pop() || '').toLowerCase()] || 'application/octet-stream';
export async function fileBytes(p) {
  const local = path.join(dir(), p);
  if (existsSync(local)) return readFileSync(local);
  const base = (process.env.BANK_FILES_URL || `https://raw.githubusercontent.com/kinzaamjad35-dev/kinzas-maths-studio/${process.env.KMS_REF || 'accounts'}/data`).replace(/\/$/, '');
  let r;
  try { r = await fetch(base + '/' + p); } catch { throw new HttpError(502, 'STORAGE', 'Could not open the file right now.'); }
  if (r.status === 404) throw new HttpError(404, 'NOT_FOUND', 'Not found');
  if (!r.ok) throw new HttpError(502, 'STORAGE', 'Could not open the file right now.');
  return Buffer.from(await r.arrayBuffer());
}
export function _resetContent() { cache.clear(); sampleCache.clear(); }
