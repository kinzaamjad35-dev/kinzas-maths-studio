#!/usr/bin/env node
// Owner tool for Kinza's Maths Studio access codes.
//   node tools/codes.js list
//   node tools/codes.js add    --type app|full [--role student|tutor] --label "NAME"
//   node tools/codes.js revoke --label "NAME"      (or --id F03)
//   node tools/codes.js rotate --label "NAME"      (or --id F03)
// codes.json (in the repo) holds only salted hashes. The plain codes are kept ONLY in the
// private file outside the repo (default /workspace/private/maths-studio-unlock-codes.txt).
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const CODES_JSON = process.env.CODES_JSON || path.join(ROOT, "codes.json");
const PRIVATE = process.env.PRIVATE_CODES || "/workspace/private/maths-studio-unlock-codes.txt";
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I

function usage(msg) {
  if (msg) console.error("Error: " + msg + "\n");
  console.error(`Usage:
  node tools/codes.js list
  node tools/codes.js add    --type app|full [--role student|tutor] --label "NAME"
  node tools/codes.js revoke --label "NAME"   (or --id F03)
  node tools/codes.js rotate --label "NAME"   (or --id F03)

  app  = unlocks the whole app, WITHOUT the AI tools
  full = unlocks the whole app AND the AI tools
  --role student (default) = sees ONLY the AQA-style original papers and questions
  --role tutor             = sees everything, including the real AQA past papers`);
  process.exit(msg ? 1 : 0);
}
function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[++i] : true;
      out[k] = v;
    } else out._.push(a);
  }
  return out;
}
const readJson = () => JSON.parse(fs.readFileSync(CODES_JSON, "utf8"));
function writeJson(j) {
  fs.writeFileSync(CODES_JSON, JSON.stringify(j, null, 1) + "\n");
}
const normalize = (c) => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const hashCode = (salt, c) => crypto.createHash("sha256").update(salt + "|code|" + normalize(c)).digest("hex");

function readPrivate() {
  if (!fs.existsSync(PRIVATE)) return [];
  const rows = [];
  for (const line of fs.readFileSync(PRIVATE, "utf8").split("\n")) {
    const m = line.match(/^([AF]\d\d)\.\s+(\S+)(?:\s+\|\s+([^|]*?))?(?:\s+\|\s+(active|revoked))?\s*$/);
    if (m) rows.push({ id: m[1], code: m[2], label: (m[3] || "").trim(), status: m[4] || "active" });
  }
  return rows;
}
function writePrivate(rows, json) {
  const fmt = (r) => `${r.id}. ${r.code}  |  ${r.label || ""}  |  ${r.status}`;
  const app = rows.filter((r) => r.id.startsWith("A"));
  const full = rows.filter((r) => r.id.startsWith("F"));
  const text = [
    "Kinza's Maths Studio - unlock codes (PRIVATE - do not share publicly, do not commit to GitHub)",
    "Format: ID. CODE  |  label  |  status",
    "",
    "APP codes (ID starts A, code starts MA-): unlock the whole app, WITHOUT the AI tools.",
    "FULL codes (ID starts F, code starts MF-): unlock the whole app AND the AI tools.",
    "Roles are kept in codes.json: tutor codes see the real AQA past papers too; student codes (the default) see only the AQA-style original papers.",
    "Manage with: node tools/codes.js list|add|revoke|rotate  (see docs/CODES.md in the repo).",
    "",
    "== APP codes (app only, no AI) ==",
    ...app.map(fmt),
    "",
    "== FULL codes (app + AI) ==",
    ...full.map(fmt),
    ""
  ].join("\n");
  fs.mkdirSync(path.dirname(PRIVATE), { recursive: true, mode: 0o700 });
  const fd = fs.openSync(PRIVATE, "w", 0o600);
  fs.writeSync(fd, text);
  fs.closeSync(fd);
  fs.chmodSync(PRIVATE, 0o600);
}
function newCode(type, existing) {
  const prefix = type === "full" ? "MF" : "MA";
  for (; ; ) {
    const part = () => Array.from(crypto.randomBytes(4)).map((b) => ALPHABET[b % ALPHABET.length]).join("");
    const c = `${prefix}-${part()}-${part()}`;
    if (!existing.has(c)) return c;
  }
}
function nextId(type, json) {
  const p = type === "full" ? "F" : "A";
  const nums = json.codes.filter((c) => c.id && c.id.startsWith(p)).map((c) => parseInt(c.id.slice(1), 10));
  return p + String(Math.max(0, ...nums) + 1).padStart(2, "0");
}
function findEntry(json, args) {
  let list = json.codes;
  if (args.id) list = list.filter((c) => c.id.toUpperCase() === String(args.id).toUpperCase());
  else if (args.label) list = list.filter((c) => (c.label || "").toLowerCase() === String(args.label).toLowerCase());
  else usage("say which code: --label \"NAME\" or --id F03");
  if (args.type && (args.type === "app" || args.type === "full")) list = list.filter((c) => c.type === args.type);
  if (!list.length) usage("no code matches that label/id (try: node tools/codes.js list)");
  const active = list.filter((c) => c.status !== "revoked");
  const pick = active.length ? active : list;
  if (pick.length > 1) usage("more than one code matches: " + pick.map((c) => c.id).join(", ") + " — use --id");
  return pick[0];
}
function syncPrivateMeta(json) {
  // keep labels/status in the private file in step with codes.json; never adds plain codes it doesn't have
  const rows = readPrivate();
  for (const r of rows) {
    const c = json.codes.find((x) => x.id === r.id);
    if (c) {
      r.label = c.label || "";
      r.status = c.status || "active";
    }
  }
  return rows;
}

