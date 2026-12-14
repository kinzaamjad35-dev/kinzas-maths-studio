# Kinza's Maths Studio · Design system

A calm, editorial interface for GCSE revision. Think of a carefully typeset textbook running inside a modern web app: warm paper, deep ink, one indigo accent, generous space. This file describes what `styles.css`, `icons.css` and `js/ui.js` implement.

**Principles**

1. **Quiet by default.** Most surfaces are ivory or white with 1px borders. Colour is reserved for the single primary action and for progress or grade states.
2. **One obvious next step per screen.** There is one filled indigo button or tile per view. Everything else is an outline (`.btn.line`) or a quiet fill (`.btn.ghost`).
3. **Content first.** Maths, question images and mark schemes are never decorated. Question images always sit on white, even in dark mode.
4. **Phone first.** Every screen is designed at 390px and scales up. Nothing scrolls sideways except data that has to (wide tables, timetables, long formulas), and those scroll inside their own box.

---

## Colour

All colours are CSS custom properties on `:root`. Dark mode swaps the same tokens inside `@media screen and (prefers-color-scheme: dark)`. Print always uses the light tokens.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#faf8f4` | `#131519` | Page (warm ivory) |
| `--bg-side` | `#f3f0e9` | `#17191e` | Sidebar, top bar |
| `--surface` | `#ffffff` | `#1b1e24` | Cards, inputs |
| `--surface-2` | `#f4f1ea` | `#21252c` | Quiet fills, table heads, ghost buttons |
| `--surface-3` | `#ebe7de` | `#2a2f37` | Hover on quiet fills |
| `--line` | `#e6e1d6` | `#2c3039` | 1px borders |
| `--line-strong` | `#d3ccbe` | `#3b404b` | Input borders, outline buttons |
| `--ink` | `#1b1f2a` | `#eceae4` | Body text, headings |
| `--ink-2` | `#434857` | `#c6c4bd` | Secondary text |
| `--muted` | `#686d7a` | `#9b9da5` | Captions, hints, table headers |
| `--accent` | `#3b44a8` | `#8e96ee` | Primary buttons, selected state, focus ring |
| `--accent-hover` | `#30388f` | `#a3aaf3` | Primary hover |
| `--accent-ink` | `#343c9c` | `#a9b0f5` | Accent used as text (links, active icons) |
| `--accent-soft` / `--accent-line` | `#eceefa` / `#c9cdef` | `#252943` / `#3b4273` | Info banners, selected chips |
| `--on-accent` | `#ffffff` | `#10122a` | Text on the accent |

**State colours** are muted, never neon, and only for progress, marks and grades:

| State | Text `--x` | Fill `--x-soft` | Border `--x-line` |
|---|---|---|---|
| ok (secure, correct) | `#2c7350` | `#e4efe8` | `#bcd8c7` |
| warn (amber, streaks, examiner notes) | `#85560f` | `#f7edda` | `#e7d1a6` |
| bad (to fix, wrong, falling behind) | `#a23b31` | `#f7e5e2` | `#e8c3bd` |

The topic heatmap uses `--rag-{red,amber,green,grey}-{bg,ink,line}`: tinted backgrounds with dark text rather than white on saturated colour.

**Contrast (WCAG AA).** Body text is 15.5:1. `--muted` is at least 4.55:1 on every light surface and at least 5.7:1 in dark mode. White on `--accent` is 8.2:1. Every state-text-on-soft-fill pair is at least 4.8:1.

Course-planner strand colours (`STRAND_COLORS` in `js/core.js`) and the slide-deck themes (`deck.css`) are content colours, kept separate from the interface palette.

## Typography

| Role | Family | Notes |
|---|---|---|
| Interface | **Inter** (variable, self-hosted in `fonts/`) | `cv05` (l with tail) and `cv08` (serifed I) are on, so `l`, `I` and `1` never look alike in maths |
| Display headings | **Newsreader** (variable, self-hosted) | Page `h1`, predicted grade, plan name, prices, report numbers, flashcard fronts, model answers, reading sources |
| Code, calculator | System mono stack | |
| Maths | KaTeX fonts (unchanged), `1.08em` | Long display maths scrolls inside its box |
| Urdu | Noto Nastaliq Urdu → Jameel Noori Nastaleeq → Noto Naskh Arabic | Right-to-left text keeps `dir="rtl"`. Paragraphs use `unicode-bidi: plaintext` |
| Chinese | Noto Sans CJK SC → PingFang SC → Microsoft YaHei | |

