// Checks the production (Supabase) sign-in path against a fake Supabase Auth server. No real keys involved.
import http from 'node:http';
import { spawn } from 'node:child_process';
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : fail++; console.log(c ? 'PASS' : 'FAIL', m); };
// fake GoTrue: token "tok:<email>:<verified>" → user
const fake = http.createServer((req, res) => {
  const t = (req.headers.authorization || '').replace('Bearer ', '');
  if (req.url !== '/auth/v1/user' || req.headers.apikey !== 'anon-test' || !t.startsWith('tok:')) { res.statusCode = 401; return res.end('{}'); }
  const [, email, v] = t.split(':');
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify({ id: 'sb-' + email, email, email_confirmed_at: v === '1' ? new Date().toISOString() : null, user_metadata: { full_name: 'X' }, app_metadata: { provider: 'google' } }));
}).listen(18791);
const env = { ...process.env, PORT: '18792', SUPABASE_URL: 'http://127.0.0.1:18791', SUPABASE_ANON_KEY: 'anon-test', ADMIN_EMAILS: 'boss@x.kms', AI_PROVIDER: 'mock' };
delete env.GEMINI_API_KEY;
const srv = spawn('node', ['dev/serve.mjs'], { env, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise(r => srv.stdout.on('data', d => /dev server/.test(d) && r()));
const B = 'http://127.0.0.1:18792';
const get = async (p, tok, body) => { const r = await fetch(B + p, { method: body ? 'POST' : 'GET', headers: { ...(tok ? { Authorization: 'Bearer ' + tok } : {}), 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }); return { s: r.status, j: await r.json().catch(() => null) }; };
try {
  const c = (await get('/api/config')).j;
  ok(c.mode === 'supabase' && c.supabaseUrl && c.supabaseAnonKey === 'anon-test', 'config hands the browser the Supabase URL + public anon key only');
  ok((await get('/api/auth/signup', null, { email: 'a@b.cd', password: '12345678' })).s === 404, 'demo sign-up is switched off in Supabase mode');
  const me = (await get('/api/me', 'tok:student@x.kms:1')).j;
  ok(me.kind === 'account' && me.ent.plan === 'free', 'Supabase user → account on Free');
  ok((await get('/api/me', 'bad-token')).s === 401, 'invalid Supabase token refused');
  const boss = (await get('/api/me', 'tok:boss@x.kms:1')).j;
  ok(boss.user.isAdmin && boss.ent.role === 'tutor', 'verified admin email → admin + tutor');
  const fakeBoss = await get('/api/admin/overview', 'tok:boss@x.kms:0');
  ok(fakeBoss.s === 403 || fakeBoss.s === 200 && false, 'unverified email cannot become admin');
} catch (e) { fail++; console.log('FAIL', e.stack); }
console.log(`${pass} passed, ${fail} failed`);
srv.kill(); fake.close(); process.exit(fail ? 1 : 0);
