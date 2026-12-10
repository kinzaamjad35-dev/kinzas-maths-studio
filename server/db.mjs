// Database adapter. Production: Supabase Postgres via DATABASE_URL (pooler, prepare:false).
// Demo/tests: PGlite (Postgres compiled to WASM) in memory — same SQL, nothing to install.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { seed } from './seed.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
let ready = null;

async function open() {
  let q, kind;
  if (process.env.DATABASE_URL) {
    const postgres = (await import('postgres')).default;
    const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 3, idle_timeout: 20, connect_timeout: 10, onnotice: () => {} });
    q = async (text, params = []) => [...(await sql.unsafe(text, params))];
    kind = 'postgres';
  } else {
    const { PGlite } = await import('@electric-sql/pglite');
    const db = new PGlite(process.env.PGLITE_DIR || undefined);
    await db.waitReady;
    q = async (text, params = []) => (await db.query(text, params)).rows;
    q.exec = (text) => db.exec(text);
    kind = 'pglite';
  }
  const schema = readFileSync(path.join(here, 'schema.sql'), 'utf8');
  if (kind === 'pglite') await q.exec(schema);
  else for (const stmt of schema.split(/;\s*\n/).map(s => s.replace(/--.*$/gm, '').trim()).filter(Boolean)) await q(stmt);
  await seed(q);
  return { q, kind };
}

export function db() {
  if (!ready) ready = open().catch(e => { ready = null; throw e; });
  return ready;
}
export async function q(text, params) { return (await db()).q(text, params); }
export async function one(text, params) { return (await q(text, params))[0] || null; }
// tests only
export function _reset() { ready = null; }