**Scale** (`--fs-*`, in px): 12 · 13 · **15 (base)** · 17 · 20 · 26 · 34 (h1) · 42.

- Body line height is 1.6. Long-form reading (answers, hints, sources) uses 1.65–1.7.
- `h1`: serif, weight 500, 34px (28px on phones), −0.012em tracking.
- `h2`: sans, weight 600, 17px. `h3`: sans, weight 600, 15px.
- `.sub` (page intro): 17px muted, at most 68ch wide.
- **Tabular numerals** are used only on numbers that tick or get compared: the mock countdown, prices, heatmap percentages, credits, report statistics and calculator display. Inter's tabular setting also spaces out hyphens, so it is deliberately not applied to mixed text such as tags, tabs or tables.
- Inputs are 16px on phones so iOS never zooms in.

## Spacing

An 8px grid with a 4px half-step, exposed as `--s-1` … `--s-9`:

| Token | px | Typical use |
|---|---|---|
| `--s-1` | 4 | Icon gaps |
| `--s-2` | 8 | Gaps inside controls |
| `--s-3` | 12 | Gaps between tiles, chips and buttons |
| `--s-4` | 16 | Card padding on phones, page gutter on phones |
| `--s-5` | 24 | Card padding |
| `--s-6` | 32 | Space after the page intro |
| `--s-7` | 40 | Above `h2`, top of page on desktop |
| `--s-8` | 48 | Page gutter on desktop |
| `--s-9` | 64 | Bottom of page |

Content is capped at `--content-w: 1080px` and centred inside `#main`.

## Radius

| Token | px | Use |
|---|---|---|
| `--r-sm` | 8 | Small buttons, nav items, images |
| `--r` | 10 | Buttons, inputs, banners on phones |
| `--r-md` | 12 | Cards, tiles, plan cards |
| `--r-lg` | 14 | Modal, sign-in card |
| `--r-pill` | 999 | Chips, pills |

## Elevation

Borders do the work and shadows stay faint.

| Token | Use |
|---|---|
| `--shadow-1` | Resting cards: a 1px hairline lift |
| `--shadow-2` | Hovered tile or heat cell, sticky mock bar, flashcard |
| `--shadow-pop` | Modal, toast, open drawer |

## Motion

- `--dur: 180ms` and `--dur-slow: 240ms`, eased with `--ease: cubic-bezier(.2,.7,.2,1)`, which eases out.
- Screens fade in and rise by 4px. Modals fade and rise by 6px. The drawer slides in. Tiles reveal an arrow on hover. Nothing bounces.
- `prefers-reduced-motion: reduce` turns every animation and transition into an instant change. Loading spinners keep turning, slowly.

## Icons

- **Lucide** icons (ISC licence, `fonts/LICENSE-Lucide.txt`) on a 24px grid with a **1.5px stroke**, embedded as data-URI masks in `icons.css`. There are no network requests, and each icon takes the colour of the text around it (`background: currentColor`).
- Markup: `<span class="ic" data-i="lock" aria-hidden="true"></span>`.
- **How the app's emoji become icons.** The screens still write emoji such as `🔒 Unlock` and `🧠 Social Sciences`. Tests and some logic read that text, so it must stay in the DOM. `js/ui.js` wraps each known emoji in `<span class="emo" data-i="…">`, and CSS paints the Lucide icon in its place. The emoji stays in `textContent`, is hidden from screen readers (`aria-hidden`), and the span has `pointer-events: none` so click targets are unchanged.
- **Special cases:**
  - Country flags are hidden, because the subject name already names the language.
  - 👋 after a greeting is hidden.
  - 🟥🟧🟩⬜ in the heatmap legend become small RAG swatches.
