# Access codes: a simple guide

Kinza's Maths Studio has two locks:

1. **The app lock.** When someone opens the site they see **"Enter your access code"**. Until they type a valid code, nothing in the app can be used.
2. **The AI lock.** The AI tools (explain, solve, practice questions, slides, and so on) stay locked unless the device used a **FULL** code.

There are two kinds of code:

| Type | Code starts with | What it unlocks |
|---|---|---|
| **app** | `MA-` | The whole app, **without** the AI tools |
| **full** | `MF-` | The whole app **and** the AI tools |

## Roles: tutor or student

Every code also has a **role**, which decides what the device can see:

| Role | Who | What they see |
|---|---|---|
| **tutor** | F01 (Nimrah), F02 (Kinza) and any new tutor codes | Everything: **AQA original papers** (the real 2017–2025 past papers, mark schemes and examiner reports) **and AQA-style papers** (our original mock sets), plus the tutor tools (examiner reports, teaching tips, notes → slides, lesson plans, timetable) |
| **student** | every other code (A01–A20, F03–F20) and **the default for new codes** | **Only** the AQA-style original papers and questions (with hints, worked solutions and mark schemes), explanations, solving, practice and the revision planner. No AQA files are requested or linked, and the tutor tools are hidden. |

The role is separate from the type: **app vs full still decides the AI tools**. A student with a FULL code gets the AI tools; a student with an APP code doesn't.

If a device switches role (for example a tutor code is revoked, or a student types a tutor code in Settings), the page reloads into the right view.

## Where things are

- **`codes.json`** (in this repo, so it is public) holds a scrambled fingerprint (a salted SHA-256 hash) of each code, plus its type, role, label and status. Nobody can work out a code from its fingerprint. The app reads this file every time it loads.
- **The plain codes** are only in a private file on the box: `/workspace/private/maths-studio-unlock-codes.txt`. Only the owner can read it, and it is never uploaded to GitHub.
- **`tools/codes.js`** is the small tool that changes both files for you.

## The commands

Run these on the box, inside the repo folder:

```bash
# See every code: ID, type, role, status, label and the plain code
node tools/codes.js list

# Make a new code (students are the default role)
node tools/codes.js add --type app  --label "Ayesha"
node tools/codes.js add --type full --label "Bilal"
node tools/codes.js add --type full --role tutor --label "New tutor"

# Cancel a code (the devices that used it get locked again)
node tools/codes.js revoke --label "Ayesha"
node tools/codes.js revoke --id F05

# Cancel a code and make a replacement with the same label and type
node tools/codes.js rotate --label "Nimrah (tutor)"
```

`add`, `revoke` and `rotate` only change files on the box. **To make the change live, publish `codes.json`:**

```bash
git add codes.json
git commit -m "Update access codes"
git push
```

After GitHub Pages redeploys (usually a minute or two), devices pick up the new list the next time they load the site while online.

## How revoking works

- Each device remembers the fingerprint of the code that was typed on it.
- Every time the site loads, the app downloads the latest `codes.json` (straight from the internet, not an old saved copy) and checks that fingerprint.
- If the code was revoked or removed, the device shows the access-code screen again.
- If the device is offline, it uses the last list it downloaded. It gets locked the next time it is online.
- Changing a device from a FULL code to an APP code (for example by revoking the FULL code) switches the AI tools off again.

## Good to know

- Give each student their own code and put their name in `--label`, so you can revoke just that student later.
- Use `list` to see which plain code belongs to which label.
- This is a lock inside the web page. Someone technical could get around it, and the site's files can still be downloaded directly. It stops ordinary users, not determined experts.
- The same goes for roles: the student view never requests, lists or links the AQA past-paper files, but they are still on the website, so someone who knows the exact address could open them.
- `rotate` keeps the role of the code it replaces.
