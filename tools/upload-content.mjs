// Upload the paid files (AQA PDFs/images and the original mock papers) to a PRIVATE Supabase Storage bucket.
// Usage: SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… CONTENT_BUCKET=content node tools/upload-content.mjs [--dry]
// Skips files that are already there. Never prints the key.
import { readdirSync, statSync, readFileSync } from 'node:fs';
import path from 'node:path';
const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, CONTENT_BUCKET = 'content' } = process.env;
const dry = process.argv.includes('--dry');
if (!dry && (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY)) { console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY'); process.exit(1); }
const base = (SUPABASE_URL || '').replace(/\/$/, '') + '/storage/v1';
const H = { apikey: SUPABASE_SERVICE_ROLE_KEY, Authorization: 'Bearer ' + SUPABASE_SERVICE_ROLE_KEY };
const root = path.resolve('data');
const dirs = ['pdfs', 'qimg', 'original/pdfs', 'original/qimg', 'science', 'english', 'computing', 'business', 'humanities', 'social', 'statistics', 'practical', 'arts', 'languages'];   // subject banks: <group>/<subject>/{pdfs,qimg,img}
const walk = (d) => readdirSync(d).flatMap((f) => { const p = path.join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = dirs.flatMap((d) => { try { return walk(path.join(root, d)); } catch { return []; } }).filter((f) => !f.endsWith('.json'));
const mb = files.reduce((s, f) => s + statSync(f).size, 0) / 1e6;
console.log(`${files.length} files, ${mb.toFixed(0)} MB → bucket "${CONTENT_BUCKET}" (private)`);
if (dry) process.exit(0);
// make sure the bucket exists and is private
const mk = await fetch(base + '/bucket', { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ id: CONTENT_BUCKET, name: CONTENT_BUCKET, public: false }) });
if (!mk.ok && mk.status !== 409 && mk.status !== 400) { console.error('Could not create bucket:', mk.status, await mk.text()); process.exit(1); }
let done = 0, skipped = 0, failed = 0;
const type = (f) => (f.endsWith('.pdf') ? 'application/pdf' : f.endsWith('.png') ? 'image/png' : f.endsWith('.svg') ? 'image/svg+xml' : f.endsWith('.jpg') ? 'image/jpeg' : 'application/octet-stream');
async function one(f) {
  const rel = path.relative(root, f).split(path.sep).join('/');
  const r = await fetch(`${base}/object/${CONTENT_BUCKET}/${rel.split('/').map(encodeURIComponent).join('/')}`, { method: 'POST', headers: { ...H, 'Content-Type': type(f), 'x-upsert': 'false', 'cache-control': '86400' }, body: readFileSync(f) });
  if (r.ok) done++; else if (r.status === 409 || r.status === 400) skipped++; else { failed++; console.error('failed', rel, r.status); }
}
const queue = [...files];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await one(queue.shift()); }));
console.log(`uploaded ${done}, already there ${skipped}, failed ${failed}`);
process.exit(failed ? 1 : 0);