- **Never converted:** exam content (`.qtext`, `.model`, `.mst`, `.srcview`, `.answer`, `.steps`, `.opanel` bodies, hint text), KaTeX, slide decks, form controls and `<option>` text (native selects can't show icons).
- To add an icon: add the emoji→name pair to `ICONS` in `js/ui.js`, and the icon's rule to `icons.css` (same format: `[data-i="name"]{--i:url("data:image/svg+xml,…")}` with `stroke-width='1.5'`).

## Layout and app shell

- **Desktop (above 960px):** a fixed 252px sidebar beside a scrolling `#main`.
- **Phones and tablets (960px and below):** a sticky 56px top bar holds a menu button (`#menu-btn`) and the brand. The sidebar becomes an off-canvas **drawer** with a scrim. Esc, tapping the scrim, or choosing a screen closes it. While it is open, focus stays inside it, and focus returns to the menu button when it closes. When closed, the drawer is `visibility: hidden`, so it is out of the tab order. *This fixes the old bug where the sidebar squeezed the page on phones.*
- **Sidebar, Linear-style:**
  - A quiet warm-grey panel with sentence-case group labels (`.sep`).
  - 34px nav rows (42px on touch), 16px icons in `--muted`.
  - The active row is a white raised pill with an indigo icon.
- **Account area** (bottom of the sidebar): an avatar initial, the email, a plan badge (`.plan-badge`, e.g. "Any 5 subjects + AI") and an outlined **Sign out** that turns red on hover. The AI-credits pill sits above it.
- **Accessibility:** a "Skip to content" link, and a visible focus ring everywhere (`:focus-visible`, 2px `--focus`, 2px offset). Inputs show a 3px soft ring.

## Components

| Component | Classes | Notes |
|---|---|---|
| Button | `.btn` (+ `.big` 48px, `.sm` 32px) | Primary indigo, 40px high, 10px radius, weight 550 |
| Secondary button | `.btn.line` | White with a `--line-strong` border |
| Tertiary button | `.btn.ghost` | Quiet `--surface-2` fill |
| Marking buttons | `.btn.ok` / `.btn.bad` | Muted green / red, only for "I got it right / wrong" |
| Card | `.card` | White, 1px border, 12px radius, 24px padding (16px on phones), `--shadow-1` |
| Home tile | `.tile`, `.ti` | Neutral icon box with an indigo icon. **The first tile of the first group is the screen's primary action**: filled indigo, two columns wide |
| Banner | `.banner`, `.banner.info`, `.banner.warn` | Tinted notice with one action. Stacks on phones |
| Chip | `.chip`, `.chip.on` | Pill filter. "On" is an ink fill, not the accent |
| Tabs | `#study-tabs .chip` | Underlined tabs that scroll sideways on phones |
| Segmented control | `.chips:has(> #sci-tab-papers)` | Mock papers / Questions switch |
| Tag | `.tag`, `.tag.H/.F/.y/.g/.orig/.ok/.muted` | 12px, 6px radius. Higher = indigo, Foundation = green, marks = sand |
| Pill | `.pill`, `.pill.ok/.bad/.locked` | Status with a leading dot (AI credits) |
| Input | text, number, date, email, select, textarea | 40px high, custom chevron on selects, accent ring on focus |
| Switch | `.ai-toggle input[type=checkbox]` | The "Add AI help" checkbox drawn as a switch (still a native checkbox) |
| Table | `table.t`, `table.dash` | Sentence-case 12px headers on `--surface-2`, row hover. The dashboard's falling-behind rows get a red tint and a 3px red rule |
| Heat cell | `.heat-cell.rag-*` | Tinted RAG card: topic, large percentage, mistake count |
| Hint ladder | `.hint-step[data-level]` | Cards with an indigo left rule, solid for the worked solution |
| Mock bar | `.card[style*=sticky]`, `#mock-clock` | Frosted sticky bar: paper, tabular countdown, Submit |
| Result rows | `.mock-row.right/.wrong/.self` | Compact rows with a green / red / amber left rule |
| Predicted grade | `#mock-grade` | Accent-tinted card with the grade set in serif |
| Plan card | `.plan`, `.plan.on` | Selected plan gets an indigo ring and a check badge |
| Modal | `#modal`, `.modal-box` | Blurred scrim, 14px radius, serif title |
| Toast | `.toast`, `.ok`, `.bad` | Ink-coloured. ok gets a green edge. Full width on phones |
| Sign-in | `#access-gate`, `.gate-card` | Centred card on ivory. Full-bleed on phones |
| Parent report | `report.html`, `#report-stats` | Brand header, 2×2 (phone) or 4-up stat cards with serif numbers |

## Files

- `styles.css`: tokens, base, shell, components and screens, in that order.
- `icons.css`: generated Lucide icon masks.
- `js/ui.js`: presentation only (emoji→icon, mobile drawer, account-area avatar and plan badge). No app logic.
- `fonts/`: Inter and Newsreader (SIL OFL) and the Lucide licence.
- `deck.css`: slide decks. These are lesson content with their own colour themes.
