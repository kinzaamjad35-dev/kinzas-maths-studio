// Demo/preview only: keeps the in-memory PGlite database in a private Vercel Blob (one small JSON snapshot),
// so every server instance sees the same accounts and nothing is lost on a cold start.
// Production uses Supabase Postgres (DATABASE_URL) and never touches this file.
const PATH = 'demo/state.json';
const TABLES = ['users', 'entitlements', 'plans', 'settings', 'subjects', 'payments', 'unlock_codes', 'ai_usage', 'legacy_conversions', 'demo_auth', 'study_attempts', 'mistakes', 'hint_uses', 'study_plans', 'tutor_shares', 'mocks', 'study_activity', 'flash_progress', 'warmups', 'urdu_cache', 'photo_marks', 'report_links', 'homework'];
const SEQS = [['payments', 'id'], ['unlock_codes', 'id'], ['ai_usage', 'id'], ['study_attempts', 'id'], ['mistakes', 'id'], ['hint_uses', 'id'], ['mocks', 'id'], ['photo_marks', 'id'], ['report_links', 'id'], ['homework', 'id']];
export const persistOn = () => !process.env.DATABASE_URL && !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.DEMO_BLOB_DIR) && process.env.DEMO_PERSIST !== '0';
let etag = null, checkedAt = 0, blob = null;
const sdk = async () => (blob ||= process.env.DEMO_BLOB_DIR ? fileBlob(process.env.DEMO_BLOB_DIR) : await import('@vercel/blob'));
// tests: the same interface backed by a local folder, so two local server processes can share state like two Vercel instances
function fileBlob(dir) {
  return import('node:fs').then((fs) => {
    const f = dir + '/state.json';
    const tag = () => (fs.existsSync(f) ? String(fs.statSync(f).mtimeMs) : null);
    return {
      async get(p, o) { const t = tag(); if (!t) return null; if (o.ifNoneMatch === t) return { statusCode: 304, stream: null, blob: { etag: t } }; return { statusCode: 200, stream: new Response(fs.readFileSync(f)).body, blob: { etag: t } }; },
      async put(p, body) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(f + '.tmp', body); fs.renameSync(f + '.tmp', f); return { etag: tag() }; },
    };
  });
}

async function restore(raw, q) {
  const snap = JSON.parse(raw);
  await q('begin');
  try {
    for (const t of [...TABLES].reverse()) await q(`delete from kms.${t}`);
    for (const t of TABLES) {
      const rows = snap.tables[t] || [];
      if (rows.length) await q(`insert into kms.${t} select * from json_populate_recordset(null::kms.${t}, $1::json)`, [JSON.stringify(rows)]);
    }
    // Arabic was retired from the catalogue; older saved snapshots still carry its row, so drop it on every load (nothing else is reset).
    await q("delete from kms.subjects where id = 'arabic'");
    for (const [t, c] of SEQS) await q(`select setval(pg_get_serial_sequence('kms.${t}','${c}'), coalesce((select max(${c}) from kms.${t}), 0) + 1, false)`);
    await q('commit');
  } catch (e) { await q('rollback'); throw e; }
}
// Pull the latest snapshot if another instance changed it (checked at most once a second per instance).
export async function syncIn(q, force = false) {
  if (!persistOn() || (!force && Date.now() - checkedAt < Number(process.env.DEMO_SYNC_MS ?? 1000))) return false;
  checkedAt = Date.now();
  try {
    const { get } = await sdk();
    const r = await get(PATH, { access: 'private', useCache: false, ...(etag ? { ifNoneMatch: etag } : {}) });
    if (!r || r.statusCode === 304) return false;
    const raw = await new Response(r.stream).text();
    await restore(raw, q);
    etag = r.blob.etag;
    return true;
  } catch (e) { console.error('[persist] load failed', e.message); return false; }
}
export async function flush(q) {
  if (!persistOn()) return;
  try {
    const tables = {};
    for (const t of TABLES) tables[t] = (await q(`select coalesce(json_agg(x), '[]'::json) as j from kms.${t} x`))[0].j;
    const { put } = await sdk();
    const r = await put(PATH, JSON.stringify({ v: 1, at: new Date().toISOString(), tables }), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 });
    etag = r.etag || null;
    checkedAt = Date.now();
  } catch (e) { console.error('[persist] save failed', e.message); }
}
