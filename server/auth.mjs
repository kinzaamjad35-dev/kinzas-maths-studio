// Who is calling? Supabase session (production), demo session (preview/tests), or a legacy access-code device.
import { readFileSync, existsSync } from 'node:fs';
import { q, one } from './db.mjs';
import { verify, sign, hashPw, checkPw, sha256, normCode, HttpError } from './util.mjs';
import crypto from 'node:crypto';

export const authMode = () => (process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY ? 'supabase' : 'demo');
export const adminEmails = () => (process.env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

// ---- legacy codes.json (the old access-code lock keeps working) ----
let codesCache = null, codesAt = 0;
export async function legacyCodes() {
  if (codesCache && Date.now() - codesAt < 60_000) return codesCache;
  let j = null;
  const file = process.env.CODES_FILE;
  try {
    if (file && existsSync(file)) j = JSON.parse(readFileSync(file, 'utf8'));
    else if (process.env.CODES_URL) j = await (await fetch(process.env.CODES_URL, { cache: 'no-store' })).json();
  } catch (e) { j = codesCache; }
  codesCache = j || { salt: '', codes: [] };
  codesAt = Date.now();
  return codesCache;
}
export async function legacyEntry(hash) {
  if (!/^[a-f0-9]{64}$/.test(hash || '')) return null;
  const c = await legacyCodes();
  const e = (c.codes || []).find(x => x.hash === hash);
  if (!e || (e.status && e.status !== 'active')) return null;
  return { type: e.type === 'full' ? 'full' : 'app', role: e.role === 'tutor' ? 'tutor' : 'student', hash, id: e.id };
}
export async function legacyHashForCode(code) {
  const c = await legacyCodes();
  return sha256(c.salt + '|code|' + normCode(code));
}

// ---- Supabase token check (cached for 60 s) ----
const sbCache = new Map();
async function supabaseUser(token) {
  const hit = sbCache.get(token);
  if (hit && hit.until > Date.now()) return hit.user;
  const r = await fetch(process.env.SUPABASE_URL.replace(/\/$/, '') + '/auth/v1/user', { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + token } });
  if (!r.ok) return null;
  const u = await r.json();
  const user = { id: u.id, email: String(u.email || '').toLowerCase(), name: (u.user_metadata && (u.user_metadata.full_name || u.user_metadata.name)) || '', provider: (u.app_metadata && u.app_metadata.provider) || 'email', verified: !!(u.email_confirmed_at || u.confirmed_at) };
  if (sbCache.size > 500) sbCache.clear();
  sbCache.set(token, { user, until: Date.now() + 60_000 });
  return user;
}

export async function ensureUser(u) {
  await q(`insert into kms.users(id,email,name,provider,last_seen) values($1,$2,$3,$4,now()) on conflict (id) do nothing`, [u.id, u.email, u.name || '', u.provider || '']);
  await q(`update kms.users set last_seen=now() where id=$1 and (last_seen is null or last_seen < now() - interval '6 hours')`, [u.id]);
  const isAdmin = u.verified !== false && adminEmails().includes(u.email);
  const ent = await one('select plan from kms.entitlements where user_id=$1', [u.id]);
  if (isAdmin && (!ent || ent.plan !== 'tutor'))
    await q(`insert into kms.entitlements(user_id,plan,subjects,ai,role,expires_at) values($1,'tutor','["*"]'::jsonb,true,'tutor',null)
             on conflict (user_id) do update set plan='tutor', subjects='["*"]'::jsonb, ai=true, role='tutor', expires_at=null, updated_at=now()`, [u.id]);
  else if (!ent) await q(`insert into kms.entitlements(user_id) values($1)`, [u.id]);
  return { ...u, isAdmin };
}

// Returns { kind:'account', user } | { kind:'legacy', legacy } | null
export async function identify(req, url) {
  const authz = req.headers['authorization'] || '';
  let token = authz.startsWith('Bearer ') ? authz.slice(7) : null;
  const ft = url && url.searchParams.get('t');
  if (!token && ft) {
    const f = verify(ft);
    if (f && f.typ === 'file') {
      if (f.legacy) { const l = await legacyEntry(f.legacy); return l ? { kind: 'legacy', legacy: l } : null; }
      const u = await one('select * from kms.users where id=$1', [f.uid]);
      return u ? { kind: 'account', user: { ...u, isAdmin: adminEmails().includes(u.email) } } : null;
    }
  }
  if (token) {
    let u = null;
    if (authMode() === 'supabase') u = await supabaseUser(token);
    else { const d = verify(token); if (d && d.typ === 'demo') u = { id: d.sub, email: d.email, name: d.name || '', provider: 'demo', verified: true }; }
    if (!u) throw new HttpError(401, 'SESSION', 'Your session has ended. Please sign in again.');
    return { kind: 'account', user: await ensureUser(u) };
  }
  const lh = req.headers['x-legacy-access'];
  if (lh) { const l = await legacyEntry(String(lh)); if (l) return { kind: 'legacy', legacy: l }; }
  return null;
}

// ---- demo auth (only when Supabase is not configured) ----
function demoOnly() { if (authMode() !== 'demo') throw new HttpError(404, 'NOT_FOUND', 'Not available'); }
const demoToken = (row, email, name) => sign({ typ: 'demo', sub: row, email, name }, 7 * 24 * 3600);
export async function demoSignup({ email, password, name }) {
  demoOnly();
  email = String(email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new HttpError(400, 'EMAIL', 'Please enter a valid email address.');
  if (String(password || '').length < 8) throw new HttpError(400, 'PASSWORD', 'Use at least 8 characters for your password.');
  if (await one('select 1 from kms.demo_auth where email=$1', [email])) throw new HttpError(409, 'EXISTS', 'An account with this email already exists. Please sign in.');
  if (adminEmails().includes(email)) throw new HttpError(409, 'EXISTS', 'An account with this email already exists. Please sign in.');
  const id = 'demo-' + crypto.randomUUID();
  await q('insert into kms.demo_auth(email,user_id,pw_hash) values($1,$2,$3)', [email, id, hashPw(password)]);
  await ensureUser({ id, email, name: name || '', provider: 'demo', verified: true });
  return { token: demoToken(id, email, name || '') };
}
export async function demoLogin({ email, password }) {
  demoOnly();
  email = String(email || '').trim().toLowerCase();
  await ensureDemoAdmins();
  const r = await one('select * from kms.demo_auth where email=$1', [email]);
  if (!r || !checkPw(String(password || ''), r.pw_hash)) throw new HttpError(401, 'LOGIN', 'Email or password is not right.');
  const u = await one('select name from kms.users where id=$1', [r.user_id]);
  return { token: demoToken(r.user_id, email, (u && u.name) || '') };
}
// Admin accounts for the demo are created from env (ADMIN_EMAILS + DEMO_ADMIN_PASSWORD), so nobody can sign up as an admin.
let adminsDone = false;
export async function ensureDemoAdmins() {
  if (adminsDone || authMode() !== 'demo') return;
  const pw = process.env.DEMO_ADMIN_PASSWORD;
  if (pw) for (const email of adminEmails()) {
    if (await one('select 1 from kms.demo_auth where email=$1', [email])) continue;
    const id = 'demo-admin-' + sha256(email).slice(0, 12);
    await q('insert into kms.demo_auth(email,user_id,pw_hash) values($1,$2,$3) on conflict do nothing', [email, id, hashPw(pw)]);
    await ensureUser({ id, email, name: email.split('@')[0], provider: 'demo', verified: true });
  }
  adminsDone = true;
}
export function _resetAuth() { adminsDone = false; codesCache = null; sbCache.clear(); }
