# Kinza's Maths Studio

A browser-based toolkit for teaching and revising **AQA GCSE Mathematics (8300)**, covering Foundation and Higher tier. It was built for online maths tutoring.

**Live app:** [kinzaamjad35-dev.github.io/kinzas-maths-studio](https://kinzaamjad35-dev.github.io/kinzas-maths-studio/)

**Access:** the whole app is behind an access-code screen. The AI tools have their own separate lock and are part of the paid plan.

## Screenshots

### Home

![Home screen of Kinza's Maths Studio, greeting the user and showing the main teaching and planning tools](docs/screenshots/home.png)

### Past paper questions

![Past-paper search for circle theorems, with the number of matching questions and a question diagram](docs/screenshots/past-papers.png)

### Examiner reports

![Examiner reports for circle theorems, listing typical misconceptions and comments from recent AQA series](docs/screenshots/examiner-reports.png)

### Calculator

![Scientific calculator showing a calculation in the display, a keypad, and a short history of previous results](docs/screenshots/calculator.png)

## Features

| Section | What it does |
|---|---|
| Past paper questions | Search 3,000 questions from AQA papers (June 2017 to November 2025) by topic, tier, paper and year. Open the question paper, mark scheme and examiner report. Selected questions can be saved as a worksheet PDF. New series can be downloaded from AQA, or a PDF can be added by hand. |
| Explain a topic | Shows the official specification points, a suggested teaching order and common misconceptions for that topic, then a step-by-step explanation at one of three levels (very simple, GCSE student, or teacher). Related video links are listed beside the explanation. |
| Solve a question | Accepts typed text or a photograph of a question and returns a worked solution. Follow-up prompts can request a simpler explanation, another method, or a similar question. |
| Practice questions | Generates new AQA-style questions on a chosen topic, with answers and working, and exports them as a worksheet PDF. |
| Notes to slides | Turns typed or photographed lesson notes into animated slides, which can be edited and saved. |
| Examiner reports | Groups comments from AQA examiner reports by topic or by exam series. |
| Teaching tips | Suggests methods and activities for teaching a chosen topic, including for online lessons. |
| Plan one topic | Builds a lesson-by-lesson plan for a single specification topic, with suggested timing and dates. |
| Plan the course | Builds a day-by-day plan from remaining topics, available time and teaching days, following the AQA 8300 specification and giving more time to topics that carry more marks. Plans can be added to the timetable or exported as a calendar file. |
| My timetable | Stores weekly classes and one-off lessons and shares them as a calendar file or a PDF. |
| Calculator | A scientific calculator (fractions, degrees or radians, and standard form) that works offline. |
| Settings | Set your name, enter an unlock code for the AI tools, and export or import your timetable, plans and saved slides. |

The app can be installed on a phone or laptop (it is a Progressive Web App). After the first visit, the app shell, question bank and calculator remain available offline. Past-paper PDFs and question images are cached when they are opened. The app opens with an access code. AI features are part of the paid plan and need an internet connection.

**Included in the app:** 108 question papers, 108 mark schemes, 95 examiner reports, 67 results-snapshot notes, 3,000 individual questions, and the full AQA 8300 specification (97 content points, 56 teaching topics).

## Tech stack

<img src="https://img.shields.io/badge/HTML-24292F?style=flat&logo=html5&logoColor=white" alt="HTML">
<img src="https://img.shields.io/badge/CSS-24292F?style=flat&logo=css&logoColor=white" alt="CSS">
<img src="https://img.shields.io/badge/JavaScript-24292F?style=flat&logo=javascript&logoColor=white" alt="JavaScript">
<img src="https://img.shields.io/badge/KaTeX-24292F?style=flat&logoColor=white" alt="KaTeX">
<img src="https://img.shields.io/badge/PDF.js-24292F?style=flat&logoColor=white" alt="PDF.js">

The app is static HTML, CSS and JavaScript, with no build step. Mathematics is typeset with [KaTeX](https://katex.org/). [PDF.js](https://mozilla.github.io/pdf.js/) is used to read paper PDFs in the browser. [math.js](https://mathjs.org/) powers the calculator. Explanations, solutions, practice questions, slides and teaching tips use an AI service (paid plan). Local data is stored in the browser (IndexedDB). The app is served from GitHub Pages.

## How to run it

There is no build step. From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 and enter an access code.

## Layout

```
index.html, styles.css, deck.css
js/                   screens, AI calls, slide viewer, calculator
data/papers.json      past papers and examiner reports
data/questions.json   3,000-question practice bank
data/spec.json        AQA 8300 specification topics
data/videos.json      topic video links
data/pdfs/            question papers, mark schemes, examiner reports
data/qimg/            question images
vendor/               KaTeX, marked, math.js, PDF.js
sw.js, manifest.webmanifest
```

## Roadmap

- Keep the past-paper collection current as AQA publishes later series (the in-app checker already supports this).

## Author

Built by Kinza Amjad. [LinkedIn](https://www.linkedin.com/in/kinzaamjadd)

Past papers, mark schemes and examiner reports are © AQA and are included for study use.

## Original question bank (branch `original-bank`)

- `data/original_questions.json` (4,411 original AQA-style GCSE Maths 8300 questions) and `data/original_papers.json` (135 mock papers, Sets 1–25 Foundation + Higher, 80 marks each). Question crops in `data/original/qimg/`, question papers and mark schemes in `data/original/pdfs/`.
- Every question has a hint, a worked solution, an AQA-style mark scheme (M/A/B marks) and tips. Generated and verified by the generator in the desktop repo (`originals/`), not copied from AQA.
- New **✨ Original mock papers** screen (practise by topic / by paper / all papers); topic search has **Source** (All / Original only / AQA only) and **Grade** filters.
- `data/edition.json`: `{"edition": "full"}` = AQA past papers + originals; `{"edition": "student"}` = originals only (AQA JSON, PDFs and images are never fetched; tutor-only screens hidden). The access lock and AI lock work the same in both.
- Tests: `node test/originals-test.js` (both editions), plus the existing `lock-test.js` and `web-test.js`.
