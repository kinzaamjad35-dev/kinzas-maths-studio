# Student accounts, plans and payments

This branch (`accounts`) adds sign-in, monthly plans, manual JazzCash/bank payments, an admin page and a
server-side AI proxy. The GitHub Pages site on `main` is **not** affected: without `/api`, `js/account.js`
does nothing and the access-code lock works exactly as before.

## How it fits together

| Part | Where | Notes |
|---|---|---|
| App shell (HTML/JS/CSS) | Vercel static files | same app as Pages, plus `js/account.js`, `js/admin.js` |
| API (`/api/*`) | one Vercel Node function (`server/app.mjs`) | sign-in check, plans, payments, codes, admin, AI proxy, content |
| Accounts | Supabase Auth (Google + email) | preview uses built-in demo email login instead |
| Database | Supabase Postgres, private schema `kms` (`server/schema.sql`) | preview uses PGlite in memory + a private Vercel Blob snapshot |
| Question data (JSON) | inside the function, filtered per account | free accounts get the sample only; AQA JSON only for tutors |
| PDFs and images | private Supabase Storage bucket → 1-hour signed links | preview links to the public Pages files (see “Limits”) |
| AI | `/api/ai` → Gemini (or xAI) with the key in a server env var | never in the browser |

## Plans (editable in Admin → Plans & prices)

| Plan | Price / month | With AI | AI credits / month |
|---|---|---|---|
| Free | Maths sample: 3 questions per topic + mock set 1 | — | — |
| 1 subject | Rs 1,500 | Rs 2,500 | 400 |
| Any 5 subjects | Rs 5,000 | Rs 8,500 | 1,500 |
| Any 8 subjects | Rs 7,000 | Rs 12,000 | 2,000 |
| All subjects (9+) | Rs 8,000 | Rs 14,000 | 2,500 |

* A question to the AI costs 1 credit. Photo marking costs 4 (Admin → Settings).
* Upgrading pays the difference and keeps the renewal date. Renewing adds a month after the current end date.
* Sibling/group discount (default 15%) is switched on per student in Admin → Users.
* Plans end after a month. Students see a reminder 5 days before, and then go back to Free.

## AI can't run at a loss

1. **Credits** per plan per month. At 0, AI pauses until the 1st (Asia/Karachi month).
2. **Per-student limit**: a student's real AI cost this month can't pass 80% of what they paid for the AI part.
3. **Global monthly cap**: the lower of `AI_MONTHLY_CAP_USD` (server env) and Admin → Settings.
   Each call is checked against the worst-case cost *before* it runs.
4. Costs are worked out from the provider's token counts at paid-tier list prices (also on a free key).
   Admin → AI & money shows cost per student, revenue vs AI cost per plan, and warns when the margin is thin.

Models: everyday AI uses `GEMINI_MODEL_TEXT` (default `gemini-3.5-flash-lite`). Photo marking uses
`GEMINI_MODEL_PHOTO` (default `gemini-3.8-flash`). Set `AI_PROVIDER=xai` with `XAI_API_KEY` to switch to Grok.

## Old access codes

* They keep working on the new site: the device's stored code hash is checked by the server too.
* A signed-in student can move a code to their account on “My plan” (type it, or tap “Move this device's access code”):
  * tutor codes (F01/F02) → Tutor plan: all subjects, AI, no end date
  * F03–F20 → 1 subject (Maths) + AI, for `legacy_student_months` (default 1)
  * A01–A20 → 1 subject (Maths), no AI
* A code can only move to one account.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Needed for | Example |
|---|---|---|
| `SERVER_SECRET` | always (signs short file links) | 64 random hex characters |
| `ADMIN_EMAILS` | always | `kinza@…,nimrah@…` (their Google/email sign-in addresses) |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY` | real sign-in | from Supabase → Project Settings → API |
| `DATABASE_URL` | real database | Supabase → Connect → *Transaction pooler* URI (port 6543) |
| `SUPABASE_SERVICE_ROLE_KEY`, `CONTENT_BUCKET` | private PDFs/images | service role key; bucket `content` |
| `GEMINI_API_KEY` | AI | from aistudio.google.com |
| `AI_MONTHLY_CAP_USD` | AI hard cap | `5` |
| `AI_PROVIDER`, `XAI_API_KEY` | optional: switch to xAI | `xai` |
| `CONTENT_BASE_URL` | preview only (public file links) | `https://kinzaamjad35-dev.github.io/kinzas-maths-studio` |
| `DEMO_ADMIN_PASSWORD`, `AI_ALLOW_MOCK`, `SITE_BANNER` | preview only | — |

Never put any of these in the app's JavaScript. They are read only by the server function.

## Uploading the PDFs and images to private storage

```
SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… CONTENT_BUCKET=content node tools/upload-content.mjs
```

This uploads `data/pdfs`, `data/qimg` and `data/original/*` (≈460 MB, inside the free 1 GB) into a private bucket.

## Tests

```
cd server && npm install && cd ..
node test/api-test.mjs                       # 57 API checks, local server, mock AI
MULTI=1 node test/api-test.mjs               # same, alternating between 2 server instances
NODE_PATH=/path/to/puppeteer node test/accounts-e2e.js   # browser flow + screenshots
BASE=https://kinzas-maths-studio-preview.vercel.app ADMIN_EMAILS=… DEMO_ADMIN_PASSWORD=… node test/api-test.mjs
```
