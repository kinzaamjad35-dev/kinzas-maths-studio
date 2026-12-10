import crypto from 'node:crypto';
export const b64u = (b) => Buffer.from(b).toString('base64url');
export const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
let devSecret = null;
export function secret() {
  const s = process.env.SERVER_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.VERCEL_ENV === 'production' || process.env.REQUIRE_SECRET) throw new Error('SERVER_SECRET is not set');
  return devSecret || (devSecret = crypto.randomBytes(32).toString('hex'));
}
export function sign(payload, ttlSec) {
  const body = { ...payload, exp: Math.floor(Date.now() / 1000) + ttlSec };
  const h = b64u(JSON.stringify({ alg: 'HS256', typ: 'JWT' })), p = b64u(JSON.stringify(body));
  const sig = crypto.createHmac('sha256', secret()).update(h + '.' + p).digest('base64url');
  return h + '.' + p + '.' + sig;
}
export function verify(tok) {
  if (typeof tok !== 'string') return null;
  const [h, p, s] = tok.split('.');
  if (!h || !p || !s) return null;
  const want = crypto.createHmac('sha256', secret()).update(h + '.' + p).digest('base64url');
  const a = Buffer.from(s), b = Buffer.from(want);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const body = JSON.parse(Buffer.from(p, 'base64url').toString());
    if (!body.exp || body.exp < Date.now() / 1000) return null;
    return body;
  } catch { return null; }
}
export function hashPw(pw) {
  const salt = crypto.randomBytes(16);
  const k = crypto.scryptSync(pw, salt, 32, { N: 16384, r: 8, p: 1 });
  return 'scrypt$' + salt.toString('hex') + '$' + k.toString('hex');
}
export function checkPw(pw, stored) {
  const [, salt, k] = String(stored).split('$');
  if (!salt || !k) return false;
  const got = crypto.scryptSync(pw, Buffer.from(salt, 'hex'), 32, { N: 16384, r: 8, p: 1 });
  return crypto.timingSafeEqual(got, Buffer.from(k, 'hex'));
}
export function monthKey(d = new Date()) {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit' }).formatToParts(d);
  return p.find(x => x.type === 'year').value + '-' + p.find(x => x.type === 'month').value;
}
export function addMonths(date, n) {
  const d = new Date(date);
  const day = d.getUTCDate();
  d.setUTCMonth(d.getUTCMonth() + n);
  if (d.getUTCDate() < day) d.setUTCDate(0);
  return d;
}
export function randomCode(len = 10) {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const b = crypto.randomBytes(len);
  let s = '';
  for (let i = 0; i < len; i++) s += A[b[i] % A.length];
  return s.slice(0, 5) + '-' + s.slice(5);
}
export const normCode = (c) => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export class HttpError extends Error { constructor(status, code, message, extra) { super(message); this.status = status; this.code = code; this.extra = extra; } }