const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];
if (!cmd || args.help) usage();
const json = readJson();

if (cmd === "list") {
  const rows = readPrivate();
  console.log("ID   TYPE  ROLE     STATUS   LABEL                 PLAIN CODE");
  for (const c of json.codes) {
    const r = rows.find((x) => x.id === c.id);
    const hashOk = r ? (hashCode(json.salt, r.code) === c.hash ? "" : "  (hash mismatch!)") : "  (plain code not in private file)";
    console.log(`${c.id.padEnd(4)} ${c.type.padEnd(5)} ${(c.role === "tutor" ? "tutor" : "student").padEnd(8)} ${(c.status || "active").padEnd(8)} ${(c.label || "-").padEnd(21)} ${r ? r.code : "-"}${hashOk}`);
  }
  const act = (t) => json.codes.filter((c) => c.type === t && c.status !== "revoked").length;
  const tut = json.codes.filter((c) => c.role === "tutor" && c.status !== "revoked").length;
  console.log(`\nActive: ${act("app")} app, ${act("full")} full (${tut} tutor).  Private file: ${PRIVATE}`);
} else if (cmd === "add") {
  const type = String(args.type || "");
  if (type !== "app" && type !== "full") usage("--type must be app or full");
  const role = args.role === undefined ? "student" : String(args.role);
  if (role !== "student" && role !== "tutor") usage("--role must be student or tutor");
  const label = typeof args.label === "string" ? args.label : "";
  const rows = syncPrivateMeta(json);
  const code = newCode(type, new Set(rows.map((r) => r.code)));
  const id = nextId(type, json);
  json.codes.push({ id, type, role, label, hash: hashCode(json.salt, code), status: "active", created: new Date().toISOString().slice(0, 10) });
  rows.push({ id, code, label, status: "active" });
  writeJson(json);
  writePrivate(rows, json);
  console.log(`Added ${id} (${type}, ${role}${label ? ', "' + label + '"' : ""}). The new code is saved in ${PRIVATE} (look for ${id}).`);
  console.log("Now publish codes.json (git add codes.json && git commit && git push) so the live site knows it.");
} else if (cmd === "revoke" || cmd === "rotate") {
  const entry = findEntry(json, args);
  entry.status = "revoked";
  entry.revoked = new Date().toISOString().slice(0, 10);
  let rows = syncPrivateMeta(json);
  let msg = `Revoked ${entry.id} (${entry.type}${entry.label ? ', "' + entry.label + '"' : ""}).`;
  if (cmd === "rotate") {
    const code = newCode(entry.type, new Set(rows.map((r) => r.code)));
    const id = nextId(entry.type, json);
    json.codes.push({ id, type: entry.type, role: entry.role === "tutor" ? "tutor" : "student", label: entry.label || "", hash: hashCode(json.salt, code), status: "active", created: new Date().toISOString().slice(0, 10) });
    rows = syncPrivateMeta(json);
    rows.push({ id, code, label: entry.label || "", status: "active" });
    msg += ` New replacement code: ${id} (saved in ${PRIVATE}).`;
  }
  writeJson(json);
  writePrivate(rows, json);
  console.log(msg);
  console.log("Devices that used the revoked code are locked again the next time they are online and reload.");
  console.log("Now publish codes.json (git add codes.json && git commit && git push).");
} else usage("unknown command " + cmd);
