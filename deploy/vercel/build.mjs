// Vercel build (Build Output API v3). Runs on Vercel: fetches the app from GitHub (branch KMS_REF, default "accounts")
// WITHOUT the big data folders, then writes the static app shell + one Node function for /api/*.
// The AQA/original Maths PDFs and images are not deployed here; /api/file hands out short-lived links to file storage.
// Subject-bank question images are bundled into the function (a few MB) and served by /api/file after its access check.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, writeFileSync, rmSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const REPO = process.env.KMS_REPO || 'https://github.com/kinzaamjad35-dev/kinzas-maths-studio.git';
const REF = process.env.KMS_REF || 'accounts';
const sh = (c, o = {}) => execSync(c, { stdio: 'inherit', ...o });
rmSync('src', { recursive: true, force: true });
rmSync('.vercel/output', { recursive: true, force: true });
sh(`git clone --depth 1 --filter=blob:none --sparse --branch ${REF} ${REPO} src`);
sh(`git -C src sparse-checkout set --no-cone '/*' '!/data/*/' '/data/science/*/original_*.json' '/data/english/*/original_*.json' '/data/computing/*/original_*.json' '/data/business/*/original_*.json' '/data/humanities/*/original_*.json' '/data/social/*/original_*.json' '/data/statistics/*/original_*.json' '/data/practical/*/original_*.json' '/data/arts/*/original_*.json' '/data/languages/*/original_*.json' '/data/*/*/qimg/' '/data/*/*/img/'`);
sh('git -C src log -1 --format="building commit %h %s"');

const out = '.vercel/output', st = path.join(out, 'static'), fn = path.join(out, 'functions', 'api.func');
mkdirSync(st, { recursive: true }); mkdirSync(path.join(st, 'data'), { recursive: true }); mkdirSync(fn, { recursive: true });
for (const f of ['index.html', 'report.html', 'styles.css', 'icons.css', 'deck.css', 'icon.png', 'manifest.webmanifest', 'sw.js', 'codes.json']) cpSync(path.join('src', f), path.join(st, f));
for (const d of ['js', 'vendor', 'fonts']) cpSync(path.join('src', d), path.join(st, d), { recursive: true });
for (const f of ['edition.json', 'spec_student.json', 'videos.json']) if (existsSync(path.join('src/data', f))) cpSync(path.join('src/data', f), path.join(st, 'data', f));

cpSync('src/server', path.join(fn, 'server'), { recursive: true });
mkdirSync(path.join(fn, 'content'), { recursive: true });
for (const f of readdirSync('src/data').filter((x) => x.endsWith('.json'))) cpSync(path.join('src/data', f), path.join(fn, 'content', f));
// subject banks: data/<group>/<subject>/original_*.json (science, english, computing, business, humanities, social, statistics, practical, arts, languages, …)
for (const group of ['science', 'english', 'computing', 'business', 'humanities', 'social', 'statistics', 'practical', 'arts', 'languages']) for (const sub of existsSync(`src/data/${group}`) ? readdirSync(`src/data/${group}`) : []) {
  mkdirSync(path.join(fn, 'content', group, sub), { recursive: true });
  for (const f of readdirSync(path.join('src/data', group, sub)).filter((x) => x.endsWith('.json'))) cpSync(path.join('src/data', group, sub, f), path.join(fn, 'content', group, sub, f));
  // question images (small) ride along so the API can serve them after its free/paid check; PDFs are fetched on demand
  for (const d of ['qimg', 'img']) if (existsSync(path.join('src/data', group, sub, d))) cpSync(path.join('src/data', group, sub, d), path.join(fn, 'content', group, sub, d), { recursive: true });
}
cpSync('src/codes.json', path.join(fn, 'codes.json'));
sh('npm install --omit=dev --no-audit --no-fund', { cwd: path.join(fn, 'server') });
writeFileSync(path.join(fn, 'index.mjs'), `import { fileURLToPath } from 'node:url';
import path from 'node:path';
const here = path.dirname(fileURLToPath(import.meta.url));
process.env.CONTENT_DIR ||= path.join(here, 'content');
process.env.CODES_FILE ||= path.join(here, 'codes.json');
const { default: handler } = await import('./server/app.mjs');
export default function (req, res) {
  // routes send /api/<path> here as /api?__p=<path>; put the original path back
  const u = new URL(req.url, 'http://x');
  const p = u.searchParams.get('__p');
  if (p != null && !u.pathname.startsWith('/api/')) { u.searchParams.delete('__p'); req.url = '/api/' + p + (u.search || ''); }
  return handler(req, res);
}
`);
writeFileSync(path.join(fn, 'package.json'), JSON.stringify({ type: 'module' }));
writeFileSync(path.join(fn, '.vc-config.json'), JSON.stringify({ runtime: 'nodejs22.x', handler: 'index.mjs', launcherType: 'Nodejs', shouldAddHelpers: false, maxDuration: 60 }));
const sec = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' };
writeFileSync(path.join(out, 'config.json'), JSON.stringify({
  version: 3,
  routes: [
    // old host: permanent redirect to the RevisionBook address, same path and query
    { src: '^/(.*)$', has: [{ type: 'host', value: 'kinzas-maths-studio-preview\\.vercel\\.app' }], status: 308, headers: { Location: 'https://revisionbook.vercel.app/$1' } },
    { src: '^/(.*)$', headers: sec, continue: true },
    { src: '^/(|index\\.html|sw\\.js|codes\\.json|js/.*|styles\\.css)$', headers: { 'Cache-Control': 'no-cache' }, continue: true },
    { src: '^/api/(.*)$', dest: '/api?__p=$1' },
    { handle: 'filesystem' },
    { src: '^/data/.*$', status: 404, dest: '/404' },
  ],
}, null, 1));
console.log('build output ready');
