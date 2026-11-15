# Nimrah's Maths Studio

A free, browser-based toolkit for teaching and revising **AQA GCSE Maths (8300)**. It works for Foundation and Higher tier.

**Open the app:** https://kinzaamjad35-dev.github.io/nimrahs-maths-studio/

## What it does

| Section | What you can do |
|---|---|
| 🏠 Home | Start here and jump to any tool |
| 📄 Past paper questions | Browse AQA past papers with question papers, mark schemes and examiner reports |
| 🧠 Explain a topic | Get a clear, step-by-step explanation of any GCSE topic, with an option to explain it even more simply |
| ✅ Solve a question | Get a worked solution to a maths question |
| ✏️ Practice questions | Make practice worksheets from a bank of 3,000 questions |
| 🎬 Notes → slides | Turn notes into animated lesson slides |
| 🔍 Examiner reports | See common mistakes and what examiners look for |
| 🗓️ My timetable | Plan lessons and revision on a calendar |
| ⚙️ Settings | Add your AI key and choose a model |

Maths is shown with proper notation using [KaTeX](https://katex.org/). The app can also be installed on a phone or laptop like a normal app.

## AI features

The explain, solve and practice tools use AI. Open **Settings** and paste either of these keys:
- a free Google Gemini key, from [Google AI Studio](https://aistudio.google.com/apikey)
- an xAI Grok API key (paid)

Your key is saved only in your own browser. It is never uploaded to this repository.

## What's inside

```
index.html            the app page
styles.css, deck.css  styling for the app and the slides
js/                   app code (screens, AI calls, slide maker)
data/papers.json      list of past papers and examiner reports
data/questions.json   3,000-question practice bank
data/spec.json        AQA 8300 specification topics
data/videos.json      topic video links
data/pdfs/            past paper PDFs (QP = question paper, MS = mark scheme, WRE = examiner report)
data/qimg/            question images
vendor/katex/         maths rendering library
sw.js, manifest.webmanifest   lets the app work offline and be installed
```

## Run it on your own computer

There's no build step. From this folder, run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Credits

Past papers, mark schemes and examiner reports are © AQA and are included for study use. Built by Kinza Amjad for Nimrah.
