// Content validator: no negative number raised to a power without brackets (e.g. "-4^2", "−3²", "-3^{2}"),
// which reads as -(4^2). It must be written "(-4)^2". Sweeps every JSON content file of every subject bank.
// Run: node test/negpow-test.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const SUP = '²³⁴⁵⁶⁷⁸⁹';
const POW = '(?:\\^\\s*\\{?\\s*(?:\\d+|[a-zA-Z])\\s*\\}?|\\*\\*\\s*\\d+|[' + SUP + '])';
const NUM = '[-−–]\\s*\\d+(?:\\.\\d+)?\\s*' + POW;
// unary minus: straight after an operator, "=", "(", "{", "[", "\\sqrt{", or at the start of the text / of a $…$ span
const AFTER_OP = new RegExp('(?:(?<=[+\\-=(,{\\[×*/÷])|(?<=\\\\sqrt\\{)|(?<=\\\\left\\()|^)\\s*' + NUM, 'g');
const SPAN_START = new RegExp('\\$\\s*' + NUM, 'g');

// Quoted mistakes that deliberately show the wrong notation (teaching points about the misconception), left as written.
const ALLOWED = [
  { file: 'data/spec.json', path: '.units[20].misconceptions[1]' },
  { file: 'data/spec_student.json', path: '.units[20].misconceptions[1]' },
];

export function findUnbracketed(text) {
  const out = [];
  for (const re of [AFTER_OP, SPAN_START]) for (const m of text.matchAll(re)) out.push({ at: m.index, hit: m[0].trim(), context: text.slice(Math.max(0, m.index - 30), m.index + m[0].length + 20) });
  return out;
}

function* walk(o, p) {
  if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) yield* walk(o[i], p + '[' + i + ']'); }
  else if (o && typeof o === 'object') { for (const k of Object.keys(o)) yield* walk(o[k], p + '.' + k); }
  else if (typeof o === 'string') yield [p, o];
}
function jsonFiles(dir) {
  const out = [];
  for (const n of readdirSync(dir)) { const f = path.join(dir, n); if (statSync(f).isDirectory()) out.push(...jsonFiles(f)); else if (n.endsWith('.json')) out.push(f); }
  return out;
}

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };

// the checker itself
const bad = ['$\\sqrt{3^2 + -4^2} = 5$', '$r^2 = -3^2 + -4^2 = 25$', '$-12^2 + 5^2$', '(-3² = −9)', 'x = -2^{3}', 'a + -1.5^2', '\\sqrt{-5^2 + 12^2}', '-4² = 16'];
const good = ['$\\sqrt{3^2 + (-4)^2} = 5$', '11.7² − 6.1²', 'cos F = (7² + 9² − 9²)', 'nth term $= - n^{2} + 2 n - 8$', 'y = x^{3} - x^{2} - 2', 'v² − 10² = 2 × 2.5 × 60', '(−3)² = 9', 'Working out (−2)³ as 8', 'y = -x²', 'a² − b²', '(2n+1)² − (2n−1)²', 'from (0, 0) to (4, -3)'];
ok(bad.every((s) => findUnbracketed(s).length > 0), 'checker catches unbracketed negative bases (' + bad.filter((s) => !findUnbracketed(s).length).map((s) => JSON.stringify(s)).join(', ') + ')');
ok(good.every((s) => findUnbracketed(s).length === 0), 'checker leaves subtraction, bracketed bases and "-n²" alone (' + good.filter((s) => findUnbracketed(s).length).map((s) => JSON.stringify(s)).join(', ') + ')');

const files = [...jsonFiles('data'), ...jsonFiles('server').filter((f) => !/package/.test(f))];
const subjects = new Set(files.filter((f) => /original_questions\.json$/.test(f)).map((f) => f));
let strings = 0; const problems = [];
for (const f of files) {
  let j; try { j = JSON.parse(readFileSync(f, 'utf8')); } catch { continue; }
  for (const [p, s] of walk(j, '')) {
    strings++;
    const hits = findUnbracketed(s);
    if (hits.length && !ALLOWED.some((a) => a.file === f && a.path === p)) problems.push(f + ' ' + p + ' | ' + hits.map((h) => h.context.replace(/\n/g, ' ')).join(' || '));
  }
}
ok(subjects.size >= 30, 'all subject banks scanned (' + subjects.size + ' question banks, ' + files.length + ' JSON files, ' + strings + ' text fields)');
ok(problems.length === 0, 'no unbracketed negative base with a power in any subject' + (problems.length ? ' — ' + problems.length + ' field(s): ' + problems.slice(0, 5).join(' ; ') : ''));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
